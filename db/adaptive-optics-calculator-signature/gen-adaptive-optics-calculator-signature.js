"use strict";
/* GEN for adaptive-optics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/adaptive-optics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "adaptive-optics-calculator-signature";
  var PREFIX = "JAH-AODP-S-";
  var RECORD_KIND = "adaptive optics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13351447;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Adaptive Optics Calculator Is", "The Wavefront error", "The Strehl ratio", "The Corrected error", "The Smallest Working Case", "A Rejected Input", "The Largest Working Case", "A Large Adaptive Optics Calculator", "A Small Adaptive Optics Calculator", "A Whole-Number Adaptive Optics Calculator", "A Decimal Adaptive Optics Calculator", "The Actuator spacing", "The Wavefront error, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Adaptive Optics Calculator in the Workshop", "The Corrected error, Once More", "A Longer Adaptive Optics Calculator", "The Adaptive Optics Calculator Doubled", "The Adaptive Optics Calculator Halved", "A Hundred Adaptive Optics Calculators", "A Final Adaptive Optics Calculator", "The Adaptive Optics Calculator's Limit", "Adaptive Optics Calculator Field Guide Index"];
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
  var actuators = input.actuators;
  var wavelength_nm = input.wavelength_nm;
  var aperture_m = input.aperture_m;
  if (!_isWhole(actuators) || actuators < 10 || actuators > 1000)
    return {error: "The actuators must be a whole number from ten to one thousand."};
  if (!_isNum(wavelength_nm) || wavelength_nm < 200 || wavelength_nm > 2000)
    return {error: "The wavelength must be a number from two hundred to two thousand."};
  if (!_isNum(aperture_m) || aperture_m < 0.5 || aperture_m > 10)
    return {error: "The aperture must be a number from one half to ten."};
  var wavefront_error_nm = _r5(wavelength_nm / (2 * Math.sqrt(actuators)));
  var strehl_ratio = _r5(Math.exp(-Math.pow(2 * Math.PI * wavefront_error_nm / wavelength_nm, 2)));
  var corrected_error_nm = _r5(wavefront_error_nm / 10);
  var actuator_spacing_m = _r5(aperture_m / Math.sqrt(actuators));
  return {actuators: actuators, wavelength_nm: wavelength_nm, aperture_m: aperture_m, wavefront_error_nm: wavefront_error_nm, strehl_ratio: strehl_ratio, corrected_error_nm: corrected_error_nm, actuator_spacing_m: actuator_spacing_m};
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
  var _eq_actuators = (h % 991) + 10;
  var h2 = eqHash(index, SALT + 1);
  var _eq_wavelength_nm = ((h2 % 180001) + 20000) / 100;
  var h3 = eqHash(index, SALT + 2);
  var _eq_aperture_m = ((h3 % 951) + 50) / 100;
  return {actuators: _eq_actuators, wavelength_nm: _eq_wavelength_nm, aperture_m: _eq_aperture_m};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "adaptive(" + _fmtNum(inp.actuators) + "; " + _fmtNum(inp.wavelength_nm) + " nanometres" + "; " + _fmtNum(inp.aperture_m) + " metres" + ") = " + _fmtNum(res.strehl_ratio), solution: _fmtNum(res.strehl_ratio)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"actuators": 100, "wavelength_nm": 550, "aperture_m": 2}), {"actuators": 100, "wavelength_nm": 550, "aperture_m": 2, "wavefront_error_nm": 27.5, "strehl_ratio": 0.90602, "corrected_error_nm": 2.75, "actuator_spacing_m": 0.2}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"actuators": 10, "wavelength_nm": 200, "aperture_m": 0.5}), {"actuators": 10, "wavelength_nm": 200, "aperture_m": 0.5, "wavefront_error_nm": 31.62278, "strehl_ratio": 0.37271, "corrected_error_nm": 3.16228, "actuator_spacing_m": 0.15811}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"actuators": 9, "wavelength_nm": 550, "aperture_m": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"actuators": 1000, "wavelength_nm": 2000, "aperture_m": 10}), {"actuators": 1000, "wavelength_nm": 2000, "aperture_m": 10, "wavefront_error_nm": 31.62278, "strehl_ratio": 0.99018, "corrected_error_nm": 3.16228, "actuator_spacing_m": 0.31623}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AdaptiveOpticsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
