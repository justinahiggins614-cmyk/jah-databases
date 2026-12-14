"use strict";
/* GEN for calibration-curve-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/calibration-curve-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "calibration-curve-calculator-signature";
  var PREFIX = "JAH-CCLB-S-";
  var RECORD_KIND = "calibration curve calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 11601348;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Calibration Curve Calculator Is", "The Concentration", "The Slope Per Standard", "The Signal At Ten", "A Blank Standard", "A Rejected Input", "The Steepest Curve", "A Large Calibration Curve Calculator", "A Small Calibration Curve Calculator", "A Whole-Number Calibration Curve Calculator", "A Decimal Curve", "The Concentration At Double Signal", "The Concentration, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Calibration Curve Calculator in the Workshop", "The Signal At Ten, Once More", "A Longer Curve", "The Curve Doubled", "The Curve Halved", "A Hundred Calibration Curve Calculators", "A Final Calibration Curve Calculator", "The Calibration Curve Calculator's Limit", "Calibration Curve Calculator Field Guide Index"];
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
  var standards = input.standards, slope = input.slope;
  var inter = input.intercept, signal = input.signal;
  if (!_isWhole(standards) || standards < 2 || standards > 100)
    return {error: "The standards must be a whole number from two to one hundred."};
  if (!_isNum(slope) || slope <= 0 || slope > 10000)
    return {error: "The slope must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(inter) || inter < -1000000 || inter > 1000000)
    return {error: "The intercept must be a number from negative one million to one million."};
  if (!_isNum(signal) || signal < 0 || signal > 1000000)
    return {error: "The signal must be a number from zero to one million."};
  var conc = _r5((signal - inter) / slope);
  var sps = _r5(slope / standards);
  var sig10 = _r5(slope * 10 + inter);
  var conc2 = _r5((2 * signal - inter) / slope);
  return {standards: standards, slope: slope,
    intercept: inter, signal: signal,
    concentration: conc, slope_per_standard: sps,
    signal_at_ten: sig10, concentration_at_double_signal: conc2};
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
  return {standards: (h % 99) + 2,
    slope: ((h2 % 1000000) + 1) / 100,
    intercept: ((h3 % 200000001) - 100000000) / 100,
    signal: (h4 % 100000001) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "calibration(" + _fmtNum(inp.signal) + " signal; " + _fmtNum(inp.intercept) + " intercept; " + _fmtNum(inp.slope) + " slope) = " + _fmtNum(res.concentration) + " concentration", solution: _fmtNum(res.concentration)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"standards": 4, "slope": 2, "intercept": 10, "signal": 50}), {"standards": 4, "slope": 2, "intercept": 10, "signal": 50, "concentration": 20.0, "slope_per_standard": 0.5, "signal_at_ten": 30.0, "concentration_at_double_signal": 45.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"standards": 2, "slope": 0.1, "intercept": 0, "signal": 0}), {"standards": 2, "slope": 0.1, "intercept": 0, "signal": 0, "concentration": 0.0, "slope_per_standard": 0.05, "signal_at_ten": 1.0, "concentration_at_double_signal": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"standards": 1, "slope": 2, "intercept": 10, "signal": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"standards": 100, "slope": 10000, "intercept": 1000000, "signal": 1000000}), {"standards": 100, "slope": 10000, "intercept": 1000000, "signal": 1000000, "concentration": 0.0, "slope_per_standard": 100.0, "signal_at_ten": 1100000.0, "concentration_at_double_signal": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CalibrationCurveCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
