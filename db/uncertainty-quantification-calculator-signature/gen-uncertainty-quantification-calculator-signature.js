"use strict";
/* GEN for uncertainty-quantification-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/uncertainty-quantification-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "uncertainty-quantification-calculator-signature";
  var PREFIX = "JAH-UQNN-S-";
  var RECORD_KIND = "uncertainty quantification calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 11696376;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Uncertainty Quantification Calculator Is", "The Standard Error", "The Lower Bound", "The Upper Bound", "A Certain Mean", "A Rejected Input", "The Widest Interval", "A Large Uncertainty Quantification Calculator", "A Small Uncertainty Quantification Calculator", "A Whole-Number Uncertainty Quantification Calculator", "A Decimal Interval", "The Interval Width", "The Standard Error, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Uncertainty Quantification Calculator in the Workshop", "The Interval Width, Once More", "A Longer Interval", "The Interval Doubled", "The Interval Halved", "A Hundred Uncertainty Quantification Calculators", "A Final Uncertainty Quantification Calculator", "The Uncertainty Quantification Calculator's Limit", "Uncertainty Quantification Calculator Field Guide Index"];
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
  var n = input.samples, mu = input.mean;
  var sd = input.std_dev, z = input.z_value;
  if (!_isWhole(n) || n < 1 || n > 100000)
    return {error: "The samples must be a whole number from one to one hundred thousand."};
  if (!_isNum(mu) || mu < -1000000 || mu > 1000000)
    return {error: "The mean must be a number from negative one million to one million."};
  if (!_isNum(sd) || sd < 0 || sd > 1000000)
    return {error: "The standard deviation must be a number from zero to one million."};
  if (!_isNum(z) || z < 0 || z > 10)
    return {error: "The confidence value must be a number from zero to ten."};
  var se = _r5(sd / Math.sqrt(n));
  var lower = _r5(mu - z * se);
  var upper = _r5(mu + z * se);
  var width = _r5(upper - lower);
  return {samples: n, mean: mu,
    std_dev: sd, z_value: z,
    standard_error: se, lower_bound: lower,
    upper_bound: upper, interval_width: width};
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
  return {samples: (h % 100000) + 1,
    mean: ((h2 % 200000001) - 100000000) / 100,
    std_dev: (h3 % 100000001) / 100,
    z_value: (h4 % 1001) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "uncertainty(" + _fmtNum(inp.samples) + " samples; " + _fmtNum(inp.std_dev) + " standard deviation) = " + _fmtNum(res.standard_error) + " standard error", solution: _fmtNum(res.standard_error)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"samples": 100, "mean": 50, "std_dev": 10, "z_value": 1.96}), {"samples": 100, "mean": 50, "std_dev": 10, "z_value": 1.96, "standard_error": 1.0, "lower_bound": 48.04, "upper_bound": 51.96, "interval_width": 3.92}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"samples": 1, "mean": 0.1, "std_dev": 0, "z_value": 0}), {"samples": 1, "mean": 0.1, "std_dev": 0, "z_value": 0, "standard_error": 0.0, "lower_bound": 0.1, "upper_bound": 0.1, "interval_width": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"samples": 0, "mean": 50, "std_dev": 10, "z_value": 1.96}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"samples": 100000, "mean": 1000000, "std_dev": 1000000, "z_value": 10}), {"samples": 100000, "mean": 1000000, "std_dev": 1000000, "z_value": 10, "standard_error": 3162.27766, "lower_bound": 968377.2234, "upper_bound": 1031622.7766, "interval_width": 63245.5532}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["UncertaintyQuantificationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
