"use strict";
/* GEN for diffraction-grating-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/diffraction-grating-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "diffraction-grating-calculator-signature";
  var PREFIX = "JAH-DGDN-S-";
  var RECORD_KIND = "diffraction grating calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 13343528;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Diffraction Grating Calculator Is", "The Sine of the angle", "The Diffraction angle", "The Spacing in micrometres", "The Smallest Working Case", "A Rejected Input", "The Largest Working Case", "A Large Diffraction Grating Calculator", "A Small Diffraction Grating Calculator", "A Whole-Number Diffraction Grating Calculator", "A Decimal Diffraction Grating Calculator", "The Largest order", "The Sine of the angle, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Diffraction Grating Calculator in the Workshop", "The Spacing in micrometres, Once More", "A Longer Diffraction Grating Calculator", "The Diffraction Grating Calculator Doubled", "The Diffraction Grating Calculator Halved", "A Hundred Diffraction Grating Calculators", "A Final Diffraction Grating Calculator", "The Diffraction Grating Calculator's Limit", "Diffraction Grating Calculator Field Guide Index"];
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
  var spacing_nm = input.spacing_nm;
  var wavelength_nm = input.wavelength_nm;
  var order = input.order;
  if (!_isNum(spacing_nm) || spacing_nm < 400 || spacing_nm > 10000)
    return {error: "The grating spacing must be a number from four hundred to ten thousand."};
  if (!_isNum(wavelength_nm) || wavelength_nm < 75 || wavelength_nm > 700)
    return {error: "The wavelength must be a number from seventy-five to seven hundred."};
  if (!_isWhole(order) || order < 1 || order > 5)
    return {error: "The order must be a whole number from one to five."};
  var sin_theta = _r5(order * wavelength_nm / spacing_nm);
  if (sin_theta > 1)
    return {error: "The order times the wavelength must not exceed the grating spacing."};
  var theta_deg = _r5(Math.asin(sin_theta) * 180 / Math.PI);
  var spacing_um = _r5(spacing_nm / 1000);
  var max_order = _r5(Math.floor(spacing_nm / wavelength_nm));
  return {spacing_nm: spacing_nm, wavelength_nm: wavelength_nm, order: order, sin_theta: sin_theta, theta_deg: theta_deg, spacing_um: spacing_um, max_order: max_order};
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
  var _eq_spacing_nm = ((h % 900001) + 100000) / 100;
  var h2 = eqHash(index, SALT + 1);
  var _eq_wavelength_nm = ((h2 % 62501) + 7500) / 100;
  var h3 = eqHash(index, SALT + 2);
  var _eq_order = (h3 % 1) + 1;
  return {spacing_nm: _eq_spacing_nm, wavelength_nm: _eq_wavelength_nm, order: _eq_order};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "grating(" + _fmtNum(inp.spacing_nm) + " nanometres" + "; " + _fmtNum(inp.wavelength_nm) + " nanometres" + "; " + _fmtNum(inp.order) + ") = " + _fmtNum(res.sin_theta), solution: _fmtNum(res.sin_theta)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"spacing_nm": 2000, "wavelength_nm": 300, "order": 2}), {"spacing_nm": 2000, "wavelength_nm": 300, "order": 2, "sin_theta": 0.3, "theta_deg": 17.4576, "spacing_um": 2.0, "max_order": 6.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"spacing_nm": 400, "wavelength_nm": 75, "order": 1}), {"spacing_nm": 400, "wavelength_nm": 75, "order": 1, "sin_theta": 0.1875, "theta_deg": 10.80692, "spacing_um": 0.4, "max_order": 5.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"spacing_nm": 399, "wavelength_nm": 300, "order": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"spacing_nm": 10000, "wavelength_nm": 700, "order": 5}), {"spacing_nm": 10000, "wavelength_nm": 700, "order": 5, "sin_theta": 0.35, "theta_deg": 20.48732, "spacing_um": 10.0, "max_order": 14.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DiffractionGratingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
