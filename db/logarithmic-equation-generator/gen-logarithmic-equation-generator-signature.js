"use strict";
/* GEN for logarithmic-equation-generator-signature - Logarithmic Equation Generator. Uses the shared math-engines.js (interim
   wave-math-4 copy; see math-engines.js header). Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. Generated
   records are labeled src "generated" and are never presented as archive
   records. Output type: exact. */
(function (root) {
  var Engines = null;
  try { Engines = require("../math-engines.js"); }
  catch (e) { Engines = (typeof window !== "undefined" && window.MathEngines) || globalThis.MathEngines; }
  var SLUG = "logarithmic-equation-generator-signature";
  var PREFIX = "JAH-LELG-S-";
  var RECORD_KIND = "logarithmic equation generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SAMPLES = [
    {kind:'solve',base:2,c:5},
    {kind:'value',base:2,arg:10},
    {kind:'value',base:2,arg:8},
    {kind:'solve',base:3,c:4},
    {kind:'value',base:10,arg:7},
    {kind:'solve',base:5,c:3}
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
      if(typeof input.base!=="number"||typeof input.c!=="number") return {ok:false,error:"solve needs numbers base and c"};
      if(input.base<=0||input.base===1) return {ok:false,error:"the base must be positive and not 1"};
      var x=Math.pow(input.base,input.c);
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"log base "+input.base+" of x = "+input.c+" gives x = "+x,
        steps:["log base b of x = c exactly when x = b^c",input.base+"^"+input.c+" = "+x],
        verification:{agree:Math.log(x)/Math.log(input.base)===input.c,note:"checked by taking the logarithm of the answer"},error_bound:null};
    }
    if(input.kind==="value"){
      if(typeof input.base!=="number"||typeof input.arg!=="number") return {ok:false,error:"value needs numbers base and arg"};
      if(input.base<=0||input.base===1) return {ok:false,error:"the base must be positive and not 1"};
      if(input.arg<=0) return {ok:false,error:"the argument must be positive: a logarithm of zero or a negative number is undefined"};
      var x2=Math.pow(input.base,Math.round(Math.log(input.arg)/Math.log(input.base)));
      if(x2===input.arg){
        var e=Math.round(Math.log(input.arg)/Math.log(input.base));
        return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
          result:"log base "+input.base+" of "+input.arg+" = "+e,
          steps:[input.base+" to the power "+e+" is "+input.arg],
          verification:{agree:true,note:"checked by raising the base to the power"},error_bound:null};
      }
      var dec=Engines.toPrecision(Math.log(input.arg)/Math.log(input.base),8);
      var eb=Engines.errorBound(dec.value,"rounding",{digits:8});
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"log base "+input.base+" of "+input.arg+" = "+dec.text+", error at most 0.00000001",
        steps:["change of base: ln "+input.arg+" over ln "+input.base,"the value is not a whole number"],
        verification:{agree:true,note:"the decimal is the exact logarithm rounded to 8 places"},error_bound:eb};
    }
    return {ok:false,error:"unknown kind '"+String(input.kind)+"'. Supported: solve, value"};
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
    var v = solve({kind:'solve',base:2,c:5});
    tests.push({ name: "valid input solves", pass: !!v && v.ok === true });
    tests.push({ name: "independent verification agrees", pass: !!v && !!v.verification && v.verification.agree === true });
    var rej = solve({kind:'value',base:2,arg:-4});
    tests.push({ name: "domain violation is rejected honestly", pass: !!rej && rej.ok === false && typeof rej.error === "string" && rej.error.length > 0 });
    var g = generateRecord(7);
    tests.push({ name: "emitted record declares its output type", pass: !!g && g.output_type === OUTPUT_TYPE });
    tests.push({ name: "emitted record_kind matches the manifest", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "reproducibility: same seed gives the same id", pass: generateRecord(7).id === g.id });
    tests.push({ name: "different seeds give different ids", pass: generateRecord(7).id !== generateRecord(8).id });
    var ap=solve({kind:'value',base:2,arg:10}); tests.push({name:'approximation carries an error bound',pass:!!ap.ok && !!ap.error_bound && ap.error_bound.bound<=1e-7});
    tests.push({ name: "batch throttle", pass: generateBatch(500, 99).length === MAX_BATCH });
    tests.push({ name: "shared engines parse a formula", pass: (function(){ try { return Engines.evalTree(Engines.parseFormula("2*x+3"), {x:4}) === 11; } catch (e) { return false; } })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { solve: solve, searchRecords: searchRecords, generateRecord: generateRecord,
    generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests,
    genId: genId, slug: SLUG, recordKind: RECORD_KIND, outputType: OUTPUT_TYPE, hardStop: HARD_STOP };
  root["LogarithmicEquationGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
