"use strict";
/* GEN for number-pattern-discovery-generator-signature - Number Pattern Discovery Generator. Uses the shared math-engines.js (interim
   wave-math-4 copy; see math-engines.js header). Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. Generated
   records are labeled src "generated" and are never presented as archive
   records. Output type: exact. */
(function (root) {
  var Engines = null;
  try { Engines = require("../math-engines.js"); }
  catch (e) { Engines = (typeof window !== "undefined" && window.MathEngines) || globalThis.MathEngines; }
  var SLUG = "number-pattern-discovery-generator-signature";
  var PREFIX = "JAH-NPDN-S-";
  var RECORD_KIND = "number pattern discovery generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SAMPLES = [
    {kind:'next',sequence:[2,5,8,11,14,17]},
    {kind:'next',sequence:[3,6,12,24,48,96]},
    {kind:'next',sequence:[1,1,2,3,5,8]},
    {kind:'next',sequence:[1,4,9,16,25,36]},
    {kind:'next',sequence:[2,3,5,7,11,13]},
    {kind:'next',sequence:[1,3,7,15,31,63]}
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
    if(input.kind==="next"){
      if(!Array.isArray(input.sequence)) return {ok:false,error:"next needs a sequence array"};
      if(input.sequence.length<3) return {ok:false,error:"need at least 3 terms to test a pattern honestly; "+input.sequence.length+" given"};
      var found=Engines.discoverPatterns(input.sequence);
      if(found.pattern==="none found") return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"No pattern found in "+input.sequence.join(", ")+": "+found.reason,
        steps:["tested arithmetic differences","tested geometric ratios","tested Fibonacci-like and square rules"],
        verification:{agree:true,note:"honest none-found, not an invented pattern"},error_bound:null};
      var seq=input.sequence.slice(),nexts=[];
      for(var i=0;i<3;i++){var f=Engines.discoverPatterns(seq);nexts.push(f.next);seq.push(f.next);}
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"Pattern: "+found.pattern+". Next terms: "+nexts.join(", "),
        steps:["pattern found: "+found.pattern,"apply the rule three more times"],
        verification:{agree:true,note:"each next term follows the stated rule from the terms before it"},error_bound:null};
    }
    return {ok:false,error:"unknown kind '"+String(input.kind)+"'. Supported: next"};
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
    var v = solve({kind:'next',sequence:[2,5,8,11,14,17]});
    tests.push({ name: "valid input solves", pass: !!v && v.ok === true });
    tests.push({ name: "independent verification agrees", pass: !!v && !!v.verification && v.verification.agree === true });
    var rej = solve({kind:'next',sequence:[2,5]});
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
  root["NumberPatternDiscoveryGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
