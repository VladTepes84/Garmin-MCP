import {newTools,isNewTool,extendedRead} from "./personal.mjs";
import {FIT_LIMIT} from "./fit.mjs";
const GARMIN = "https://personal.connectapi.garmin.com";
const EXCHANGE = "/personalapitoken-service/personal-api/personal-api-key/token";
const PROTOCOLS = ["2025-03-26","2025-06-18","2025-11-25","2026-07-28"];
const ENDPOINTS = {
  sleep: "/sleep-service/sleep/dailySleepSummariesByDate",
  daily: "/usersummary-service/v2/dailysummaries",
  activities: "/activitylist-service/activities/search/activities",
};
const HELP = {
  recovery: "Sleep, HRV and resting heart rate. Compare with personal baseline; not a medical assessment.",
  activities: "Recent activities with type, duration, distance and recorded heart-rate, pace or power metrics. Up to 20, no GPS.",
};
const fields = new Set(("calendarDate date startTimeLocal duration movingDuration elapsedDuration "+
  "distance averageHR maxHR averageSpeed maxSpeed averagePower maxPower normalizedPower "+
  "averageSwolf averageStrokeRate aerobicTrainingEffect anaerobicTrainingEffect elevationGain "+
  "restingHeartRate minHeartRate maxHeartRate averageRestingHeartRate lastSevenDaysAvgRestingHeartRate avgHrv weeklyAvg "+
  "lastNightAvg lastNight5MinHigh status balancedLow balancedUpper lowUpper baselineStatus "+
  "sleepTimeSeconds sleepDuration sleepScoreValue totalSleepSeconds deepSleepSeconds lightSleepSeconds "+
  "remSleepSeconds awakeSleepSeconds score value totalSteps bodyBatteryMostRecentValue nightAverage "+
  "nightHighest averagePace activityType typeKey").split(" "));
const containers = new Set(("data activities activityType activityTypeDTO dailySleepDTO dailySleep sleepScores "+
  "overall hrvSummary hrvSummaries summaryDTO baseline dailySleepSummaries wellnessSummary activityList activitySummaries").split(" "));
const enumValues = new Set(("balanced unbalanced low poor good fair excellent none unknown running cycling lap_swimming "+
  "swimming open_water_swimming strength_training indoor_cycling virtual_ride track_running treadmill_running "+
  "road_biking trail_running mountain_biking walking hiking yoga cardio").split(" "));
const iso = /^\d{4}-\d{2}-\d{2}$/;
const time = /^\d{4}-\d{2}-\d{2}(?:[ T]\d{2}:\d{2}:\d{2})?$/;
const schema = {type:"object",properties:{startDate:{type:"string",format:"date"},endDate:{type:"string",format:"date"}},
  required:["startDate","endDate"],additionalProperties:false};
const tools = Object.entries(HELP).map(([k,desc])=>({name:"garmin_"+k,description:desc,inputSchema:k==="recovery"?{...schema,properties:{...schema.properties,metric:{type:"string",enum:["sleep","hrv","daily"]}}}:schema,
  annotations:{readOnlyHint:true,destructiveHint:false,openWorldHint:true}})).concat(newTools);
const control = {"cache-control":"no-store","x-content-type-options":"nosniff","referrer-policy":"no-referrer"};
const enc = new TextEncoder();
const json = (body,status=200,headers={}) => new Response(JSON.stringify(body),{status,headers:{
  ...control,"content-type":"application/json; charset=utf-8",...headers}});
const empty = status => new Response(null,{status,headers:control});
const rpc = (id,result) => json({jsonrpc:"2.0",id,result});
const err = (id,code,message) => json({jsonrpc:"2.0",id,error:{code,message}});
const content = (body,isError=false) => ({isError,content:[{type:"text",text:JSON.stringify(body)}]});
const formatSecret = x => typeof x === "string" && /^[\x21-\x7e]{12,4096}$/.test(x);
async function authorized(request,secret){
  const provided = /^Bearer ([A-Za-z0-9_-]{43,128})$/.exec(request.headers.get("authorization") || "")?.[1];
  if (!provided || !/^[A-Za-z0-9_-]{43,128}$/.test(secret || "")) return false;
  const [lhs,rhs] = await Promise.all([provided,secret].map(x=>crypto.subtle.digest("SHA-256",enc.encode(x))));
  const left=new Uint8Array(lhs), right=new Uint8Array(rhs);
  let diff=0; for(let i=0;i<32;i++) diff |= left[i]^right[i];
  return diff===0;
}
function permitOrigin(request,env) {
  const origin=request.headers.get("origin");
  return origin === null || (env.MCP_ALLOWED_ORIGINS || "").split(",").map(x=>x.trim()).includes(origin);
}
function dates(args){
  if (!args || typeof args!=="object" || Object.keys(args).some(k=>!["startDate","endDate","metric"].includes(k))) throw new Error("invalid_dates");
  let d=[args.startDate,args.endDate].map(s=>{
    if(typeof s!=="string"||!iso.test(s)) throw new Error("invalid_dates");
    const v=new Date(s+"T00:00:00Z");
    if (!Number.isFinite(+v)||v.toISOString().slice(0,10)!==s) throw new Error("invalid_dates");
    return +v;
  });
  if (d[1]-d[0] < 0 || d[1]-d[0] > 27*86400000) throw new Error("invalid_dates");
  return args;
}
function trim(v,depth=0){
  if(depth>8 || !v || typeof v!=="object") return null;
  if(Array.isArray(v)) return v.slice(0,60).map(x=>trim(x,depth+1)).filter(x=>x!==null && (Array.isArray(x)?x.length:Object.keys(x).length));
  const result={};
  for(let [k,x] of Object.entries(v)){
    if(x && typeof x==="object" && containers.has(k)){
      const val=trim(x,depth+1);
      if(val && (Array.isArray(val)?val.length:Object.keys(val).length)) result[k]=val;
    } else if(fields.has(k) && (Number.isFinite(x) || typeof x==="string" && (enumValues.has(x.toLowerCase())||time.test(x)))) result[k]=x;
  }
  return result;
}
async function boundedBody(body,limit){
  if (!body) return "";
  const reader=body.getReader(), decoder=new TextDecoder();
  let total=0,text="";
  try{
    while(true){
      const {done,value}=await reader.read();
      if(done) return text+decoder.decode();
      total+=value.byteLength;
      if(total>limit){await reader.cancel();throw new Error("size_limit");}
      text+=decoder.decode(value,{stream:true});
    }
  } finally {reader.releaseLock();}
}
export function createWorker(upstream=(req)=>fetch(req)){
  let session=null;
  async function send(path,auth,params={},method="GET"){
    const url=new URL(GARMIN+path);
    for(const [k,v] of Object.entries(params)) for(const item of Array.isArray(v)?v:[v]) url.searchParams.append(k,String(item));
    const phase=method==="POST"?"token":"data";
    let res;
    try {
      res=await upstream(new Request(url,{method,headers:{authorization:auth,accept:"application/json, text/plain"},
        redirect:"manual",signal:AbortSignal.timeout(7000)}));
    } catch (ex) {
      const t=ex?.name==="TimeoutError"?"timeout":"request_failed";
      throw new Error(phase+"_"+t);
    }
    if(!res.ok){
      if(res.status===401) session=null;
      throw new Error("garmin_http_"+res.status);
    }
    try { return await boundedBody(res.body,2097152); } catch { throw new Error(phase+"_body_failed"); }
  }
  async function readBinary(path,auth){
    let res;
    try{res=await upstream(new Request(GARMIN+path,{headers:{authorization:auth,accept:"*/*"},redirect:"manual",signal:AbortSignal.timeout(12000)}));}
    catch {throw Error("fit_download_failed");}
    if(!res.ok){if(res.status===401)session=null;throw Error("garmin_http_"+res.status);}
    if(!res.body||Number(res.headers.get("content-length"))>FIT_LIMIT)throw Error("fit_size_limit");
    const r=res.body.getReader(), chunks=[];
    let size=0;
    try{for(;;){const {value,done}=await r.read();if(done)break;
      size+=value.byteLength;if(size>FIT_LIMIT){await r.cancel();throw Error("fit_size_limit");}
      chunks.push(value);
    }}finally{r.releaseLock();}
    const out=new Uint8Array(size);let offset=0;for(const c of chunks){out.set(c,offset);offset+=c.byteLength;}return out;
  }
  async function access(key){
    if(session?.key===key && Date.now()<session.until) return session.token;
    const token=(await send(EXCHANGE,"ApiKey "+key,{},"POST")).trim();
    if(!/^[A-Za-z0-9._~-]{12,16000}$/.test(token)) throw new Error("token_format");
    session={key,token,until:Date.now()+3600000};
    return token;
  }
  async function get(kind,s,e,key){
    const dailySingle=kind==="daily" && s===e;
    const path=kind==="hrv"?"/hrv-service/hrv/daily/"+s+"/"+e:dailySingle?"/wellness-service/wellness/dailyHeartRate":ENDPOINTS[kind];
    const params=kind==="hrv"?{}:dailySingle?{date:s}:{startDate:s,endDate:e};
    if(kind==="activities") Object.assign(params,{start:0,limit:20});
    const raw=await send(path,"Bearer "+await access(key),params);
    try {return trim(JSON.parse(raw));} catch {throw new Error("data_format");}
  }
  return {async fetch(request,env={}){
    const url=new URL(request.url);
    if(url.pathname!=="/mcp") return json({error:"Not found"},404);
    if(!permitOrigin(request,env)) return json({error:"Origin not allowed"},403);
    if(!await authorized(request,env.MCP_ACCESS_TOKEN)) return json({error:"Unauthorized"},401,{"www-authenticate":'Bearer realm="Garmin MCP"'});
    if(request.method!=="POST") return json({error:"Method not allowed"},405,{allow:"POST"});
    const transportAccept=request.headers.get("accept")||"";
    if(transportAccept && !transportAccept.includes("application/json") && !transportAccept.includes("*/*"))
      return json({error:"Response type is application/json"},406);
    const suppliedVersion=request.headers.get("mcp-protocol-version");
    if(suppliedVersion&&!PROTOCOLS.includes(suppliedVersion)) return json({error:"Unsupported MCP protocol version"},400);
    if(!/^application\/json(?:\s*;|$)/i.test(request.headers.get("content-type")||"")) return json({error:"Use application/json"},415);
    let msg; try {msg=JSON.parse(await boundedBody(request.body,16384));}
    catch(e){return e.message==="size_limit"?json({error:"Request too large"},413):err(null,-32700,"Parse error");}
    if(!msg || Array.isArray(msg) || msg.jsonrpc!=="2.0" || typeof msg.method!=="string")
      return err(null,-32600,"Invalid request");
    if(!Object.hasOwn(msg,"id")) return empty(202);
    const {id,method,params}=msg;
    switch(method){
      case "initialize": return rpc(id,{protocolVersion:PROTOCOLS.includes(params?.protocolVersion)?params.protocolVersion:"2025-11-25",serverInfo:{name:"garmin-connect-mcp",version:"0.3.0"},capabilities:{tools:{}}});
      case "server/discover": return rpc(id,{supportedVersions:["2026-07-28"],capabilities:{tools:{}}});
      case "ping": return rpc(id,{});
      case "tools/list": return rpc(id,{tools});
      case "tools/call": {
        if(!tools.some(x=>x.name===params?.name)) return err(id,-32602,"Unknown tool");
        if(isNewTool(params.name)){
          if(params.name!=="garmin_capabilities"&&!formatSecret(env.GARMIN_API_KEY))return rpc(id,content({error:"Garmin has not been configured."},true));
          try{return rpc(id,content(await extendedRead(params.name,params.arguments??{},access,send,readBinary,env.GARMIN_API_KEY)));}
          catch(e){
            const code=e?.message;
            return rpc(id,content({error:/^(?:garmin_http_\d{3}|fit_[a-z_]+|invalid_[a-z_]+|missing_parameter|section_(?:unavailable|is_not_array)|(?:token|data)_[a-z_]+)$/.test(code??"")?code:"garmin_response_unavailable"},true));
          }
        }
        let s,e,metric;try{const d=dates(params.arguments);s=d.startDate;e=d.endDate;metric=d.metric;if(metric!==undefined && (params.name!=="garmin_recovery" || !["sleep","hrv","daily"].includes(metric)))throw new Error("invalid_metric");}catch{return rpc(id,content({error:"Use an inclusive range of 1–28 days in YYYY-MM-DD."},true));}
        if(!formatSecret(env.GARMIN_API_KEY)) return rpc(id,content({error:"Garmin has not been configured."},true));
        const kinds=params.name==="garmin_recovery"?(metric?[metric]:["sleep","hrv","daily"]):["activities"];
        const data={}, unavailable={};
        for(const kind of kinds) try{data[kind]=await get(kind,s,e,env.GARMIN_API_KEY);}
        catch(ex){const msg=String(ex?.message??"");unavailable[kind]=/^(garmin_http_\d{3}|(?:token|data)_(?:timeout|request_failed|body_failed|format))$/.test(msg)?msg:/different request/i.test(msg)?"runtime_io_scope":/cpu|resource limit/i.test(msg)?"runtime_limit":ex?.name==="TypeError"?"runtime_type_error":"upstream_unavailable";}
        return rpc(id,content({source:"Garmin Connect Personal API",startDate:s,endDate:e,data,unavailable},Object.keys(data).length===0));
      }
      default:return err(id,-32601,"Method not found");
    }
  }};
}
export default createWorker();
