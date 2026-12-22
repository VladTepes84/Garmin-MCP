import { OAuthProvider } from "@cloudflare/workers-oauth-provider";
import core from "./worker.mjs";

const PERMISSION = "garmin:read";
const utf8 = new TextEncoder();
const keyShape = /^[A-Za-z0-9_-]{43,128}$/;
const safe = t => String(t).replace(/[&<>"']/g,c=>"&#"+c.charCodeAt(0)+";");
const webHeaders = {
  "cache-control":"no-store", "content-type":"text/html; charset=utf-8",
  "content-security-policy":"default-src 'none'; style-src 'unsafe-inline'; frame-ancestors 'none'; form-action 'self' https://chatgpt.com https://chat.openai.com; base-uri 'none'",
  "x-content-type-options":"nosniff","referrer-policy":"no-referrer","x-frame-options":"DENY",
};
const page = (message,status=400) => new Response("<!doctype html><meta charset=utf-8><title>Garmin</title><p>"+safe(message)+"</p>",{headers:webHeaders,status});

export function allowedCallback(value) {
  try {
    const u = new URL(value);
    return ["https://chatgpt.com","https://chat.openai.com"].includes(u.origin) &&
      !u.username && !u.password && !u.hash && !u.search &&
      (u.pathname==="/connector_platform_oauth_redirect" || u.pathname==="/connector/oauth" || /^\/connector\/oauth\/[A-Za-z0-9_-]{1,160}$/.test(u.pathname));
  } catch {return false;}
}
function approvedRequest(r,resource) {
  return r.responseType==="code" && r.codeChallengeMethod==="S256" &&
    /^[A-Za-z0-9_-]{43}$/.test(r.codeChallenge||"") &&
    allowedCallback(r.redirectUri) && (!r.resource || r.resource===resource) &&
    r.scope.every(s=>[PERMISSION,"offline_access"].includes(s)) &&
    (!r.clientId.startsWith("https:") ||
      /^https:\/\/(?:chatgpt\.com|chat\.openai\.com)\/oauth\/(?:[A-Za-z0-9_-]{1,160}\/)?client\.json$/.test(r.clientId));
}
export async function sameSecret(a,b) {
  if(typeof a!=="string" || typeof b!=="string" || !keyShape.test(a) || !keyShape.test(b)) return false;
  const [x,y]=await Promise.all([a,b].map(v=>crypto.subtle.digest("SHA-256",utf8.encode(v))));
  let diff=0;
  let m=new Uint8Array(x),n=new Uint8Array(y);
  for(let i=0;i<m.length;i++) diff|=m[i]^n[i];
  return diff===0;
}
function consentScreen(d,handle) {
  return `<!doctype html><html lang="en"><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>Connect Garmin</title><style>
  html{color-scheme:light dark;font-family:system-ui}main{max-width:37rem;margin:10vh auto;padding:1.5rem}label{display:block;font-weight:600}input{display:block;padding:.7rem;max-width:90%;width:30rem;margin:.5rem 0 1rem}button{padding:.75rem 1rem;margin-right:.5rem}
  </style><main><h1>Connect Garmin to ChatGPT</h1>
  <p>Allow <strong>${safe(d.clientName)}</strong> to read selected Garmin metrics. It cannot change your Garmin account.</p>
  <p>Destination: <strong>${safe(d.redirectHost)}</strong>. ${d.clientDomain?"Client: "+safe(d.clientDomain)+". ":""}Scope: <strong>garmin:read</strong>.</p>
  <form method="post" action="/authorize">
    <input type="hidden" name="handle" value="${safe(handle)}">
    <label for="pairing">MCP pairing code</label>
    <input id="pairing" name="pairing" type="password" maxlength="128" autocomplete="off" spellcheck="false">
    <p>Do not enter your Garmin Connect API key.</p>
    <button name="decision" value="allow">Allow</button>
    <button name="decision" value="deny">Cancel</button>
  </form></main></html>`;
}

async function readSmallForm(req) {
  const size=Number(req.headers.get("content-length")||"0");
  if(size>8192||!req.body) return null;
  const reader=req.body.getReader(), out=new Uint8Array(8192);
  let length=0;
  try {
    for(;;){
      const {done,value}=await reader.read();
      if(done) return out.subarray(0,length);
      if(length+value.length>out.length){await reader.cancel();return null;}
      out.set(value,length);length+=value.length;
    }
  } finally {reader.releaseLock();}
}
export function makeGarminOAuth({root,resource=root+"/mcp",coreWorker=core}={}) {
  const authorize = {async fetch(req,env){
    const u=new URL(req.url);
    if(u.pathname!=="/authorize") return page("Page not found.",404);
    if(u.origin!==root || !keyShape.test(env.OAUTH_PAIRING_CODE||"")) return page("Connection unavailable.",503);
    const api=env.OAUTH_PROVIDER;
    try{
      if(req.method==="GET"){
        // Restrict untrusted client metadata URLs before the library fetches them.
        const id=u.searchParams.get("client_id")||"";
        if(id.includes("://") && !/^https:\/\/(?:chatgpt\.com|chat\.openai\.com)\/oauth\/(?:[A-Za-z0-9_-]{1,160}\/)?client\.json$/.test(id))
          return page("Client not allowed.",403);
        if(!allowedCallback(u.searchParams.get("redirect_uri"))) return page("Redirect destination not allowed.",403);
        const parsed=await api.parseAuthRequest(req);
        if(!approvedRequest(parsed,resource)) return page("Connection not allowed.",403);
        const details=await api.describeConsent(parsed);
        const consent=await api.beginConsent(parsed);
        for(const [k,v] of Object.entries(webHeaders)) consent.headers.set(k,v);
        return new Response(consentScreen(details,consent.handle),{headers:consent.headers});
      }
      if(req.method!=="POST") return page("Method not allowed.",405);
      const ct=req.headers.get("content-type")||"";
      const origin=req.headers.get("origin");
      const sameOrigin=origin===root || (origin==="null" || origin===null) && req.headers.get("sec-fetch-site")==="same-origin";
      if(!sameOrigin || !/^application\/x-www-form-urlencoded(?:\s*;|$)/i.test(ct))
        return page("Invalid request.",403);
      const body=await readSmallForm(req);
      if(!body) return page("Request too large.",413);
      const form=await new Response(body,{headers:{"content-type":ct}}).formData();
      const handle=form.get("handle")||"";
      if(form.get("decision")==="deny"){
        const denied=await api.denyConsent(req,handle);
        return new Response(null,{status:302,headers:denied.headers});
      }
      if(form.get("decision")!=="allow" || !await sameSecret(form.get("pairing"),env.OAUTH_PAIRING_CODE))
        return page("Invalid pairing code. Return to ChatGPT and try again.",403);
      const grant=await api.approveConsent(req,handle,{scope:[PERMISSION]});
      if(!approvedRequest(grant.request,resource)) return page("Connection not allowed.",403);
      const {redirectTo}=await api.completeAuthorization({request:grant.request,userId:"personal-owner",
        metadata:{service:"Garmin MCP"},scope:[PERMISSION],props:{owner:true}});
      if(!allowedCallback(redirectTo.split("?")[0])) return page("Redirect destination not allowed.",403);
      grant.headers.set("Location",redirectTo);
      grant.headers.set("Cache-Control","no-store");
      return new Response(null,{status:302,headers:grant.headers});
    } catch {return page("Connection expired or unsupported. Return to ChatGPT and try again.");}
  }};
  const provider=new OAuthProvider({
    apiRoute:"/mcp",
    apiHandler:{async fetch(req,env,ctx){
      if(!ctx.props?.owner || !ctx.auth?.scope?.includes(PERMISSION))
        return new Response(null,{status:403,headers:{"cache-control":"no-store"}});
      const headers=new Headers(req.headers);
      headers.set("authorization","Bearer "+env.MCP_ACCESS_TOKEN);
      return coreWorker.fetch(new Request(req,{headers}),env);
    }},
    defaultHandler:authorize, authorizeEndpoint:"/authorize", tokenEndpoint:"/oauth/token",
    clientRegistrationEndpoint:"/oauth/register",
    clientRegistrationCallback({clientMetadata}){
      if(!Array.isArray(clientMetadata.redirect_uris) || !clientMetadata.redirect_uris.length ||
        clientMetadata.redirect_uris.length>4 || !clientMetadata.redirect_uris.every(allowedCallback) || clientMetadata.software_statement)
        return {code:"invalid_redirect_uri",description:"Only the verified ChatGPT callback origin is allowed."};
    },
    clientIdMetadataDocumentEnabled:true,
    accessTokenTTL:3600,
    // Active sessions renew automatically; expire only after prolonged inactivity.
    refreshTokenTTL:15552000, refreshTokenIdleTTL:15552000,
    clientRegistrationTTL:31536000,
    scopesSupported:[PERMISSION,"offline_access"], requiredScopes:[PERMISSION],
    resourceMetadata:{resource,authorization_servers:[root],resource_name:"Garmin"},
  });
  return {async fetch(req,env,ctx){
    if(new URL(req.url).pathname==="/mcp"){
      const token=/^Bearer ([A-Za-z0-9_-]{43,128})$/.exec(req.headers.get("authorization")||"")?.[1];
      if(await sameSecret(token,env.MCP_ACCESS_TOKEN)) return coreWorker.fetch(req,env);
    }
    return provider.fetch(req,env,ctx);
  }};
}
function canonicalOrigin(value) {
  try {
    const url = new URL(value);
    return url.protocol === "https:" && value === url.origin ? url.origin : null;
  } catch { return null; }
}

let cached;
export default { async fetch(req, env, ctx) {
  const root = canonicalOrigin(env.MCP_PUBLIC_ORIGIN);
  if (!root || new URL(req.url).origin !== root ||
      !env.OAUTH_KV || !keyShape.test(env.MCP_ACCESS_TOKEN || "") ||
      !keyShape.test(env.OAUTH_PAIRING_CODE || "") ||
      await sameSecret(env.MCP_ACCESS_TOKEN, env.OAUTH_PAIRING_CODE))
    return page("The OAuth Worker is not configured for this origin.", 503);
  if (cached?.root !== root) cached = {root, handler: makeGarminOAuth({root})};
  return cached.handler.fetch(req, env, ctx);
}};
