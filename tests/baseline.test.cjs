// Dependency-free baseline regression tests. Run: node --test tests/baseline.test.cjs
const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const html = read('index.html');
const scripts = [...html.matchAll(/<script\b[^>]*>([\s\S]*?)<\/script>/gi)].map(m => m[1]);
const source = scripts[0];
function context() {
  const start = source.indexOf('const foods =');
  const end = source.indexOf('const storageKey =');
  const dayStart = source.indexOf('function dayTotal(');
  const dayEnd = source.indexOf('let weekDay=', dayStart);
  assert.ok(start >= 0 && end > start && dayStart >= 0 && dayEnd > dayStart, 'Update test extraction if app is refactored');
  const c = vm.createContext({});
  vm.runInContext(source.slice(start,end) + '\nlet records = {};\n' + source.slice(dayStart,dayEnd), c);
  return code => vm.runInContext(code, c);
}
test('inline scripts and service worker parse', () => {
  assert.ok(scripts.length > 0);
  for (const script of scripts) new vm.Script(script);
  new vm.Script(read('service-worker.js'));
});
test('PWA manifest and cached asset files exist; release versions agree', () => {
  const manifest = JSON.parse(read('manifest.json'));
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.scope, './');
  assert.ok(manifest.icons.length >= 2);
  for (const icon of manifest.icons) assert.ok(fs.existsSync(path.join(root, icon.src)), icon.src);
  const sw = read('service-worker.js');
  const assets = sw.match(/const urls = \[([^\]]+)\]/);
  assert.ok(assets, 'Cache asset list not found');
  for (const m of assets[1].matchAll(/'([^']+)'/g)) assert.ok(fs.existsSync(path.join(root,m[1])),m[1]);
  const version = sw.match(/const CACHE = PREFIX \+ 'v(\d+\.\d+\.\d+)'/);
  assert.ok(version);
  assert.ok(read('README.md').includes('v'+version[1]));
  assert.ok(html.includes('v'+version[1]));
});
test('BMR for both formula variants and null profile', () => {
  const run = context();
  assert.equal(run("bmr({age:30,weight:80,height:180,sex:'male'})"),1780);
  assert.equal(run("bmr({age:30,weight:80,height:180,sex:'female'})"),1614);
  assert.equal(run('bmr(null)'),null);
});
test('profile and goal validation reject out-of-range input', () => {
  const run = context();
  assert.equal(run("!!validProfile({age:19,weight:80,height:180,sex:'male'})"),true);
  assert.equal(run("!!validProfile({age:18,weight:80,height:180,sex:'male'})"),false);
  assert.equal(run("!!validProfile({age:30,weight:NaN,height:180,sex:'male'})"),false);
  assert.equal(run("!!validGoal({mode:'weekly',value:14000})"),true);
  assert.equal(run("!!validGoal({mode:'weekly',value:0})"),false);
});
test('TDEE activity snapshots and historical stability', () => {
  const run = context();
  run("profile={age:30,weight:80,height:180,sex:'male'}; activityRecords['2026-12-01']='sedentary'; snapshot('2026-12-01')");
  assert.equal(run("activityFor('2026-12-01').calories"),2136);
  assert.equal(run("goalFor('2026-12-01')"),2136);
  run("profile.weight=100; activityRecords['2026-12-02']='general'; snapshot('2026-12-02')");
  assert.equal(run("activityFor('2026-12-01').calories"),2136);
  assert.equal(run("activityFor('2026-12-02').calories"),3069);
});
test('weekly custom goal divides by seven; no activity is not zero burn', () => {
  const run = context();
  run("goalSettings={mode:'weekly',value:14000}; snapshot('2026-12-01')");
  assert.equal(run("goalFor('2026-12-01')"),2000);
  assert.equal(run("activityFor('2026-12-01')"),null);
  assert.equal(run("energyRecords['2026-12-01'].burn"),null);
});
test('legacy activity without snapshot does not invent TDEE', () => {
  const run = context();
  run("activityRecords['2026-12-01']='sedentary'");
  assert.equal(run("activityFor('2026-12-01')"),null);
  assert.equal(run("goalFor('2026-12-01')"),null);
});
test('daily sum, status thresholds and Monday-based week boundaries', () => {
  const run = context();
  run("records['2026-12-01']=[{total:80},{total:156}]; goalSettings={mode:'daily',value:2000}; snapshot('2026-12-01')");
  assert.equal(run("dayTotal('2026-12-01')"),236);
  assert.equal(run("getStatus(2100,'2026-12-01').color"),'high');
  assert.equal(run("getStatus(1800,'2026-12-01').color"),'normal');
  assert.equal(run("getStatus(1799,'2026-12-01').color"),'low');
  assert.equal(run("weekStart('2026-12-06')"),'2026-11-30');
  assert.equal(run("dateAdd('2026-12-31',1)"),'2027-01-01');
});

test('goal status boundary values and missing data', () => {
 const run=context();
 for(const [total,goal,food,color] of [[0,2000,false,'neutral'],[100,null,true,'neutral'],[0,2000,true,'low'],[1799.99,2000,true,'low'],[1800,2000,true,'normal'],[2000,2000,true,'normal'],[2000.01,2000,true,'high']])assert.equal(run(`energyStatus(${total},${goal},${food}).color`),color);
 assert.equal(run('energyStatus(1900,2000,true).percent'),95);
});
test('weekly status uses paired days only and excludes future',()=>{
 const run=context();
 const v=JSON.parse(run("JSON.stringify(pairedEnergy([{food:true,total:1800,goal:2000},{food:false,total:0,goal:2000},{food:true,total:500,goal:null},{future:true,food:true,total:1000,goal:2000}]))"));
 assert.deepEqual(v,{intake:1800,goal:2000,count:1});
});
test('catalog has unique IDs, all 15 categories, portions and provenance',()=>{
 const run=context();const f=JSON.parse(run('JSON.stringify(foods)'));const c=JSON.parse(run('JSON.stringify(categories)'));
 assert.equal(c.length,15);assert.equal(new Set(f.map(x=>x.id)).size,f.length);assert.equal(f.length,350);
 for(const row of f){assert.ok(c.some(x=>x.id===row.category));assert.ok(Number.isFinite(row.calories)&&row.calories>=0);for(const k of ['unit','weight','method','source'])assert.ok(row[k]);assert.ok(typeof row.estimate==='boolean');assert.match(row.url,/^https:\/\//);}
 for(const cat of c)assert.ok(f.some(x=>x.category===cat.id));
});
test('custom preferences validation and legacy backup compatibility',()=>{
 const run=context();
 const start=source.indexOf("const prefsKey="),end=source.indexOf("let records = {};",start);
 assert.ok(start>=0&&end>start);run(source.slice(start,end));
 assert.equal(run("validatePrefs({custom:[],favorites:['rice-white'],counts:{'rice-white':2}}).counts['rice-white']"),2);
 assert.throws(()=>run("validatePrefs({custom:[],favorites:['unknown'],counts:{}})"));
 assert.throws(()=>run("validatePrefs({custom:[],favorites:[],counts:{'rice-white':-1}})"));
 const custom={id:'custom-test',name:'อาหารทดสอบ',unit:'ชิ้น',weight:'30 กรัม',calories:12.5};
 const p=JSON.parse(run("JSON.stringify(validatePrefs("+JSON.stringify({custom:[custom],favorites:["custom-test"],counts:{"custom-test":1}})+"))"));
 assert.equal(p.custom[0].calories,12.5);assert.equal(p.custom[0].category,'custom');
 assert.ok(source.includes('data.foodPrefs===undefined?null:validatePrefs(data.foodPrefs)'));
});

test('goal presets, guardrails and legacy compatibility',()=>{const run=context();run("profile={age:30,weight:80,height:180,sex:'male'}");for(const [k,v] of Object.entries({maintain:2500,lose:2250,gain:2750,muscle:2625,fatloss:2250}))assert.equal(run(`autoTarget(profile,2500,'${k}')`),v);assert.equal(run("autoTarget({...profile,weight:50},2000,'lose')"),null);assert.equal(run("autoTarget(profile,1200,'lose')"),null);assert.equal(run("!!validGoal({mode:'auto',value:null})"),true);});
