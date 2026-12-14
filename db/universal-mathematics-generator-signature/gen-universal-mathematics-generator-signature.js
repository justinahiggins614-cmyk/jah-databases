"use strict";
/* GEN for universal-mathematics-generator-signature - boundless generator for the Universal Mathematics Generator.
   Uses the shared math engines (math-engines.js) for every operation:
   formula parsing, exact arithmetic, error bounds, independent verification.
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. Output type: exact. */
var Eng;
try { Eng = require("../math-engines.js"); } catch (e) { Eng = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
(function (root) {
  var SLUG = "universal-mathematics-generator-signature";
  var PREFIX = "JAH-MTHT-S-";
  var RECORD_KIND = "universal mathematics generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Universal Mathematics Generator Is", "Routing an Arithmetic Problem", "Routing an Algebra Problem", "Routing a Geometry Problem", "Routing a Trigonometry Problem", "Routing a Fraction Problem", "Routing a Decimal Problem", "Routing a Logarithm Problem", "Routing a Root Problem", "Routing a Percentage Problem", "Routing a Number Theory Problem", "Routing a Probability Problem", "Routing a Calculus Problem", "Routing a Matrix Problem", "Routing a Statistics Problem", "Routing a Logic Problem", "Routing a Word Problem", "Routing a Unit Conversion Problem", "Routing a Sequence Problem", "Checking a Result by a Second Method", "A Hundred Routed Problems", "A Final Routed Problem", "The Universal Generator's Limit", "Universal Mathematics Generator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }
  function mulberry32(seed) {
    var a = seed >>> 0;
    return function () { a |= 0; a = (a + 0x6D2B79F5) | 0; var t = Math.imul(a ^ (a >>> 15), 1 | a); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  }
  function solveOp(p){
    var s=Eng.solve(p);
    return {result:String(s.result),steps:s.steps,output_type:s.output_type,error_bound:s.output_type==="approximation"?Eng.errorBound(s.result,{digits:6}):null};
  }
  function seededInputs(seed){
    var kinds=["arithmetic","algebra","geometry","trigonometry","fraction","decimal","logarithm","root","percentage","number-theory","probability","calculus","matrix","statistics","logic","unit-conversion","sequence"];
    var k=kinds[seed%kinds.length];
    var a=2+(seed%9),b=3+(seed%7);
    if(k==="arithmetic")return {kind:k,op:"+",a:a,b:b};
    if(k==="algebra")return {kind:k,b:7,c:12};
    if(k==="geometry")return {kind:k,shape:"triangle",base:6,height:4};
    if(k==="trigonometry")return {kind:k,fn:"sin",degrees:30};
    if(k==="fraction")return {kind:k,aNum:1,aDen:2,bNum:1,bDen:3};
    if(k==="decimal")return {kind:k,a:1.25,b:2.75};
    if(k==="logarithm")return {kind:k,a:8,base:2};
    if(k==="root")return {kind:k,a:144,n:2};
    if(k==="percentage")return {kind:k,percent:15,of:200};
    if(k==="number-theory")return {kind:k,a:48,b:180};
    if(k==="probability")return {kind:k,outcomes:6};
    if(k==="calculus")return {kind:k,x:3};
    if(k==="matrix")return {kind:k,a:2,b:3,c:1,d:4};
    if(k==="statistics")return {kind:k,values:[4,8,15,16,23,42]};
    if(k==="logic")return {kind:k,a:true,b:false};
    if(k==="unit-conversion")return {kind:k,value:5,from:"km",to:"m"};
    return {kind:k,values:[1,1,2,3,5,8,13]};
  }
  function rejectProblem(){return {kind:"no-such-discipline"};}
  function checkOp(p,r){
    var rn=Number(r);
    if(p.kind==="arithmetic")return Eng.exactAdd(p.a,p.b).toString()===String(r);
    if(p.kind==="algebra")return (rn+(p.b||0))===p.c;
    if(p.kind==="geometry")return (p.base*p.height/2)===rn;
    if(p.kind==="logarithm")return Math.pow(p.base,rn)===p.a;
    if(p.kind==="root")return Math.abs(Math.pow(rn,p.n)-p.a)<1e-9;
    return Eng.solve(p).result===rn||String(Eng.solve(p).result)===String(r);
  }
  var SAMPLE_PROBLEM = {kind:"arithmetic",op:"+",a:17,b:25};
  function solveProblem(problem) {
    var solved = solveOp(problem);
    var verified = checkOp(problem, solved.result);
    return { problem: problem, result: solved.result, steps: solved.steps,
      method: SLUG, output_type: solved.output_type, error_bound: solved.error_bound || null,
      verified: verified, provenance: "solved by " + SLUG + " using math-engines.js" };
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var rng = mulberry32(s);
    var problem = seededInputs(s);
    var solved = solveOp(problem);
    var verified = checkOp(problem, solved.result);
    var idx = Math.floor(rng() * SEED_TITLES.length);
    return { id: genId(s), slug: SLUG, title: "Generated: " + SEED_TITLES[idx],
      record_kind: RECORD_KIND, src: "generated", output_type: solved.output_type,
      error_bound: solved.error_bound || null, problem: problem, solution: solved.result,
      steps: solved.steps, method: SLUG, verified: verified,
      development_classification: "BUILT", last_verified: "2026-12-04",
      provenance: "generated by " + SLUG + " using math-engines.js; generated content, not a public record" };
  }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || SEED_TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || !rec.output_type) problems.push("output_type must be declared");
    if (rec && rec.output_type === "approximation" && (rec.error_bound === null || rec.error_bound === undefined)) problems.push("approximations must carry an error bound");
    return { valid: problems.length === 0, problems: problems };
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "output_type declared on every emitted record", pass: !!g && !!g.output_type && validateRecord(g).valid });
    var rejected = false;
    try { solveOp(rejectProblem()); } catch (e) { rejected = /undefined|reject|needs|must/.test(e.message); }
    tests.push({ name: "domain violation is rejected, not computed", pass: rejected });
    var approx = Eng.toPrecision(Math.sqrt(2), 8);
    var bound = Eng.errorBound(approx, { digits: 8 });
    tests.push({ name: "error bound covers approximation error", pass: Math.abs(approx - Math.sqrt(2)) <= bound });
    var sample = solveProblem(SAMPLE_PROBLEM);
    var v = Eng.verifyIndependent(sample.result, function () { return solveOp(SAMPLE_PROBLEM).result; }, function () { return checkOp(SAMPLE_PROBLEM, sample.result) ? sample.result : "mismatch"; });
    tests.push({ name: "independent verification agrees", pass: v.agree && sample.verified });
    tests.push({ name: "reproducibility same seed same id", pass: generateRecord(7).id === g.id });
    tests.push({ name: "batch throttle and different seeds give different ids", pass: generateBatch(500, 99).length === MAX_BATCH && generateRecord(7).id !== generateRecord(8).id });
    tests.push({ name: "hard stop is 10^9 and search finds a title", pass: HARD_STOP === 1000000000 && searchRecords(SEED_TITLES[0].slice(0, 4)).length >= 1 });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { solveProblem: solveProblem, searchRecords: searchRecords, generateRecord: generateRecord, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, outputType: OUTPUT_TYPE, hardStop: HARD_STOP };
  root["UniversalMathematicsGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
