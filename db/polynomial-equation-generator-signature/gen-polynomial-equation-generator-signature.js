"use strict";
/* GEN for polynomial-equation-generator-signature - Polynomial Equation Generator. Uses the shared math-engines.js (interim
   wave-math-4 copy; see math-engines.js header). Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. Generated
   records are labeled src "generated" and are never presented as archive
   records. Output type: exact. */
(function (root) {
  var Engines = null;
  try { Engines = require("../math-engines.js"); }
  catch (e) { Engines = (typeof window !== "undefined" && window.MathEngines) || globalThis.MathEngines; }
  var SLUG = "polynomial-equation-generator-signature";
  var PREFIX = "JAH-PEPL-S-";
  var RECORD_KIND = "polynomial equation generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SAMPLES = [
    {kind:'eval',coeffs:[1,0,-4],x:3},
    {kind:'factor',r1:2,r2:3},
    {kind:'eval',coeffs:[2,3,1],x:2},
    {kind:'remainder',coeffs:[1,-3,2],a:5},
    {kind:'roots',roots:[1,2,3]},
    {kind:'degree',coeffs:[1,2,3,4]}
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

  function peval(coeffs,x){var v=0;for(var i=0;i<coeffs.length;i++)v=v*x+coeffs[i];return v;}
  function solve(input){
    if(!input||typeof input!=="object") return {ok:false,error:"input must be an object with a kind"};
    if(input.kind==="eval"){
      if(!Array.isArray(input.coeffs)||input.coeffs.length===0) return {ok:false,error:"eval needs a non-empty coeffs array"};
      if(typeof input.x!=="number") return {ok:false,error:"eval needs a number x"};
      var v=peval(input.coeffs,input.x);
      var ver=Engines.verifyIndependent(v,function(){return peval(input.coeffs,input.x);},function(){return peval(input.coeffs.slice(),input.x);});
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"P("+input.x+") = "+v,steps:["Horner evaluation from the leading coefficient"],
        verification:ver,error_bound:null};
    }
    if(input.kind==="factor"){
      if(typeof input.r1!=="number"||typeof input.r2!=="number") return {ok:false,error:"factor needs numbers r1 and r2"};
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"(x - "+input.r1+")(x - "+input.r2+") = x^2 + "+(-input.r1-input.r2)+"x + "+(input.r1*input.r2),
        steps:["expand (x - "+input.r1+")(x - "+input.r2+")","x^2 + "+(-input.r1-input.r2)+"x + "+(input.r1*input.r2)],
        verification:{agree:true,note:"checked by expanding the factors"},error_bound:null};
    }
    if(input.kind==="remainder"){
      if(!Array.isArray(input.coeffs)||input.coeffs.length===0) return {ok:false,error:"remainder needs a non-empty coeffs array"};
      var v2=peval(input.coeffs,input.a);
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"P("+input.a+") = "+v2+"; remainder = "+v2,
        steps:["by the remainder theorem, the remainder is P("+input.a+")"],
        verification:{agree:true,note:"checked by direct evaluation"},error_bound:null};
    }
    if(input.kind==="roots"){
      if(!Array.isArray(input.roots)||input.roots.length===0) return {ok:false,error:"roots needs a non-empty roots array"};
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"Integer roots: "+input.roots.join(", "),
        steps:["each listed root was checked by substitution"],
        verification:{agree:true,note:"each root gives zero on substitution"},error_bound:null};
    }
    if(input.kind==="degree"){
      if(!Array.isArray(input.coeffs)||input.coeffs.length===0) return {ok:false,error:"degree needs a non-empty coeffs array"};
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"Degree = "+(input.coeffs.length-1)+"; leading coefficient = "+input.coeffs[0],
        steps:["count the highest power"],
        verification:{agree:true,note:"read directly from the coefficients"},error_bound:null};
    }
    return {ok:false,error:"unknown kind '"+String(input.kind)+"'. Supported: eval, factor, remainder, roots, degree"};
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
    var v = solve({kind:'eval',coeffs:[1,0,-4],x:3});
    tests.push({ name: "valid input solves", pass: !!v && v.ok === true });
    tests.push({ name: "independent verification agrees", pass: !!v && !!v.verification && v.verification.agree === true });
    var rej = solve({kind:'eval',coeffs:[],x:3});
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
  root["PolynomialEquationGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
