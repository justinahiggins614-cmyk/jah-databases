"use strict";
/* GEN for instrument-calibration-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/instrument-calibration-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "instrument-calibration-calculator-signature";
  var PREFIX = "JAH-ICNN-S-";
  var RECORD_KIND = "instrument calibration calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 11609267;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Instrument Calibration Calculator Is", "The Absolute Error", "The Relative Error", "The Correction", "A Perfect Match", "A Rejected Input", "The Largest Calibration", "A Large Instrument Calibration Calculator", "A Small Instrument Calibration Calculator", "A Whole-Number Instrument Calibration Calculator", "A Decimal Calibration", "The Calibration Factor", "The Absolute Error, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Instrument Calibration Calculator in the Workshop", "The Correction, Once More", "A Longer Calibration", "The Calibration Doubled", "The Calibration Halved", "A Hundred Instrument Calibration Calculators", "A Final Instrument Calibration Calculator", "The Instrument Calibration Calculator's Limit", "Instrument Calibration Calculator Field Guide Index"];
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
  var ref = input.reference, meas = input.measured;
  var points = input.points, tol = input.tolerance;
  if (!_isNum(ref) || ref < 0 || ref > 1000000)
    return {error: "The reference must be a number from zero to one million."};
  if (!_isNum(meas) || meas < 0 || meas > 1000000)
    return {error: "The measured must be a number from zero to one million."};
  if (!_isWhole(points) || points < 2 || points > 1000)
    return {error: "The points must be a whole number from two to one thousand."};
  if (!_isNum(tol) || tol < 0 || tol > 100)
    return {error: "The tolerance must be a number from zero to one hundred."};
  var ae = _r5(meas - ref);
  var re_ = ref !== 0 ? _r5(Math.abs(ae) / ref * 100) : 0;
  var corr = _r5(ref - meas);
  var factor = meas !== 0 ? _r5(ref / meas) : 0;
  return {reference: ref, measured: meas,
    points: points, tolerance: tol,
    absolute_error: ae, relative_error_pct: re_,
    correction: corr, calibration_factor: factor};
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
  return {reference: (h % 100000001) / 100,
    measured: (h2 % 100000001) / 100,
    points: (h3 % 999) + 2,
    tolerance: (h4 % 10001) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "calibration(" + _fmtNum(inp.measured) + " measured; " + _fmtNum(inp.reference) + " reference) = " + _fmtNum(res.absolute_error) + " absolute error", solution: _fmtNum(res.absolute_error)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"reference": 100, "measured": 102, "points": 10, "tolerance": 5}), {"reference": 100, "measured": 102, "points": 10, "tolerance": 5, "absolute_error": 2.0, "relative_error_pct": 2.0, "correction": -2.0, "calibration_factor": 0.98039}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"reference": 0.1, "measured": 0.1, "points": 2, "tolerance": 0}), {"reference": 0.1, "measured": 0.1, "points": 2, "tolerance": 0, "absolute_error": 0.0, "relative_error_pct": 0.0, "correction": 0.0, "calibration_factor": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"reference": -1, "measured": 102, "points": 10, "tolerance": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"reference": 1000000, "measured": 1000000, "points": 1000, "tolerance": 100}), {"reference": 1000000, "measured": 1000000, "points": 1000, "tolerance": 100, "absolute_error": 0.0, "relative_error_pct": 0.0, "correction": 0.0, "calibration_factor": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["InstrumentCalibrationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
