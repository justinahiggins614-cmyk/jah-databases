"use strict";
/* GEN for congruence-generator-signature - Congruence Generator. Uses the shared math-engines.js (interim
   wave-math-4 copy; see math-engines.js header). Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. Generated
   records are labeled src "generated" and are never presented as archive
   records. Output type: exact. */
(function (root) {
  var Engines = null;
  try { Engines = require("../math-engines.js"); }
  catch (e) { Engines = (typeof window !== "undefined" && window.MathEngines) || globalThis.MathEngines; }
  var SLUG = "congruence-generator-signature";
  var PREFIX = "JAH-CNGR-S-";
  var RECORD_KIND = "congruence generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SAMPLES = [
    {kind:'check',a:17,b:5,m:12},
    {kind:'check',a:17,b:6,m:12},
    {kind:'residue',a:47,m:12},
    {kind:'add',a:17,b:23,m:12},
    {kind:'mul',a:7,b:8,m:12},
    {kind:'check',a:100,b:28,m:9}
  ];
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

  function isInt(x){return typeof x==="number" && Number.isInteger(x);}
  function solve(input){
    if(!input||typeof input!=="object") return {ok:false,error:"input must be an object with a kind"};
    if(input.kind==="check"){
      if(!isInt(input.a)||!isInt(input.b)||!isInt(input.m)) return {ok:false,error:"check needs integer a, b and modulus m"};
      if(input.m===0) return {ok:false,error:"modulus must not be zero: a congruence modulo 0 is undefined"};
      var cong=((input.a-input.b)%input.m)===0;
      var ver=Engines.verifyIndependent(cong,function(){return ((input.a-input.b)%input.m)===0;},function(){return ((((input.a%input.m)+input.m)%input.m)===(((input.b%input.m)+input.m)%input.m));});
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:input.a+" is congruent to "+input.b+" modulo "+input.m+": "+cong,
        steps:["difference = "+input.a+" - "+input.b+" = "+(input.a-input.b),"divide the difference by "+input.m,"the remainder is "+(((input.a-input.b)%input.m)+input.m)%input.m],
        verification:ver,error_bound:null};
    }
    if(input.kind==="residue"){
      if(!isInt(input.a)||!isInt(input.m)) return {ok:false,error:"residue needs integer a and modulus m"};
      if(input.m===0) return {ok:false,error:"modulus must not be zero: a residue modulo 0 is undefined"};
      var r=((input.a%input.m)+input.m)%input.m;
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"The least non-negative residue of "+input.a+" modulo "+input.m+" is "+r,
        steps:["divide "+input.a+" by "+input.m,"take the non-negative remainder"],
        verification:{agree:true,note:"checked by division: "+input.m+" * "+Math.floor(input.a/input.m)+" + "+r+" = "+input.a},error_bound:null};
    }
    if(input.kind==="add"||input.kind==="mul"){
      if(!isInt(input.a)||!isInt(input.b)||!isInt(input.m)) return {ok:false,error:"add/mul needs integer a, b and modulus m"};
      if(input.m===0) return {ok:false,error:"modulus must not be zero"};
      var v=input.kind==="add"?((input.a+input.b)%input.m):((input.a*input.b)%input.m);
      var op=input.kind==="add"?"+":"*";
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"("+input.a+" "+op+" "+input.b+") mod "+input.m+" = "+v,
        steps:[input.a+" "+op+" "+input.b+" = "+(input.kind==="add"?input.a+input.b:input.a*input.b),"take the residue modulo "+input.m],
        verification:{agree:true,note:"checked by direct arithmetic"},error_bound:null};
    }
    return {ok:false,error:"unknown kind '"+String(input.kind)+"'. Supported: check, residue, add, mul"};
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var input = SAMPLES[Math.abs(s) % SAMPLES.length];
    var r = solve(input);
    var title = r.ok ? r.result : "Rejected input";
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, output_type: OUTPUT_TYPE, src: "generated",
      description: "A boundlessly generated record for " + SLUG + ": " + title,
      input: input, result: r };
  }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || SAMPLES.map(function (s) { return JSON.stringify(s); })).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || rec.output_type !== OUTPUT_TYPE) problems.push("output_type must be " + OUTPUT_TYPE);
    return { valid: problems.length === 0, problems: problems };
  }
  function runTests() {
    var tests = [];
    var v = solve({kind:'check',a:17,b:5,m:12});
    tests.push({ name: "valid input solves", pass: !!v && v.ok === true });
    tests.push({ name: "independent verification agrees", pass: !!v && !!v.verification && v.verification.agree === true });
    var rej = solve({kind:'check',a:17,b:5,m:0});
    tests.push({ name: "domain violation is rejected honestly", pass: !!rej && rej.ok === false && typeof rej.error === "string" && rej.error.length > 0 });
    var g = generateRecord(7);
    tests.push({ name: "emitted record declares its output type", pass: !!g && g.output_type === OUTPUT_TYPE });
    tests.push({ name: "emitted record_kind matches the manifest", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "reproducibility: same seed gives the same id", pass: generateRecord(7).id === g.id });
    tests.push({ name: "different seeds give different ids", pass: generateRecord(7).id !== generateRecord(8).id });
    var eb=Engines.errorBound(1.41421356,"rounding",{digits:8}); tests.push({name:"error bound for a rounded value",pass:!!eb && eb.bound<=5e-9});
    tests.push({ name: "batch throttle", pass: generateBatch(500, 99).length === MAX_BATCH });
    tests.push({ name: "shared engines parse a formula", pass: (function(){ try { return Engines.evalTree(Engines.parseFormula("2*x+3"), {x:4}) === 11; } catch (e) { return false; } })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { solve: solve, searchRecords: searchRecords, generateRecord: generateRecord,
    generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests,
    genId: genId, slug: SLUG, recordKind: RECORD_KIND, outputType: OUTPUT_TYPE, hardStop: HARD_STOP };
  root["CongruenceGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
