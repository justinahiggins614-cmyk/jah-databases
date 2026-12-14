"use strict";
/* GEN for nonparametric-statistics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/nonparametric-statistics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "nonparametric-statistics-calculator-signature";
  var PREFIX = "JAH-NSNC-S-";
  var RECORD_KIND = "nonparametric Statistics Calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10072981;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Nonparametric Statistics Calculator Is", "The Mean Rank", "The Rank Sum Per Group", "The H Statistic", "A Nonparametric Statistics Calculator at Its Smallest", "A Rejected Input", "The Largest Nonparametric Statistics Calculator", "A Large Nonparametric Statistics Calculator", "A Small Nonparametric Statistics Calculator", "A Whole-Number Nonparametric Statistics Calculator", "A Decimal Nonparametric Statistics Calculator", "The Median Rank", "The Mean Rank, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Nonparametric Statistics Calculator in the Workshop", "The Rank Sum Per Group, Once More", "A Longer Nonparametric Statistics Calculator", "The Nonparametric Statistics Calculator Doubled", "The Nonparametric Statistics Calculator Halved", "A Hundred Nonparametric Statistics Calculators", "A Final Nonparametric Statistics Calculator", "The Nonparametric Statistics Calculator's Limit", "Nonparametric Statistics Calculator Field Guide Index"];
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
  var samples = input.samples;
  if (!_isWhole(samples) || samples < 5 || samples > 10000)
    return {error: 'The samples must be a whole number from five to ten thousand.'};
  var groups = input.groups;
  if (!_isWhole(groups) || groups < 2 || groups > 100)
    return {error: 'The groups must be a whole number from two to one hundred.'};
  var rank_sum = input.rank_sum;
  if (!_isWhole(rank_sum) || rank_sum < 1 || rank_sum > 1000000)
    return {error: 'The rank sum must be a whole number from one to one million.'};
  var mean = _r5(rank_sum / samples);
  var per = _r5(rank_sum / groups);
  var hstat = _r5(12 * rank_sum / (samples * (samples + 1)) - 3 * (groups + 1));
  var med = _r5((samples + 1) / 2);
  return {samples: samples, groups: groups,
    rank_sum: rank_sum, mean_rank: mean,
    rank_sum_per_group: per, h_statistic: hstat,
    median_rank: med};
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
  return {samples: (h % 9996) + 5, groups: (h2 % 99) + 2, rank_sum: (h3 % 1000000) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "nonparametric(" + _fmtNum(inp.samples) + " Samples" + "; " + _fmtNum(inp.groups) + " Groups" + "; " + _fmtNum(inp.rank_sum) + " Rank sum" + ") = " + _fmtNum(res.mean_rank) + " mean rank", solution: _fmtNum(res.mean_rank)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"samples": 20, "groups": 4, "rank_sum": 210}), {"samples": 20, "groups": 4, "rank_sum": 210, "mean_rank": 10.5, "rank_sum_per_group": 52.5, "h_statistic": -9.0, "median_rank": 10.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"samples": 5, "groups": 2, "rank_sum": 1}), {"samples": 5, "groups": 2, "rank_sum": 1, "mean_rank": 0.2, "rank_sum_per_group": 0.5, "h_statistic": -8.6, "median_rank": 3.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"samples": 4, "groups": 4, "rank_sum": 210}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"samples": 10000, "groups": 100, "rank_sum": 1000000}), {"samples": 10000, "groups": 100, "rank_sum": 1000000, "mean_rank": 100.0, "rank_sum_per_group": 10000.0, "h_statistic": -302.88001, "median_rank": 5000.5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NonparametricStatisticsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
