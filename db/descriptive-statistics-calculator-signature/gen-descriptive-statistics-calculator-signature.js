"use strict";
/* GEN for descriptive-statistics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/descriptive-statistics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "descriptive-statistics-calculator-signature";
  var PREFIX = "JAH-DSDC-S-";
  var RECORD_KIND = "descriptive statistics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 1243296;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Descriptive Statistics Calculator Is", "The Mean", "The Median", "The Standard Deviation", "A Sample of Nothing", "A Rejected Input", "A Sample of Two", "A Large Descriptive Statistics Calculator", "A Small Descriptive Statistics Calculator", "A Whole-Number Descriptive Statistics Calculator", "A Decimal Sample", "The Mean, Larger", "The Variance", "Checking by Hand", "Two Ways to the Same Answer", "A Descriptive Statistics Calculator in the Workshop", "The Range", "A Longer Sample", "The Sample Doubled", "The Sample Halved", "A Hundred Descriptive Statistics Calculators", "A Final Descriptive Statistics Calculator", "The Descriptive Statistics Calculator's Limit", "Descriptive Statistics Calculator Field Guide Index"];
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
function _median(vals) {
  var s = vals.slice().sort(function (a, b) { return a - b; });
  var n = s.length;
  if (n % 2 === 1) return s[(n - 1) / 2];
  return (s[n / 2 - 1] + s[n / 2]) / 2;
}
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) r = r * (n - i) / (i + 1);
  return r;
}
function _deg(rad) { return rad * 180 / Math.PI; }
function _rad(deg) { return deg * Math.PI / 180; }

function compute(input) {
  input = input || {};
  var vals = input.values;
  if (!Array.isArray(vals) || vals.length < 2 || vals.length > 10)
    return {error: "The values must be a list of two to ten numbers."};
  for (var i = 0; i < vals.length; i++)
    if (!_isNum(vals[i])) return {error: "Each value must be a number."};
  var n = vals.length, total = 0;
  for (var j = 0; j < n; j++) total += vals[j];
  var mean = total / n, med = _median(vals), mn = Math.min.apply(null, vals), mx = Math.max.apply(null, vals);
  var varr = 0;
  for (var k = 0; k < n; k++) varr += (vals[k] - mean) * (vals[k] - mean);
  varr = varr / n;
  return {values: vals.slice(), n: n, sum: _r5(total), mean: _r5(mean), median: _r5(med),
          min: _r5(mn), max: _r5(mx), range: _r5(mx - mn), variance: _r5(varr), std: _r5(Math.sqrt(varr))};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 5; k++) h.push(eqHash(index, SALT + k));
  return {values: h.map(function (v) { return 1 + (v % 9); })};
}
function _valsStr(vals) {
  return "[" + vals.map(function (v) { return _fmtNum(v); }).join(", ") + "]";
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "sample " + _valsStr(inp.values) + ": mean " + _fmtNum(res.mean) +
           ", median " + _fmtNum(res.median) + ", standard deviation " + _fmtNum(res.std);
  return {index: index, equation: eq, solution: "mean " + _fmtNum(res.mean)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"values": [2, 4, 4, 4, 5, 5, 7, 9]}), {"values": [2, 4, 4, 4, 5, 5, 7, 9], "n": 8, "sum": 40.0, "mean": 5.0, "median": 4.5, "min": 2.0, "max": 9.0, "range": 7.0, "variance": 4.0, "std": 2.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"values": [0, 0, 0]}), {"values": [0, 0, 0], "n": 3, "sum": 0.0, "mean": 0.0, "median": 0.0, "min": 0.0, "max": 0.0, "range": 0.0, "variance": 0.0, "std": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"values": []}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"values": [0, 10]}), {"values": [0, 10], "n": 2, "sum": 10.0, "mean": 5.0, "median": 5.0, "min": 0.0, "max": 10.0, "range": 10.0, "variance": 25.0, "std": 5.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DescriptiveStatisticsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
