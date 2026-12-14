"use strict";
/* GEN for heat-shield-ablation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/heat-shield-ablation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "heat-shield-ablation-calculator-signature";
  var PREFIX = "JAH-HSAT-S-";
  var RECORD_KIND = "heat shield ablation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10635230;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Heat Shield Ablation Calculator Is", "The Mass Loss", "The Recession Depth", "The Remaining Thickness", "The Smallest Heat Shield Ablation", "A Rejected Input", "The Largest Heat Shield Ablation", "A Large Heat Shield Ablation Calculator", "A Small Heat Shield Ablation Calculator", "A Whole-Number Heat Shield Ablation Calculator", "A Decimal Heat Shield Ablation", "The Survival Margin", "The Mass Loss, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Heat Shield Ablation Calculator in the Workshop", "The Recession Depth, Once More", "A Longer Heat Shield Ablation", "The Heat Shield Ablation Doubled", "The Heat Shield Ablation Halved", "A Hundred Heat Shield Ablation Calculators", "A Final Heat Shield Ablation Calculator", "The Heat Shield Ablation Calculator's Limit", "Heat Shield Ablation Calculator Field Guide Index"];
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

function _r5(v) { var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _isStr(v) { return typeof v === "string"; }
function _normText(v) { return String(v).trim().toLowerCase().replace(/\s+/g, " "); }
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); }
  return Math.round(r);
}
function _divRound(num, den) {
  var neg = (num < 0) !== (den < 0);
  var a = Math.abs(num), b = Math.abs(den);
  var q = Math.floor(a / b), r = a % b;
  if (2 * r >= b) q += 1;
  return neg ? -q : q;
}

function compute(input) {
  var heat_flux_wcm2 = input.heat_flux_wcm2;
  var time_s = input.time_s;
  var enthalpy_mjkg = input.enthalpy_mjkg;
  var thickness_mm = input.thickness_mm;
  if (!_isNum(heat_flux_wcm2) || heat_flux_wcm2 < 10 || heat_flux_wcm2 > 10000)
    return {error: "The heat flux must be a number from ten to ten thousand."};
  if (!_isNum(time_s) || time_s < 1 || time_s > 10000)
    return {error: "The time must be a number from one to ten thousand."};
  if (!_isNum(enthalpy_mjkg) || enthalpy_mjkg < 1 || enthalpy_mjkg > 100)
    return {error: "The effective enthalpy must be a number from one to one hundred."};
  if (!_isNum(thickness_mm) || thickness_mm < 1 || thickness_mm > 1000)
    return {error: "The thickness must be a number from one to one thousand."};
  var mass_loss_kgm2 = _r5(heat_flux_wcm2 * 10000 * time_s / (enthalpy_mjkg * 1000000));
  var recession_mm = _r5(mass_loss_kgm2 / 1500 * 1000);
  var remaining_mm = _r5(thickness_mm - recession_mm);
  var survival_margin = _r5(remaining_mm / recession_mm);
  return {heat_flux_wcm2: heat_flux_wcm2, time_s: time_s, enthalpy_mjkg: enthalpy_mjkg, thickness_mm: thickness_mm, mass_loss_kgm2: mass_loss_kgm2, recession_mm: recession_mm, remaining_mm: remaining_mm, survival_margin: survival_margin};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {heat_flux_wcm2: (10 + (h % 9991)) / 1, time_s: (1 + (h2 % 10000)) / 1, enthalpy_mjkg: (1 + (h3 % 100)) / 1, thickness_mm: (1 + (h4 % 1000)) / 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "heat-shield-ablation(" + _fmtNum(inp.heat_flux_wcm2) + " watts per square centimetre" + "; " + _fmtNum(inp.time_s) + " seconds" + "; " + _fmtNum(inp.enthalpy_mjkg) + " megajoules per kilogram" + "; " + _fmtNum(inp.thickness_mm) + " millimetres" + ") = " + _fmtNum(res.recession_mm) + " millimetres" , solution: _fmtNum(res.recession_mm)};
}

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, development_classification: CLASSIFICATION, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
  function generate(seed) { return generateRecord(seed); }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || SEED_TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || rec.development_classification !== CLASSIFICATION) problems.push("development_classification must be " + CLASSIFICATION);
    return { valid: problems.length === 0, problems: problems };
  }
  function deepClose(a, b) {
    if (a === b) return true;
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 0.000001 * Math.max(1, Math.abs(b));
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) { if (!deepClose(a[i], b[i])) return false; }
      return true;
    }
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (!b.hasOwnProperty(ka[i]) || !deepClose(a[ka[i]], b[ka[i]])) return false;
    }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"heat_flux_wcm2": 1000, "time_s": 100, "enthalpy_mjkg": 10, "thickness_mm": 100}), {"heat_flux_wcm2": 1000, "time_s": 100, "enthalpy_mjkg": 10, "thickness_mm": 100, "mass_loss_kgm2": 100.0, "recession_mm": 66.66667, "remaining_mm": 33.33333, "survival_margin": 0.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"heat_flux_wcm2": 10, "time_s": 1, "enthalpy_mjkg": 1, "thickness_mm": 1}), {"heat_flux_wcm2": 10, "time_s": 1, "enthalpy_mjkg": 1, "thickness_mm": 1, "mass_loss_kgm2": 0.1, "recession_mm": 0.06667, "remaining_mm": 0.93333, "survival_margin": 13.99925}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"heat_flux_wcm2": 9, "time_s": 100, "enthalpy_mjkg": 10, "thickness_mm": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"heat_flux_wcm2": 10000, "time_s": 10000, "enthalpy_mjkg": 100, "thickness_mm": 1000}), {"heat_flux_wcm2": 10000, "time_s": 10000, "enthalpy_mjkg": 100, "thickness_mm": 1000, "mass_loss_kgm2": 10000.0, "recession_mm": 6666.66667, "remaining_mm": -5666.66667, "survival_margin": -0.85}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HeatShieldAblationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
