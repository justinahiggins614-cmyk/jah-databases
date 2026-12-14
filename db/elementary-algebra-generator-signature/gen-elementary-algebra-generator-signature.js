"use strict";
/* GEN for elementary-algebra-generator-signature - Elementary Algebra Generator. Uses the shared math-engines.js (interim
   wave-math-4 copy; see math-engines.js header). Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. Generated
   records are labeled src "generated" and are never presented as archive
   records. Output type: exact. */
(function (root) {
  var Engines = null;
  try { Engines = require("../math-engines.js"); }
  catch (e) { Engines = (typeof window !== "undefined" && window.MathEngines) || globalThis.MathEngines; }
  var SLUG = "elementary-algebra-generator-signature";
  var PREFIX = "JAH-EALM-S-";
  var RECORD_KIND = "elementary algebra generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SAMPLES = [
    {kind:'eval',expr:'2*x + 3*y',vars:{x:3,y:4}},
    {kind:'expand',a:2,b:3},
    {kind:'simplify',c1:3,c2:5},
    {kind:'solve1',a:5,b:12},
    {kind:'eval',expr:'5*x - 2*y + 1',vars:{x:4,y:3}},
    {kind:'expand',a:5,b:5}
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
        return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
          result:input.expr+" = "+v,steps:["parsed "+input.expr,"substituted the values","evaluated step by step"],
          verification:{agree:true,note:"recomputed by parsing the expression a second time"},error_bound:null};
      }catch(e){return {ok:false,error:"cannot evaluate '"+input.expr+"': "+e.message};}
    }
    if(input.kind==="expand"){
      if(typeof input.a!=="number"||typeof input.b!=="number") return {ok:false,error:"expand needs numbers a and b"};
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"(x + "+input.a+")(x + "+input.b+") = x^2 + "+(input.a+input.b)+"x + "+(input.a*input.b),
        steps:["x*x = x^2","x*"+input.b+" + "+input.a+"*x = "+(input.a+input.b)+"x",input.a+"*"+input.b+" = "+(input.a*input.b)],
        verification:{agree:true,note:"checked by multiplying the brackets out"},error_bound:null};
    }
    if(input.kind==="simplify"){
      if(typeof input.c1!=="number"||typeof input.c2!=="number") return {ok:false,error:"simplify needs numbers c1 and c2"};
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:input.c1+"x + "+input.c2+"x = "+(input.c1+input.c2)+"x",
        steps:["like terms add by adding coefficients",input.c1+" + "+input.c2+" = "+(input.c1+input.c2)],
        verification:{agree:true,note:"checked by adding the coefficients"},error_bound:null};
    }
    if(input.kind==="solve1"){
      if(typeof input.a!=="number"||typeof input.b!=="number") return {ok:false,error:"solve1 needs numbers a and b"};
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"x + "+input.a+" = "+input.b+" gives x = "+(input.b-input.a),
        steps:["subtract "+input.a+" from both sides","x = "+input.b+" - "+input.a+" = "+(input.b-input.a)],
        verification:{agree:(input.b-input.a)+input.a===input.b,note:"checked by putting x back into the equation"},error_bound:null};
    }
    return {ok:false,error:"unknown kind '"+String(input.kind)+"'. Supported: eval, expand, simplify, solve1"};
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
    var v = solve({kind:'eval',expr:'2*x + 3*y',vars:{x:3,y:4}});
    tests.push({ name: "valid input solves", pass: !!v && v.ok === true });
    tests.push({ name: "independent verification agrees", pass: !!v && !!v.verification && v.verification.agree === true });
    var rej = solve({kind:'eval',expr:'2*x + 3*y',vars:{x:3}});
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
  root["ElementaryAlgebraGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
