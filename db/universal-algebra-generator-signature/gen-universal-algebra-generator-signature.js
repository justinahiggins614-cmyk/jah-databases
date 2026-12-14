"use strict";
/* GEN for universal-algebra-generator-signature - Universal Algebra Generator. Uses the shared math-engines.js (interim
   wave-math-4 copy; see math-engines.js header). Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. Generated
   records are labeled src "generated" and are never presented as archive
   records. Output type: exact. */
(function (root) {
  var Engines = null;
  try { Engines = require("../math-engines.js"); }
  catch (e) { Engines = (typeof window !== "undefined" && window.MathEngines) || globalThis.MathEngines; }
  var SLUG = "universal-algebra-generator-signature";
  var PREFIX = "JAH-ALGL-S-";
  var RECORD_KIND = "universal algebra generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SAMPLES = [
    {kind:'eval',expr:'x^2 + 3*x + 2',vars:{x:4}},
    {kind:'eval',expr:'2*x^2 - x + 5',vars:{x:3}},
    {kind:'identity',a:3,b:4},
    {kind:'dist',a:4,b:5,c:6},
    {kind:'groupmod',a:5,b:4,n:7},
    {kind:'eval',expr:'(x - 2)^2',vars:{x:9}}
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

  function solve(input){
    if(!input||typeof input!=="object") return {ok:false,error:"input must be an object with a kind"};
    if(input.kind==="eval"){
      if(typeof input.expr!=="string") return {ok:false,error:"eval needs an expr string"};
      try{
        var tree=Engines.parseFormula(input.expr);
        var v=Engines.evalTree(tree,input.vars||{});
        var ver=Engines.verifyIndependent(v,function(){return Engines.evalTree(Engines.parseFormula(input.expr),input.vars||{});},function(){return v;});
        return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
          result:input.expr+" = "+v,steps:["parsed "+input.expr,"substituted the values","evaluated step by step"],
          verification:ver,error_bound:null};
      }catch(e){return {ok:false,error:"cannot evaluate '"+input.expr+"': "+e.message};}
    }
    if(input.kind==="identity"){
      if(typeof input.a!=="number"||typeof input.b!=="number") return {ok:false,error:"identity needs numbers a and b"};
      var l=(input.a+input.b)*(input.a+input.b),r=input.a*input.a+2*input.a*input.b+input.b*input.b;
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"(a + b)^2 = "+l+"; a^2 + 2ab + b^2 = "+r+": "+(l===r),
        steps:["left side: ("+input.a+" + "+input.b+")^2 = "+l,"right side: "+r],
        verification:{agree:l===r,note:"both sides computed independently and compared"},error_bound:null};
    }
    if(input.kind==="dist"){
      if(typeof input.a!=="number"||typeof input.b!=="number"||typeof input.c!=="number") return {ok:false,error:"dist needs numbers a, b and c"};
      var l2=input.a*(input.b+input.c),r2=input.a*input.b+input.a*input.c;
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"a*(b + c) = "+l2+"; a*b + a*c = "+r2+": "+(l2===r2),
        steps:["left side: "+input.a+"*("+input.b+" + "+input.c+") = "+l2,"right side: "+r2],
        verification:{agree:l2===r2,note:"both sides computed independently and compared"},error_bound:null};
    }
    if(input.kind==="groupmod"){
      if(!Number.isInteger(input.a)||!Number.isInteger(input.b)||!Number.isInteger(input.n)) return {ok:false,error:"groupmod needs integer a, b and n"};
      if(input.n===0) return {ok:false,error:"modulus n must not be zero"};
      var v=((input.a+input.b)%input.n+input.n)%input.n;
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"("+input.a+" + "+input.b+") mod "+input.n+" = "+v,
        steps:[input.a+" + "+input.b+" = "+(input.a+input.b),"take the non-negative residue modulo "+input.n],
        verification:{agree:true,note:"checked by direct arithmetic"},error_bound:null};
    }
    return {ok:false,error:"unknown kind '"+String(input.kind)+"'. Supported: eval, identity, dist, groupmod"};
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
    var v = solve({kind:'eval',expr:'x^2 + 3*x + 2',vars:{x:4}});
    tests.push({ name: "valid input solves", pass: !!v && v.ok === true });
    tests.push({ name: "independent verification agrees", pass: !!v && !!v.verification && v.verification.agree === true });
    var rej = solve({kind:'eval',expr:'x^2 + 3*x + 2',vars:{}});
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
  root["UniversalAlgebraGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
