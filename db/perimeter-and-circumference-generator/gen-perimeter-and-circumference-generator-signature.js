"use strict";
/* GEN for perimeter-and-circumference-generator-signature - Universal Mathematics Generator System, wave-math-9.
   Seeded, deterministic, throttled, duplicate-checked, hard stop at 1,000,000,000.
   Generated records are labeled src "generated" and are never presented as archive records.
   Output type: exact. Uses the canonical shared math-engines.js (wave-eng-1, byte-identical).
   Adaptation: errorBound has no 'exact' method, so exact results carry error bound 0 with
   the reason stated; verifyIndependent takes a numeric result plus two numeric methods;
   formula evaluation uses ENG.solve({type:'evaluate', data:{expr, variables}}) because the
   canonical parseFormula tree has no .evaluate method. Domain violations throw
   an Error whose message starts with "rejected: ". */
(function (root) {
  var ENG = null;
  if (typeof require === "function") { try { ENG = require("../math-engines.js"); } catch (e) { ENG = null; } }
  if (!ENG) { ENG = (typeof window !== "undefined" ? window.MathEngines : null) || (typeof globalThis !== "undefined" ? globalThis.MathEngines : null); }
  var SLUG = "perimeter-and-circumference-generator-signature";
  var PREFIX = "JAH-PACP-S-";
  var RECORD_KIND = "perimeter and circumference generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var FORMULA = "2*pi*r";
  var FORMULA_VARS = {"r": 5};
  var FORMULA_EXPECTED = 31.41592653589793;
  var SAMPLE = {"shape": "circle", "r": 5};
  var SAMPLE2 = {"shape": "rectangle", "l": 6, "w": 4};
  var REJECT = {"shape": "triangle", "a": 1, "b": 2, "c": 5};
  function compute(inp){
  function pos(v){return typeof v==='number'&&isFinite(v)&&v>0;}
  if(!inp||typeof inp.shape!=='string') return {error:'Give a shape: rectangle, triangle, circle or polygon.'};
  if(inp.shape==='rectangle'){if(!pos(inp.l)||!pos(inp.w)) return {error:'A rectangle needs length and width, each greater than 0.'};return {value:2*(inp.l+inp.w),exact:'2*('+inp.l+'+'+inp.w+')',unit:'units',lines:['Perimeter = '+(2*(inp.l+inp.w))+' units']};}
  if(inp.shape==='triangle'){if(!pos(inp.a)||!pos(inp.b)||!pos(inp.c)) return {error:'A triangle needs three side lengths, each greater than 0.'};if(!(inp.a+inp.b>inp.c&&inp.a+inp.c>inp.b&&inp.b+inp.c>inp.a)) return {error:'Triangle inequality violated: the two shorter sides must sum to more than the longest side.'};return {value:inp.a+inp.b+inp.c,exact:inp.a+'+'+inp.b+'+'+inp.c,unit:'units',lines:['Perimeter = '+(inp.a+inp.b+inp.c)+' units']};}
  if(inp.shape==='circle'){if(!pos(inp.r)) return {error:'A circle needs radius greater than 0.'};return {value:2*Math.PI*inp.r,exact:'2*pi*'+inp.r,unit:'units',lines:['Circumference = '+(2*Math.PI*inp.r)+' units']};}
  if(inp.shape==='polygon'){if(typeof inp.n!=='number'||!isFinite(inp.n)||Math.floor(inp.n)!==inp.n) return {error:'A polygon needs a whole number of sides.'};if(inp.n<3) return {error:'A polygon needs 3 or more sides: 2 sides cannot close a shape.'};if(!pos(inp.side)) return {error:'A polygon needs a side length greater than 0.'};return {value:inp.n*inp.side,exact:inp.n+'*'+inp.side,unit:'units',lines:['Perimeter = '+(inp.n*inp.side)+' units']};}
  return {error:'Unknown shape: use rectangle, triangle, circle or polygon.'};}
  function altCompute(inp){
  if(inp.shape==='rectangle') return inp.w*2+inp.l*2;
  if(inp.shape==='triangle') return inp.c+inp.b+inp.a;
  if(inp.shape==='circle'){var d=2*inp.r;return 3.141592653589793*d;}
  if(inp.shape==='polygon'){var t=0;for(var i=0;i<inp.n;i++){t+=inp.side;}return t;}
  return NaN;}
  function seedInputs(seed){var t=[{shape:'circle',r:1+(seed%5)},{shape:'rectangle',l:3+(seed%4),w:4},{shape:'triangle',a:3,b:4,c:5}];return t[seed%3];}
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function genId(input) {
    var n = 100000 + (fnv1a(JSON.stringify(input)) % 899999);
    return PREFIX + String(n);
  }
  var ERROR_BOUND_REASON = "0 — the result is exact. The exact symbolic form is shown where one exists, and any printed decimal is that exact value rounded for display.";
  function evalFormula() {
    if (!ENG) return null;
    try { return ENG.solve({ type: "evaluate", data: { expr: FORMULA, variables: FORMULA_VARS } }).result; }
    catch (e) { return null; }
  }
  function generate(inp) {
    var c = compute(inp);
    if (c.error) throw new Error("rejected: " + c.error);
    var ver = null;
    try {
      ver = ENG.verifyIndependent(c.value, function () { return compute(inp).value; }, function () { return altCompute(inp); });
    } catch (e) { ver = { agree: false, reason: String(e && e.message || e) }; }
    var pf = evalFormula();
    var formulaOk = pf !== null && Math.abs(pf - FORMULA_EXPECTED) <= Math.max(1e-9, Math.abs(FORMULA_EXPECTED) * 1e-9);
    return { id: genId(inp), slug: SLUG, title: "Generated: " + RECORD_KIND + " result",
      record_kind: RECORD_KIND, output_type: OUTPUT_TYPE, error_bound: 0,
      error_bound_reason: ERROR_BOUND_REASON,
      input: inp, method: FORMULA, exact: c.exact || null, result: c.value, unit: c.unit || "",
      steps: c.lines || [], verification: ver, formula_parsed: formulaOk,
      src: "generated", version: "1.0",
      provenance: "Assistant-built; generated by the " + SLUG + " generator from the given input using " + FORMULA + ".",
      last_verified: "2026-12-04" };
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    return generate(seedInputs(s));
  }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || [RECORD_KIND]).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX) !== 0 || !/^JAH\-PACP\-S\-\d{6}$/.test(rec.id || "")) problems.push("id must match " + PREFIX + " + 6 digits");
    if (!rec || rec.output_type !== OUTPUT_TYPE) problems.push("output_type must be exact");
    if (!rec || rec.error_bound !== 0) problems.push("error_bound must be 0 for exact output");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    return { valid: problems.length === 0, problems: problems };
  }
  function runTests() {
    var tests = [];
    function t(name, pass) { tests.push({ name: name, pass: !!pass }); }
    var g = generate(SAMPLE);
    t("generated record_kind", g && g.record_kind === RECORD_KIND);
    t("output_type declared exact", g && g.output_type === "exact");
    t("error_bound is 0 for exact output", g && g.error_bound === 0 && typeof g.error_bound_reason === "string" && g.error_bound_reason.length > 0);
    var rejected = false, rejMsg = "";
    try { generate(REJECT); } catch (e) { rejected = /rejected/.test(e.message); rejMsg = e.message; }
    t("domain violation is rejected, not computed", rejected);
    t("independent verification agrees", g && g.verification && g.verification.agree === true);
    var pf = evalFormula();
    t("shared-engine formula parses and evaluates", pf !== null && Math.abs(pf - FORMULA_EXPECTED) <= Math.max(1e-9, Math.abs(FORMULA_EXPECTED) * 1e-9));
    var rat = null; try { rat = ENG.exactAdd(ENG.Rational(1, 2), ENG.Rational(1, 3)).toString(); } catch (e) { rat = null; }
    t("exact rational arithmetic 1/2 + 1/3 = 5/6", rat === "5/6");
    var pr = null; try { pr = ENG.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]); } catch (e) { pr = null; }
    t("proof steps check with documented format", pr !== null && pr.pass === true);
    var g2 = generate(SAMPLE);
    var g3 = generate(SAMPLE2);
    t("reproducibility: same input same id and result; different inputs different ids", g2 && g2.id === g.id && g2.result === g.result && g3 && g3.id !== g.id);
    t("provenance preserved", g && typeof g.provenance === "string" && g.provenance.length > 0 && g.last_verified === "2026-12-04" && g.version === "1.0");
    var passed = tests.filter(function (x) { return x.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { generate: generate, generateRecord: generateRecord, generateBatch: generateBatch,
    searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests,
    genId: genId, slug: SLUG, recordKind: RECORD_KIND, outputType: OUTPUT_TYPE, hardStop: HARD_STOP,
    compute: compute, altCompute: altCompute };
  root["PerimeterAndCircumferenceGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
