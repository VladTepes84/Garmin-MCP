import test from "node:test";
import assert from "node:assert/strict";
import {createWorker} from "./worker.mjs";
const env={MCP_ACCESS_TOKEN:"T".repeat(43),GARMIN_API_KEY:"fixture.api.key.only"};
const responseFixture={data:[{calendarDate:"2026-12-06",lastNightAvg:52,restingHeartRate:49,sleepTimeSeconds:25700,distance:2500,activityType:{typeKey:"lap_swimming"},activityName:"private",startLatitude:45,activityId:112,startLongitude:8,summaryDTO:{averagePower:181},lastNight5MinHigh:"private"}]};
const args={startDate:"2026-12-01",endDate:"2026-12-06"};
const call=(name="garmin_recovery",a=args)=>({id:9,method:"tools/call",params:{name,arguments:a}});
function req(body={id:1,method:"tools/list"},opts={}){
  return new Request("https://mcp.test"+(opts.path||"/mcp"),{method:opts.method||"POST",
    headers:{"content-type":"application/json","accept":"application/json, text/event-stream",
      ...opts.noauth?{}:{authorization:"Bearer "+env.MCP_ACCESS_TOKEN},...opts.headers},
    ...opts.method==="GET"?{}:{body:opts.raw??JSON.stringify({jsonrpc:"2.0",...body})}});
}
function fixture(tweak){
  const traffic=[];
  return {traffic,w:createWorker(async request=>{
    traffic.push(request);
    if(tweak){const changed=tweak(request);if(changed)return changed;}
    return request.method==="POST"?new Response("fixture.access.token"):Response.json(responseFixture);
  })};
}
async function result(w,body,opts,e=env){return (await (await w.fetch(req(body,opts),e)).json()).result;}
async function payload(w,body,opts,e=env){
  const r=await result(w,body,opts,e);return {isError:r.isError,body:JSON.parse(r.content[0].text)};
}
test("MCP initialize negotiates current transport and lists only reads",async()=>{
  const {w,traffic}=fixture();
  const v=await result(w,{id:1,method:"initialize",params:{protocolVersion:"2025-11-25"}});
  assert.equal(v.protocolVersion,"2025-11-25");
  const l=await result(w,{id:2,method:"tools/list"},{headers:{"mcp-protocol-version":"2025-11-25"}});
  assert.deepEqual(l.tools.map(t=>t.name),["garmin_recovery","garmin_activities","garmin_capabilities","garmin_personal_data","garmin_swim_details"]);
  assert.ok(l.tools.every(t=>t.annotations.readOnlyHint && !t.annotations.destructiveHint));
  assert.equal(traffic.length,0);
});
test("rejects missing/wrong tokens and unset server token before contacting Garmin",async()=>{
  const {w,traffic}=fixture();
  for(const [reqOpts,e] of [[{noauth:true},env],[{headers:{authorization:"Bearer "+"X".repeat(43)}},env],[{},{}]])
    assert.equal((await w.fetch(req(call(),reqOpts),e)).status,401);
  assert.equal(traffic.length,0);
});
test("rejects arbitrary origins and handles stateless methods",async()=>{
  const {w}=fixture();
  assert.equal((await w.fetch(req(call(),{headers:{origin:"https://random.test"}}),env)).status,403);
  assert.equal((await w.fetch(req(call(),{method:"GET"}),env)).status,405);
  assert.equal((await w.fetch(req({method:"notifications/initialized"}),env)).status,202);
  assert.equal((await w.fetch(req(call(),{path:"/other"}),env)).status,404);
});
test("reports invalid dates and missing Garmin key without network activity",async()=>{
  const {w,traffic}=fixture();
  for(const startDate of ["2026-10-01","2026-11-31","2026-12-08","2026/12/01"])
    assert.equal((await payload(w,call("garmin_recovery",{...args,startDate}))).isError,true);
  assert.equal((await payload(w,call(),{}, {...env,GARMIN_API_KEY:""})).isError,true);
  assert.equal(traffic.length,0);
});
test("three recovery sources and activity source, only Garmin HTTPS, no redirects",async()=>{
  const {w,traffic}=fixture();
  const a=await payload(w,call());const b=await payload(w,call("garmin_activities"));
  assert.deepEqual(Object.keys(a.body.data),["sleep","hrv","daily"]);
  assert.deepEqual(Object.keys(b.body.data),["activities"]);
  assert.equal(traffic.length,5);
  for(const r of traffic){assert.equal(new URL(r.url).origin,"https://personal.connectapi.garmin.com");assert.equal(r.redirect,"manual");}
  assert.equal(traffic[0].method,"POST");
  assert.equal(traffic[0].headers.get("authorization"),"ApiKey "+env.GARMIN_API_KEY);
  assert.ok(traffic.slice(1).every(r=>r.method==="GET"&&r.headers.get("authorization")==="Bearer fixture.access.token"));
  assert.equal(new URL(traffic.at(-1).url).searchParams.get("limit"),"20");
  assert.ok(Object.hasOwn(a.body.data.hrv.data[0],"lastNightAvg"));
  assert.equal(b.body.data.activities.data[0].summaryDTO.averagePower,181);
  const out=JSON.stringify([a,b]);
  for(const denied of ["private","startLatitude","startLongitude","activityId","fixture.access","fixture.api"]) assert.ok(!out.includes(denied));
});
test("partial upstream errors remain partial and never disclose upstream response",async()=>{
  const {w}=fixture(r=>r.url.includes("/hrv-service/")?new Response("do not echo this",{status:429}):null);
  const out=await payload(w,call());
  assert.equal(out.isError,false);
  assert.equal(out.body.unavailable.hrv,"garmin_http_429");
  assert.ok(!JSON.stringify(out).includes("do not echo"));
});
test("rejects oversized or malformed JSON",async()=>{
  const {w}=fixture();
  assert.equal((await w.fetch(req(null,{raw:" ".repeat(17000)}),env)).status,413);
  const out=await (await w.fetch(req(null,{raw:"{"}),env)).json();
  assert.equal(out.error.code,-32700);
});

test("upstream redirects are not followed; malformed token is classified",async()=>{
 const redirected=fixture(r=>r.method==="POST"?new Response(null,{status:307,headers:{location:"https://other.invalid/token"}}):null);
 const x=await payload(redirected.w,call("garmin_activities"));
 assert.equal(x.body.unavailable.activities,"garmin_http_307");
 assert.equal(redirected.traffic.length,1);
 const broken=fixture(r=>r.method==="POST"?new Response("<not a token>"):null);
 const y=await payload(broken.w,call("garmin_activities"));
 assert.equal(y.body.unavailable.activities,"token_format");
});

test("recovery can request one source without calling unrelated endpoints",async()=>{
 const {w,traffic}=fixture();
 const r=await payload(w,call("garmin_recovery",{...args,metric:"hrv"}));
 assert.deepEqual(Object.keys(r.body.data),["hrv"]);
 assert.equal(traffic.length,2);
});

test("one-day heart rate fetches the official daily route without exposing timelines",async()=>{
 const {w,traffic}=fixture(r=>r.url.includes("/wellness-service/")?Response.json({restingHeartRate:49,heartRateValues:[[123,155]]}):null);
 const day="2026-12-06";
 const x=await payload(w,call("garmin_recovery",{startDate:day,endDate:day,metric:"daily"}));
 assert.deepEqual(x.body.data.daily,{restingHeartRate:49});
 assert.equal(new URL(traffic.at(-1).url).searchParams.get("date"),day);
});
