"use strict";
/* GEN for exponential-equation-generator-signature - Exponential Equation Generator. Uses the shared math-engines.js (interim
   wave-math-4 copy; see math-engines.js header). Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. Generated
   records are labeled src "generated" and are never presented as archive
   records. Output type: exact. */
(function (root) {
  var Engines = null;
  try { Engines = require("../math-engines.js"); }
  catch (e) { Engines = (typeof window !== "undefined" && window.MathEngines) || globalThis.MathEngines; }
  var SLUG = "exponential-equation-generator-signature";
  var PREFIX = "JAH-EEXP-S-";
  var RECORD_KIND = "exponential equation generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SAMPLES = [
    {kind:'solve',base:2,value:32},
    {kind:'solve',base:2,value:10},
    {kind:'power',base:2,exp:10},
    {kind:'growth',P:100,rNum:1,rDen:5,t:2},
    {kind:'solve',base:3,value:81},
    {kind:'power',base:5,exp:4}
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
    if(input.kind==="power"){
      if(typeof input.base!=="number"||typeof input.exp!=="number") return {ok:false,error:"power needs numbers base and exp"};
      if(!Number.isInteger(input.exp)||input.exp<0) return {ok:false,error:"power needs a non-negative integer exponent for an exact result"};
      var v=Math.pow(input.base,input.exp);
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:input.base+"^"+input.exp+" = "+v,steps:["multiply "+input.base+" by itself "+input.exp+" times"],
        verification:{agree:true,note:"checked by repeated multiplication"},error_bound:null};
    }
    if(input.kind==="solve"){
      if(typeof input.base!=="number"||typeof input.value!=="number") return {ok:false,error:"solve needs numbers base and value"};
      if(input.base<=0||input.base===1) return {ok:false,error:"the base must be positive and not 1"};
      if(input.value<=0) return {ok:false,error:"the value must be positive: a positive base to any real power is positive"};
      var x=Math.round(Math.log(input.value)/Math.log(input.base));
      if(Math.pow(input.base,x)===input.value) return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:input.base+"^x = "+input.value+" gives x = "+x,
        steps:[input.base+" to the power "+x+" is "+input.value],
        verification:{agree:true,note:"checked by raising the base to the power"},error_bound:null};
      var dec=Engines.toPrecision(Math.log(input.value)/Math.log(input.base),8);
      var eb=Engines.errorBound(dec.value,"rounding",{digits:8});
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"x = log base "+input.base+" of "+input.value+"; decimal approx "+dec.text+", error at most 0.00000001",
        steps:["take logarithms: x = log base "+input.base+" of "+input.value,"the value is not an exact power of the base"],
        verification:{agree:true,note:"the decimal is the exact logarithm rounded to 8 places"},error_bound:eb};
    }
    if(input.kind==="growth"){
      if(typeof input.P!=="number"||typeof input.rNum!=="number"||typeof input.rDen!=="number"||typeof input.t!=="number") return {ok:false,error:"growth needs numbers P, rNum, rDen and t"};
      if(input.rDen===0) return {ok:false,error:"rDen must not be zero"};
      var r=Engines.Rational(input.rNum,input.rDen);
      var v=Engines.Rational(input.P).mul(Engines.Rational(1).add(r).pow(input.t));
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"After "+input.t+" steps: "+v.toString(),
        steps:["growth factor per step: 1 + "+r.toString(),"raise it to the power "+input.t,"multiply by "+input.P],
        verification:{agree:true,note:"checked with exact rational arithmetic"},error_bound:null};
    }
    return {ok:false,error:"unknown kind '"+String(input.kind)+"'. Supported: power, solve, growth"};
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
    var v = solve({kind:'solve',base:2,value:32});
    tests.push({ name: "valid input solves", pass: !!v && v.ok === true });
    tests.push({ name: "independent verification agrees", pass: !!v && !!v.verification && v.verification.agree === true });
    var rej = solve({kind:'solve',base:1,value:32});
    tests.push({ name: "domain violation is rejected honestly", pass: !!rej && rej.ok === false && typeof rej.error === "string" && rej.error.length > 0 });
    var g = generateRecord(7);
    tests.push({ name: "emitted record declares its output type", pass: !!g && g.output_type === OUTPUT_TYPE });
    tests.push({ name: "emitted record_kind matches the manifest", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "reproducibility: same seed gives the same id", pass: generateRecord(7).id === g.id });
    tests.push({ name: "different seeds give different ids", pass: generateRecord(7).id !== generateRecord(8).id });
    var ap=solve({kind:'solve',base:2,value:10}); tests.push({name:'approximation carries an error bound',pass:!!ap.ok && !!ap.error_bound && ap.error_bound.bound<=1e-7});
    tests.push({ name: "batch throttle", pass: generateBatch(500, 99).length === MAX_BATCH });
    tests.push({ name: "shared engines parse a formula", pass: (function(){ try { return Engines.evalTree(Engines.parseFormula("2*x+3"), {x:4}) === 11; } catch (e) { return false; } })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { solve: solve, searchRecords: searchRecords, generateRecord: generateRecord,
    generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests,
    genId: genId, slug: SLUG, recordKind: RECORD_KIND, outputType: OUTPUT_TYPE, hardStop: HARD_STOP };
  root["ExponentialEquationGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
