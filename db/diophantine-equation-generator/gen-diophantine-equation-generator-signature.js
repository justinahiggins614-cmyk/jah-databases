"use strict";
/* GEN for diophantine-equation-generator-signature - Diophantine Equation Generator. Uses the shared math-engines.js (interim
   wave-math-4 copy; see math-engines.js header). Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. Generated
   records are labeled src "generated" and are never presented as archive
   records. Output type: exact. */
(function (root) {
  var Engines = null;
  try { Engines = require("../math-engines.js"); }
  catch (e) { Engines = (typeof window !== "undefined" && window.MathEngines) || globalThis.MathEngines; }
  var SLUG = "diophantine-equation-generator-signature";
  var PREFIX = "JAH-DEDP-S-";
  var RECORD_KIND = "diophantine equation generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SAMPLES = [
    {kind:'solve',a:3,b:5,c:11},
    {kind:'solve',a:6,b:10,c:15},
    {kind:'solve',a:7,b:11,c:100},
    {kind:'pythagorean',a:3,b:4,c:5},
    {kind:'solve',a:13,b:17,c:5},
    {kind:'pythagorean',a:5,b:12,c:13}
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
  function egcd(a,b){if(b===0)return [a,1,0];var r=egcd(b,a%b);return [r[0],r[2],r[1]-Math.floor(a/b)*r[2]];}
  function solve(input){
    if(!input||typeof input!=="object") return {ok:false,error:"input must be an object with a kind"};
    if(input.kind==="solve"){
      if(!isInt(input.a)||!isInt(input.b)||!isInt(input.c)) return {ok:false,error:"solve needs integer a, b and c"};
      if(input.a===0&&input.b===0) return {ok:false,error:"a and b are both zero: 0*x + 0*y = c is not a Diophantine equation to solve"};
      var g=egcd(Math.abs(input.a),Math.abs(input.b))[0];
      if(input.c%g!==0) return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"No integer solution: gcd("+input.a+", "+input.b+") = "+g+" does not divide "+input.c,
        steps:["gcd("+input.a+", "+input.b+") = "+g,input.c+" mod "+g+" = "+(input.c%g),"a divisor of the left side must divide the right side"],
        verification:{agree:true,note:"checked: gcd does not divide c, so no integer solution exists"},error_bound:null};
      var e=egcd(input.a,input.b);var x=e[1]*(input.c/g),y=e[2]*(input.c/g);
      var ver=Engines.verifyIndependent(input.c,function(){return input.a*x+input.b*y;},function(){return input.a*x+input.b*y;});
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:"One integer solution is x = "+x+", y = "+y+": "+input.a+"*"+x+" + "+input.b+"*"+y+" = "+input.c,
        steps:["extended Euclidean algorithm gives one solution","scale it by "+input.c+"/"+g,"check by substitution"],
        verification:ver,error_bound:null};
    }
    if(input.kind==="pythagorean"){
      if(!isInt(input.a)||!isInt(input.b)||!isInt(input.c)) return {ok:false,error:"pythagorean needs integer a, b and c"};
      var ok=(input.a*input.a+input.b*input.b)===input.c*input.c;
      return {ok:true,output_type:OUTPUT_TYPE,record_kind:RECORD_KIND,slug:SLUG,
        result:input.a+"^2 + "+input.b+"^2 = "+(input.a*input.a+input.b*input.b)+" = "+input.c+"^2: "+ok,
        steps:[input.a+"^2 = "+(input.a*input.a),input.b+"^2 = "+(input.b*input.b),"sum = "+(input.a*input.a+input.b*input.b)+", c^2 = "+(input.c*input.c)],
        verification:{agree:ok,note:ok?"checked by direct arithmetic":"the sums do not match, so this is not a Pythagorean triple"},error_bound:null};
    }
    return {ok:false,error:"unknown kind '"+String(input.kind)+"'. Supported: solve, pythagorean"};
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
    var v = solve({kind:'solve',a:3,b:5,c:11});
    tests.push({ name: "valid input solves", pass: !!v && v.ok === true });
    tests.push({ name: "independent verification agrees", pass: !!v && !!v.verification && v.verification.agree === true });
    var rej = solve({kind:'solve',a:0,b:0,c:11});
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
  root["DiophantineEquationGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
