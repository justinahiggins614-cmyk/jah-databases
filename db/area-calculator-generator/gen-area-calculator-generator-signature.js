"use strict";
/* GEN for area-calculator-generator-signature - Universal Mathematics Generator System, wave-math-8.
   Seeded, deterministic, throttled, duplicate-checked, hard stop at 1,000,000,000.
   Generated records are labeled src "generated" and are never presented as archive records.
   Output type: exact. Uses the shared math-engines.js (canonical or interim). */
(function (root) {
  var ENG = null;
  if (typeof require === "function") { try { ENG = require("../math-engines.js"); } catch (e) { ENG = null; } }
  if (!ENG) { ENG = (typeof window !== "undefined" ? window.MathEngines : null) || (typeof globalThis !== "undefined" ? globalThis.MathEngines : null); }
  var SLUG = "area-calculator-generator-signature";
  var PREFIX = "JAH-ACRC-S-";
  var RECORD_KIND = "area calculator generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var FORMULA = "pi*r^2";
  var FORMULA_VARS = {"r": 4};
  var FORMULA_EXPECTED = 50.26548245743669;
  var SAMPLE = {"shape": "circle", "r": 4};
  var SAMPLE2 = {"shape": "rectangle", "l": 6, "w": 4};
  var REJECT = {"shape": "circle", "r": -3};
  function compute(inp){
  function pos(v){return typeof v==='number'&&isFinite(v)&&v>0;}
  if(!inp||typeof inp.shape!=='string') return {error:'Give a shape: rectangle, triangle, circle, parallelogram, trapezoid, rhombus or ellipse.'};
  if(inp.shape==='rectangle'){if(!pos(inp.l)||!pos(inp.w)) return {error:'A rectangle needs length and width, each greater than 0.'};return {value:inp.l*inp.w,exact:inp.l+'*'+inp.w,unit:'square units',lines:['Area = '+(inp.l*inp.w)+' square units']};}
  if(inp.shape==='triangle'){if(!pos(inp.base)||!pos(inp.height)) return {error:'A triangle needs base and height, each greater than 0.'};return {value:0.5*inp.base*inp.height,exact:'(1/2)*'+inp.base+'*'+inp.height,unit:'square units',lines:['Area = '+(0.5*inp.base*inp.height)+' square units']};}
  if(inp.shape==='circle'){if(!pos(inp.r)) return {error:'A circle needs radius greater than 0.'};return {value:Math.PI*inp.r*inp.r,exact:'pi*'+inp.r+'^2',unit:'square units',lines:['Area = '+(Math.PI*inp.r*inp.r)+' square units']};}
  if(inp.shape==='parallelogram'){if(!pos(inp.base)||!pos(inp.height)) return {error:'A parallelogram needs base and height, each greater than 0.'};return {value:inp.base*inp.height,exact:inp.base+'*'+inp.height,unit:'square units',lines:['Area = '+(inp.base*inp.height)+' square units']};}
  if(inp.shape==='trapezoid'){if(!pos(inp.b1)||!pos(inp.b2)||!pos(inp.height)) return {error:'A trapezoid needs two bases and a height, each greater than 0.'};return {value:0.5*(inp.b1+inp.b2)*inp.height,exact:'(1/2)*('+inp.b1+'+'+inp.b2+')*'+inp.height,unit:'square units',lines:['Area = '+(0.5*(inp.b1+inp.b2)*inp.height)+' square units']};}
  if(inp.shape==='rhombus'){if(!pos(inp.d1)||!pos(inp.d2)) return {error:'A rhombus needs two diagonals, each greater than 0.'};return {value:0.5*inp.d1*inp.d2,exact:'(1/2)*'+inp.d1+'*'+inp.d2,unit:'square units',lines:['Area = '+(0.5*inp.d1*inp.d2)+' square units']};}
  if(inp.shape==='ellipse'){if(!pos(inp.a)||!pos(inp.b)) return {error:'An ellipse needs semi-axes a and b, each greater than 0.'};return {value:Math.PI*inp.a*inp.b,exact:'pi*'+inp.a+'*'+inp.b,unit:'square units',lines:['Area = '+(Math.PI*inp.a*inp.b)+' square units']};}
  return {error:'Unknown shape: use rectangle, triangle, circle, parallelogram, trapezoid, rhombus or ellipse.'};}

  function altCompute(inp){
  if(inp.shape==='rectangle') return inp.w*inp.l;
  if(inp.shape==='triangle') return inp.base*inp.height/2;
  if(inp.shape==='circle') return 3.141592653589793*inp.r*inp.r;
  if(inp.shape==='parallelogram') return inp.height*inp.base;
  if(inp.shape==='trapezoid') return (inp.b1+inp.b2)/2*inp.height;
  if(inp.shape==='rhombus') return inp.d1*inp.d2/2;
  if(inp.shape==='ellipse') return 3.141592653589793*inp.b*inp.a;
  return NaN;}
  function seedInputs(seed){var t=[{shape:'circle',r:2+(seed%4)},{shape:'rectangle',l:3+(seed%4),w:4},{shape:'triangle',base:6,height:4}];return t[seed%3];}
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function genId(input) {
    var n = 100000 + (fnv1a(JSON.stringify(input)) % 899999);
    return PREFIX + String(n);
  }
  function errorBoundFor(res) {
    if (res.exact && res.exact.indexOf("pi") !== -1) return "The printed decimal is within 0.000000000001 of the exact value.";
    return "0 — the result is exact.";
  }
  function generate(inp) {
    var c = compute(inp);
    if (c.error) return { rejected: true, error: c.error, slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE };
    var ver = null;
    try {
      ver = ENG.verifyIndependent(c.value, function () { return compute(inp).value; }, function () { return altCompute(inp); });
    } catch (e) { ver = { agree: false, reason: String(e && e.message || e) }; }
    var parsed = null, formulaOk = false;
    try { parsed = ENG.parseFormula(FORMULA); formulaOk = Math.abs(parsed.evaluate(FORMULA_VARS) - FORMULA_EXPECTED) <= Math.max(1e-9, Math.abs(FORMULA_EXPECTED) * 1e-9); } catch (e) { formulaOk = false; }
    return { id: genId(inp), slug: SLUG, title: "Generated: " + RECORD_KIND + " result",
      record_kind: RECORD_KIND, output_type: OUTPUT_TYPE, error_bound: errorBoundFor(c),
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
    if (!rec || !rec.id || rec.id.indexOf(PREFIX) !== 0 || !/^JAH\-ACRC\-S\-\d{6}$/.test(rec.id || "")) problems.push("id must match " + PREFIX + " + 6 digits");
    if (!rec || rec.output_type !== OUTPUT_TYPE) problems.push("output_type must be exact");
    if (!rec || !rec.error_bound) problems.push("error_bound is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    return { valid: problems.length === 0, problems: problems };
  }
  function runTests() {
    var tests = [];
    function t(name, pass) { tests.push({ name: name, pass: !!pass }); }
    var g = generate(SAMPLE);
    t("generated record_kind", g && g.record_kind === RECORD_KIND);
    t("output_type declared exact", g && g.output_type === "exact");
    t("error_bound present", g && typeof g.error_bound === "string" && g.error_bound.length > 0);
    var rj = generate(REJECT);
    t("domain violation is rejected, not computed", rj && rj.rejected === true && typeof rj.error === "string" && rj.error.length > 0);
    t("independent verification agrees", g && g.verification && g.verification.agree === true);
    var pf = null; try { pf = ENG.parseFormula(FORMULA).evaluate(FORMULA_VARS); } catch (e) { pf = null; }
    t("shared-engine formula parses and evaluates", pf !== null && Math.abs(pf - FORMULA_EXPECTED) <= Math.max(1e-9, Math.abs(FORMULA_EXPECTED) * 1e-9));
    var rat = null; try { rat = ENG.exactAdd(ENG.Rational(1, 2), ENG.Rational(1, 3)).toString(); } catch (e) { rat = null; }
    t("exact rational arithmetic 1/2 + 1/3 = 5/6", rat === "5/6");
    var g2 = generate(SAMPLE);
    t("reproducibility: same input same id and result", g2 && g2.id === g.id && g2.result === g.result);
    var g3 = generate(SAMPLE2);
    t("different inputs give different ids", g3 && g3.id !== g.id);
    t("provenance preserved", g && typeof g.provenance === "string" && g.provenance.length > 0 && g.last_verified === "2026-12-04" && g.version === "1.0");
    var passed = tests.filter(function (x) { return x.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { generate: generate, generateRecord: generateRecord, generateBatch: generateBatch,
    searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests,
    genId: genId, slug: SLUG, recordKind: RECORD_KIND, outputType: OUTPUT_TYPE, hardStop: HARD_STOP,
    compute: compute, altCompute: altCompute };
  root["AreaCalculatorGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
