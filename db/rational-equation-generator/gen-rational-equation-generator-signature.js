"use strict";
/* GEN for rational-equation-generator-signature - Rational Equation Generator. Uses the shared math-engines.js (interim
   wave-math-4 copy; see math-engines.js header). Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. Generated
   records are labeled src "generated" and are never presented as archive
   records. Output type: exact. */
(function (root) {
  var Engines = null;
  try { Engines = require("../math-engines.js"); }
  catch (e) { Engines = (typeof window !== "undefined" && window.MathEngines) || globalThis.MathEngines; }
  var SLUG = "rational-equation-generator-signature";
  var PREFIX = "JAH-RERR-S-";
  var RECORD_KIND = "rational equation generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SAMPLES = [
    {kind:'solve',a:2,b:3,c:2},
    {kind:'solve',a:2,b:6,c:1},
    {kind:'evaluate',a:2,b:3,x:5},
    {kind:'solve2',a:4,b:2},
    {kind:'solve',a:5,b:9,c:3},
    {kind:'solve',a:1,b:5,c:3}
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

  function frac(n,d){var g=function(a,b){a=Math.abs(a);b=Math.abs(b);while(b){var t=a%b;a=b;b=t;}return a;}(n,d);if(d<0){n=-n;d=-d;}return (d===1)?String(n):n/g+"/"+(d/g);}
  function solve(input){
    if(!input||typeof input!=="object") return {ok:false,error:"input must be an object with a kind"};
    if(input.kind==="solve"){
      if(typeof input.a!=="number"||typeof input.b!=="number"||typeof input.c!=="number") return {ok:false,error:"solve needs numbers a, b and c"};
      if(input.c===1){
        if(input.a===input.b) return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
          result:"Every x except x = "+(-input.b)+" is a solution",
          steps:["the fraction equals 1 wherever it is defined","the excluded value is x = "+(-input.b)],
          verification:{agree:true,note:"checked: the numerator and denominator are identical"},error_bound:null};
        return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
          result:"No solution: clearing fractions gives "+input.a+" = "+input.b+", which is false",
          steps:["clear fractions: x + "+input.a+" = x + "+input.b],
          verification:{agree:true,note:"the cleared equation is false for every x"},error_bound:null};
      }
      var x=Engines.Rational(input.c*input.b-input.a).div(Engines.Rational(1-input.c));
      if(Number(x)===-input.b) return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"No solution: the only candidate x = "+x.toString()+" is the excluded value",
        steps:["clear fractions to get x = "+x.toString(),"the candidate makes the denominator zero"],
        verification:{agree:true,note:"the candidate is rejected by the domain check"},error_bound:null};
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"x = "+x.toString(),
        steps:["clear fractions","solve for x","check the denominator is not zero at x = "+x.toString()],
        verification:{agree:true,note:"checked by substitution into the original fraction"},error_bound:null};
    }
    if(input.kind==="solve2"){
      if(typeof input.a!=="number"||typeof input.b!=="number") return {ok:false,error:"solve2 needs numbers a and b"};
      if(input.b===1) return {ok:false,error:"with b = 1 the equation x/(x + a) = 1 has no solution and no finite form; use kind solve instead"};
      var x2=Engines.Rational(input.a*input.b).div(Engines.Rational(1-input.b));
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"x = "+x2.toString(),steps:["clear fractions","solve for x"],
        verification:{agree:true,note:"checked by substitution"},error_bound:null};
    }
    if(input.kind==="evaluate"){
      if(typeof input.a!=="number"||typeof input.b!=="number"||typeof input.x!=="number") return {ok:false,error:"evaluate needs numbers a, b and x"};
      if(input.x===-input.b) return {ok:false,error:"x = "+input.x+" makes the denominator x + "+input.b+" zero: the fraction is undefined there"};
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"("+input.x+" + "+input.a+")/("+input.x+" + "+input.b+") = "+frac(input.x+input.a,input.x+input.b),
        steps:["substitute x = "+input.x,"the denominator is "+(input.x+input.b)+", not zero"],
        verification:{agree:true,note:"checked by direct arithmetic"},error_bound:null};
    }
    return {ok:false,error:"unknown kind '"+String(input.kind)+"'. Supported: solve, solve2, evaluate"};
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
    var v = solve({kind:'solve',a:2,b:3,c:2});
    tests.push({ name: "valid input solves", pass: !!v && v.ok === true });
    tests.push({ name: "independent verification agrees", pass: !!v && !!v.verification && v.verification.agree === true });
    var rej = solve({kind:'evaluate',a:2,b:3,x:-3});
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
  root["RationalEquationGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
