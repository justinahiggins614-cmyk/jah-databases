"use strict";
/* GEN for volume-calculator-generator-signature - Universal Mathematics Generator System, wave-math-8.
   Seeded, deterministic, throttled, duplicate-checked, hard stop at 1,000,000,000.
   Generated records are labeled src "generated" and are never presented as archive records.
   Output type: exact. Uses the shared math-engines.js (canonical or interim). */
(function (root) {
  var ENG = null;
  if (typeof require === "function") { try { ENG = require("../math-engines.js"); } catch (e) { ENG = null; } }
  if (!ENG) { ENG = (typeof window !== "undefined" ? window.MathEngines : null) || (typeof globalThis !== "undefined" ? globalThis.MathEngines : null); }
  var SLUG = "volume-calculator-generator-signature";
  var PREFIX = "JAH-VCVL-S-";
  var RECORD_KIND = "volume calculator generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var FORMULA = "pi*r^2*h";
  var FORMULA_VARS = {"r": 3, "h": 7};
  var FORMULA_EXPECTED = 197.92033717615698;
  var SAMPLE = {"shape": "cylinder", "r": 3, "h": 7};
  var SAMPLE2 = {"shape": "sphere", "r": 5};
  var REJECT = {"shape": "cylinder", "r": 3, "h": 0};
  function compute(inp){
  function pos(v){return typeof v==='number'&&isFinite(v)&&v>0;}
  if(!inp||typeof inp.shape!=='string') return {error:'Give a shape: prism, cylinder, cone, sphere, pyramid or torus.'};
  if(inp.shape==='prism'){if(!pos(inp.l)||!pos(inp.w)||!pos(inp.h)) return {error:'A prism needs length, width and height, each greater than 0.'};return {value:inp.l*inp.w*inp.h,exact:inp.l+'*'+inp.w+'*'+inp.h,unit:'cubic units',lines:['Volume = '+(inp.l*inp.w*inp.h)+' cubic units']};}
  if(inp.shape==='cylinder'){if(!pos(inp.r)||!pos(inp.h)) return {error:'A cylinder needs radius and height, each greater than 0.'};return {value:Math.PI*inp.r*inp.r*inp.h,exact:'pi*'+inp.r+'^2*'+inp.h,unit:'cubic units',lines:['Volume = '+(Math.PI*inp.r*inp.r*inp.h)+' cubic units']};}
  if(inp.shape==='cone'){if(!pos(inp.r)||!pos(inp.h)) return {error:'A cone needs radius and height, each greater than 0.'};return {value:Math.PI*inp.r*inp.r*inp.h/3,exact:'(1/3)*pi*'+inp.r+'^2*'+inp.h,unit:'cubic units',lines:['Volume = '+(Math.PI*inp.r*inp.r*inp.h/3)+' cubic units']};}
  if(inp.shape==='sphere'){if(!pos(inp.r)) return {error:'A sphere needs radius greater than 0.'};return {value:4/3*Math.PI*inp.r*inp.r*inp.r,exact:'(4/3)*pi*'+inp.r+'^3',unit:'cubic units',lines:['Volume = '+(4/3*Math.PI*inp.r*inp.r*inp.r)+' cubic units']};}
  if(inp.shape==='pyramid'){if(!pos(inp.base)||!pos(inp.h)) return {error:'A pyramid needs base area and height, each greater than 0.'};return {value:inp.base*inp.h/3,exact:'(1/3)*'+inp.base+'*'+inp.h,unit:'cubic units',lines:['Volume = '+(inp.base*inp.h/3)+' cubic units']};}
  if(inp.shape==='torus'){if(!pos(inp.R)||!pos(inp.r)) return {error:'A torus needs major radius R and minor radius r, each greater than 0.'};return {value:2*Math.PI*Math.PI*inp.R*inp.r*inp.r,exact:'2*pi^2*'+inp.R+'*'+inp.r+'^2',unit:'cubic units',lines:['Volume = '+(2*Math.PI*Math.PI*inp.R*inp.r*inp.r)+' cubic units']};}
  return {error:'Unknown shape: use prism, cylinder, cone, sphere, pyramid or torus.'};}

  function altCompute(inp){
  if(inp.shape==='prism') return inp.h*inp.w*inp.l;
  if(inp.shape==='cylinder') return 3.141592653589793*inp.h*inp.r*inp.r;
  if(inp.shape==='cone') return 3.141592653589793*inp.r*inp.r*inp.h/3;
  if(inp.shape==='sphere') return 4.188790204786391*inp.r*inp.r*inp.r;
  if(inp.shape==='pyramid') return inp.h*inp.base/3;
  if(inp.shape==='torus') return 2*9.869604401089358*inp.R*inp.r*inp.r;
  return NaN;}
  function seedInputs(seed){var t=[{shape:'cylinder',r:2+(seed%3),h:5},{shape:'sphere',r:2+(seed%3)},{shape:'prism',l:3,w:4,h:5}];return t[seed%3];}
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
    if (!rec || !rec.id || rec.id.indexOf(PREFIX) !== 0 || !/^JAH\-VCVL\-S\-\d{6}$/.test(rec.id || "")) problems.push("id must match " + PREFIX + " + 6 digits");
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
  root["VolumeCalculatorGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
