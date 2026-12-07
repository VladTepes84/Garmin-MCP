import test from 'node:test';
import assert from 'node:assert/strict';
import {Encoder,Profile} from '@garmin/fitsdk';
import {zipSync} from 'fflate';
import {catalog} from './personal-catalog.mjs';
import {fitView,summarizeSwim} from './fit.mjs';
import {createWorker} from './worker.mjs';

const env={GARMIN_API_KEY:'synthetic.key',MCP_ACCESS_TOKEN:'T'.repeat(43)};
const stamp=new Date('2025-01-03T08:00:00Z');
function sampleFit(){
  const enc=new Encoder(), m=Profile.MesgNum;
  enc.onMesg(m.FILE_ID,{type:'activity',manufacturer:'development',product:1,serialNumber:10499,timeCreated:stamp});
  enc.onMesg(m.SESSION,{sport:'swimming',subSport:'lapSwimming',poolLength:25,poolLengthUnit:'metric',firstLengthIndex:0,numLengths:3,numActiveLengths:2, startTime:stamp});
  enc.onMesg(m.LENGTH,{messageIndex:0,lengthType:'active',startTime:stamp,totalTimerTime:25,totalElapsedTime:25,totalStrokes:19,swimStroke:'freestyle'});
  enc.onMesg(m.LENGTH,{messageIndex:1,lengthType:'idle',totalTimerTime:50,totalElapsedTime:50});
  enc.onMesg(m.LENGTH,{messageIndex:2,lengthType:'active',totalTimerTime:35,totalElapsedTime:35,totalStrokes:21,swimStroke:'freestyle'});
  enc.onMesg(m.RECORD,{timestamp:stamp,heartRate:155,positionLat:53333,positionLong:45331});
  return enc.close();
}
const fit=sampleFit(), zip=zipSync({'activity.fit':fit});
function fixture(handler){
 const traffic=[];
 return {w:createWorker(async req=>{const url=new URL(req.url);traffic.push({url,method:req.method,accept:req.headers.get('accept')});return req.method==='POST'?new Response('fixture.test.token'):handler(url,req);}),traffic};
}
async function call(w,name,args={},e=env){
 const request=new Request('https://mcp.invalid/mcp',{method:'POST',headers:{Authorization:'Bearer '+e.MCP_ACCESS_TOKEN,'content-type':'application/json'},body:JSON.stringify({id:1,jsonrpc:'2.0',method:'tools/call',params:{name,arguments:args}})});
 const msg=await (await w.fetch(request,e)).json();
 return {payload:JSON.parse(msg.result.content[0].text),error:msg.result.isError};
}
const sampleFor=(name,type)=>type==='date'?'2025-01-03':name==='activityId'?12345:type==='array'?['RUNNING','CYCLING']:type==='boolean'?false:1;
for(const [dataset,o] of Object.entries(catalog)){
 test('official read '+dataset,async()=>{
  const parameters=Object.fromEntries(o.params.filter(p=>p[3]||p[0]==='sport').map(([n,_,t])=>[n,sampleFor(n,t)]));
  const {w,traffic}=fixture(()=>dataset==='activity_original'?new Response(zip):new Response(null,{status:204}));
  const r=await call(w,'garmin_personal_data',{dataset,parameters,...(dataset==='activity_original'?{section:'summary'}:{})});
  assert.equal(r.error,false,JSON.stringify(r));
  assert.equal(traffic.length,2);
  assert.equal(traffic[1].method,'GET');
  assert.equal(traffic[1].url.origin,'https://personal.connectapi.garmin.com');
  assert.equal(traffic[1].url.pathname,o.path.replace(/\{(\w+)\}/g,(_,n)=>String(parameters[n])));
  if(dataset==='nutrition')assert.equal(traffic[1].url.searchParams.get('includeMedia'),'false');
  if(dataset==='activity_original')assert.equal(traffic[1].accept,'*/*');
  if(dataset==='vo2_max')assert.deepEqual(traffic[1].url.searchParams.getAll('sport'),['RUNNING','CYCLING']);
 });
}
test('capabilities require MCP authorization but do not query Garmin',async()=>{
 const {w,traffic}=fixture(()=>Response.json({}));
 const r=await call(w,'garmin_capabilities',{}, {MCP_ACCESS_TOKEN:env.MCP_ACCESS_TOKEN}); assert.equal(r.payload.datasets.length,28);assert.equal(traffic.length,0);
});
test('input is constrained before network access',async()=>{
 const {w,traffic}=fixture(()=>Response.json({}));
 for(const [dataset,parameters] of [['__proto__',{}],['activity_detail',{activityId:'../login'}],['sleep_day',{date:'2025-02-29'}],['activity_search',{limit:1000}],['steps',{startDate:'2025-01-01',endDate:'2025-02-01'}],['activity_detail',{activityId:1,raw:true}]]){
  assert.equal((await call(w,'garmin_personal_data',{dataset,parameters})).error,true);
 }
 assert.equal(traffic.length,0);
});
test('projection preserves sports metrics and hides locations and personal fields',async()=>{
 const {w}=fixture(()=>Response.json([{activityId:1,activityName:'hidden',locationName:'hidden',ownerId:123,startLatitude:45,activityType:{typeKey:'lap_swimming'},distance:2000,totalSets:12,activityTrainingLoad:28}]));
 const out=await call(w,'garmin_personal_data',{dataset:'activity_search',parameters:{limit:1}});
 assert.deepEqual(out.payload.data,[{activityId:1,activityType:{typeKey:'lap_swimming'},distance:2000,totalSets:12,activityTrainingLoad:28}]);
 assert.equal(out.payload.garminPage.nextStart,1);
});
test('heart-rate samples can be paginated with no account ID',async()=>{
 const {w}=fixture(()=>Response.json({userProfilePK:7,restingHeartRate:49,heartRateValues:[[1000,49],[2000,50],[3000,52]]}));
 const result=await call(w,'garmin_personal_data',{dataset:'heart_rate',parameters:{date:'2025-01-03'},section:'heartRateValues',offset:1,limit:1});
 assert.deepEqual(result.payload.data,[[2000,50]],JSON.stringify(result));assert.equal(result.payload.page.nextOffset,2);
});
test('FIT ZIP decodes real binary; two active lengths exclude 50 sec of rests',async()=>{
 const {w}=fixture(()=>new Response(zip));
 const r=await call(w,'garmin_swim_details',{activityId:123,section:'summary'});
 assert.equal(r.error,false,JSON.stringify(r));
 assert.equal(r.payload.data.activeDistanceM,50);assert.equal(r.payload.data.activeSeconds,60);
 assert.equal(r.payload.data.swimPaceSecPer100M,120);assert.equal(r.payload.data.recordedRestSeconds,50);
 assert.equal(fitView(fit).records[0].heartRate,155);
 assert.ok(!JSON.stringify(fitView(fit)).includes('position'));
});
test('FIT absent rest and timing are never backfilled; bad CRC and unrelated formats fail',()=>{
 const s=summarizeSwim([{sport:'swimming',subSport:'lapSwimming',poolLength:25,numActiveLengths:3}],[{lengthType:'active',totalTimerTime:30},{lengthType:'active'}]);
 assert.equal(s.state,'partial');assert.equal(s.summary.countUsedForPace,1);assert.equal(s.summary.recordedRestSeconds,null);
 assert.throws(()=>fitView(new Uint8Array([0x50,0x4b,0x03,0x04])));
 const broken=fit.slice();broken[broken.length-1]^=1;assert.throws(()=>fitView(broken),/fit_integrity/);
});
