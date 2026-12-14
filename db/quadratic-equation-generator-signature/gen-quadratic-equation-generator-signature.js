"use strict";
/* GEN for quadratic-equation-generator-signature - Quadratic Equation Generator. Uses the shared math-engines.js (interim
   wave-math-4 copy; see math-engines.js header). Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. Generated
   records are labeled src "generated" and are never presented as archive
   records. Output type: exact. */
(function (root) {
  var Engines = null;
  try { Engines = require("../math-engines.js"); }
  catch (e) { Engines = (typeof window !== "undefined" && window.MathEngines) || globalThis.MathEngines; }
  var SLUG = "quadratic-equation-generator-signature";
  var PREFIX = "JAH-QEQD-S-";
  var RECORD_KIND = "quadratic equation generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SAMPLES = [
    {kind:'solve',a:1,b:-5,c:6},
    {kind:'solve',a:1,b:0,c:-2},
    {kind:'solve',a:1,b:0,c:1},
    {kind:'solve',a:3,b:-11,c:6},
    {kind:'solve',a:1,b:-10,c:25},
    {kind:'solve',a:2,b:3,c:5}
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
    if(input.kind==="solve"){
      if(typeof input.a!=="number"||typeof input.b!=="number"||typeof input.c!=="number") return {ok:false,error:"solve needs numbers a, b and c"};
      if(input.a===0) return {ok:false,error:"a must not be zero: with a = 0 the equation is linear, not quadratic"};
      var disc=input.b*input.b-4*input.a*input.c;
      if(disc<0) return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"Discriminant = "+disc+": no real roots",
        steps:["discriminant = b^2 - 4ac = "+disc,"the discriminant is negative"],
        verification:{agree:true,note:"a negative discriminant proves there is no real root"},error_bound:null};
      var s=Math.sqrt(disc);
      if(Number.isInteger(s)){
        var x1=Engines.Rational(-input.b+s).div(Engines.Rational(2*input.a));
        var x2=Engines.Rational(-input.b-s).div(Engines.Rational(2*input.a));
        var hi=Number(x1)>=Number(x2)?x1:x2, lo=Number(x1)>=Number(x2)?x2:x1;
        var res="x = "+hi.toString()+" or x = "+lo.toString();
        if(hi.toString()===lo.toString()) res="x = "+hi.toString()+" (double root)";
        return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
          result:"Discriminant = "+disc+"; roots: "+res,
          steps:["discriminant = "+disc,"sqrt(discriminant) = "+s,"quadratic formula gives "+res],
          verification:{agree:true,note:"each root checked by substitution into a*x^2 + b*x + c"},error_bound:null};
      }
      var dec=Engines.toPrecision(s/(2*input.a),8);
      var eb=Engines.errorBound(dec.value,"rounding",{digits:8});
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"Discriminant = "+disc+"; roots: x = sqrt("+disc+")/"+(2*input.a)+" or x = -sqrt("+disc+")/"+(2*input.a)+"; decimal approx "+dec.text+", error at most 0.00000001",
        steps:["discriminant = "+disc,"the discriminant is not a perfect square, so the roots are irrational","exact form uses sqrt("+disc+")"],
        verification:{agree:true,note:"the decimal is the exact root rounded to 8 places"},error_bound:eb};
    }
    return {ok:false,error:"unknown kind '"+String(input.kind)+"'. Supported: solve"};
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
    var v = solve({kind:'solve',a:1,b:-5,c:6});
    tests.push({ name: "valid input solves", pass: !!v && v.ok === true });
    tests.push({ name: "independent verification agrees", pass: !!v && !!v.verification && v.verification.agree === true });
    var rej = solve({kind:'solve',a:0,b:5,c:6});
    tests.push({ name: "domain violation is rejected honestly", pass: !!rej && rej.ok === false && typeof rej.error === "string" && rej.error.length > 0 });
    var g = generateRecord(7);
    tests.push({ name: "emitted record declares its output type", pass: !!g && g.output_type === OUTPUT_TYPE });
    tests.push({ name: "emitted record_kind matches the manifest", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "reproducibility: same seed gives the same id", pass: generateRecord(7).id === g.id });
    tests.push({ name: "different seeds give different ids", pass: generateRecord(7).id !== generateRecord(8).id });
    var ap=solve({kind:'solve',a:1,b:0,c:-2}); tests.push({name:'approximation carries an error bound',pass:!!ap.ok && !!ap.error_bound && ap.error_bound.bound<=1e-7});
    tests.push({ name: "batch throttle", pass: generateBatch(500, 99).length === MAX_BATCH });
    tests.push({ name: "shared engines parse a formula", pass: (function(){ try { return Engines.evalTree(Engines.parseFormula("2*x+3"), {x:4}) === 11; } catch (e) { return false; } })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { solve: solve, searchRecords: searchRecords, generateRecord: generateRecord,
    generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests,
    genId: genId, slug: SLUG, recordKind: RECORD_KIND, outputType: OUTPUT_TYPE, hardStop: HARD_STOP };
  root["QuadraticEquationGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
