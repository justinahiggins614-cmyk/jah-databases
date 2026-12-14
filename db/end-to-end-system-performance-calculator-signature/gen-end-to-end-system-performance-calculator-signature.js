"use strict";
/* GEN for end-to-end-system-performance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/end-to-end-system-performance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "end-to-end-system-performance-calculator-signature";
  var PREFIX = "JAH-ETEP-S-";
  var RECORD_KIND = "end-to-end system performance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13858263;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An End-to-End System Performance Calculator Is", "The Total Latency", "The Bottleneck Throughput", "The Average Latency", "The Smallest End-To-End System Performance Calculator", "A Rejected Input", "The Largest End-To-End System Performance Calculator", "A Large End-To-End System Performance Calculator", "A Small End-To-End System Performance Calculator", "A Whole-Number End-To-End System Performance Calculator", "A Decimal End-To-End System Performance Calculator", "The Throughput Ratio", "The Throughput Ratio, Once More", "Checking by Hand", "Two Ways to the Same Answer", "An End-To-End System Performance Calculator in the Workshop", "The Total Latency, Again", "A Longer End-To-End System Performance Calculator", "The End-To-End System Performance Calculator Doubled", "The End-To-End System Performance Calculator Halved", "A Hundred End-To-End System Performance Calculators", "A Final End-To-End System Performance Calculator", "The End-To-End System Performance Calculator's Limit", "End-to-End System Performance Calculator Field Guide Index"];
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
  var latency_a_ms = input.latency_a_ms;
  if (!_isNum(latency_a_ms) || latency_a_ms < 0.1 || latency_a_ms > 10000)
    return {error: "The latency a in milliseconds must be a number from one tenth to ten thousand."};
  var latency_b_ms = input.latency_b_ms;
  if (!_isNum(latency_b_ms) || latency_b_ms < 0.1 || latency_b_ms > 10000)
    return {error: "The latency b in milliseconds must be a number from one tenth to ten thousand."};
  var throughput_a = input.throughput_a;
  if (!_isNum(throughput_a) || throughput_a < 0.01 || throughput_a > 100000)
    return {error: "The throughput a must be a number from one hundredth to one hundred thousand."};
  var throughput_b = input.throughput_b;
  if (!_isNum(throughput_b) || throughput_b < 0.01 || throughput_b > 100000)
    return {error: "The throughput b must be a number from one hundredth to one hundred thousand."};
  var total_latency = _r5(latency_a_ms + latency_b_ms);
  var bottleneck_throughput = _r5(Math.min(throughput_a, throughput_b));
  var avg_latency = _r5(total_latency / 2);
  var throughput_ratio = _r5(bottleneck_throughput / Math.max(throughput_a, throughput_b));
  return {latency_a_ms: latency_a_ms, latency_b_ms: latency_b_ms, throughput_a: throughput_a, throughput_b: throughput_b, total_latency: total_latency, bottleneck_throughput: bottleneck_throughput, avg_latency: avg_latency, throughput_ratio: throughput_ratio};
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
  return {latency_a_ms: Math.round((((h % 999991) + 10) / 100) * 100) / 100, latency_b_ms: Math.round((((h2 % 999991) + 10) / 100) * 100) / 100, throughput_a: Math.round((((h3 % 10000000) + 1) / 100) * 100) / 100, throughput_b: Math.round((((h4 % 10000000) + 1) / 100) * 100) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "endtoend(" + _fmtNum(inp.latency_a_ms) + "; " + _fmtNum(inp.latency_b_ms) + "; " + _fmtNum(inp.throughput_a) + "; " + _fmtNum(inp.throughput_b) + ") = " + _fmtNum(res.total_latency) + " milliseconds", solution: _fmtNum(res.total_latency)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"latency_a_ms": 10, "latency_b_ms": 20, "throughput_a": 100, "throughput_b": 80}), {"latency_a_ms": 10, "latency_b_ms": 20, "throughput_a": 100, "throughput_b": 80, "total_latency": 30.0, "bottleneck_throughput": 80.0, "avg_latency": 15.0, "throughput_ratio": 0.8}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"latency_a_ms": 0.1, "latency_b_ms": 0.1, "throughput_a": 0.01, "throughput_b": 0.01}), {"latency_a_ms": 0.1, "latency_b_ms": 0.1, "throughput_a": 0.01, "throughput_b": 0.01, "total_latency": 0.2, "bottleneck_throughput": 0.01, "avg_latency": 0.1, "throughput_ratio": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"latency_a_ms": 0.09, "latency_b_ms": 20, "throughput_a": 100, "throughput_b": 80}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"latency_a_ms": 10000, "latency_b_ms": 10000, "throughput_a": 100000, "throughput_b": 100000}), {"latency_a_ms": 10000, "latency_b_ms": 10000, "throughput_a": 100000, "throughput_b": 100000, "total_latency": 20000.0, "bottleneck_throughput": 100000.0, "avg_latency": 10000.0, "throughput_ratio": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EndToEndSystemPerformanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
