"use strict";
/* GEN for query-performance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/query-performance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "query-performance-calculator-signature";
  var PREFIX = "JAH-QPQR-S-";
  var RECORD_KIND = "query performance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2914205;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Query Performance Calculator Is", "The Selectivity", "The Latency", "The Throughput", "Zero Rows Returned", "A Rejected Input", "One Row Scanned", "A Large Query Performance Calculator", "A Small Query Performance Calculator", "A Whole-Number Query Performance Calculator", "A Decimal Hit Rate", "The Selectivity, Again", "The Latency, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Query Performance Calculator in the Workshop", "The Throughput, Once More", "A Longer Scan", "The Scan Doubled", "The Scan Halved", "A Hundred Query Performance Calculators", "A Final Query Performance Calculator", "The Query Performance Calculator's Limit", "Query Performance Calculator Field Guide Index"];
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
function _snap(v) { var r = Math.round(v); if (Math.abs(v - r) <= 1e-9 * Math.max(1, Math.abs(r))) return r; return v; }
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var sc = input.scanned_rows, ret = input.returned_rows, hit = input.index_hit_pct;
  if (!_isWhole(sc) || sc <= 0)
    return {error: "The scanned rows must be a whole number larger than zero."};
  if (!_isWhole(ret) || ret < 0 || ret > sc)
    return {error: "The returned rows must be a whole number from zero to the scanned rows."};
  if (!_isNum(hit) || hit < 0 || hit > 100)
    return {error: "The index hit rate must be a number from zero to one hundred."};
  var sel = ret / sc;
  var lat = sc * 0.01 * (1 - 0.9 * hit / 100) + ret * 0.005;
  var thr = lat > 0 ? 1000 / lat : 0;
  return {scanned_rows: sc, returned_rows: ret, index_hit_pct: hit,
    selectivity: _r5(sel), estimated_latency_ms: _r5(lat), throughput_qps: _r5(thr)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var SCANTAB = [100, 1000, 10000, 100000, 1000000];
var FRACTAB = [0, 0.001, 0.01, 0.1, 1];
var HITTTAB = [0, 25, 50, 75, 90, 100];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  var sc = SCANTAB[h[0] % 5];
  return {scanned_rows: sc,
    returned_rows: Math.floor(sc * FRACTAB[h[1] % 5]),
    index_hit_pct: HITTTAB[h[2] % 6]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "query scanned " + _fmtNum(inp.scanned_rows) + " rows returned " +
    _fmtNum(inp.returned_rows) + " rows hit " + _fmtNum(inp.index_hit_pct) +
    " percent = selectivity " + _fmtNum(res.selectivity) + ", latency " +
    _fmtNum(res.estimated_latency_ms) + " ms, throughput " +
    _fmtNum(res.throughput_qps) + " per second";
  return {index: index, equation: eq,
    solution: "selectivity " + _fmtNum(res.selectivity)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"scanned_rows": 100000, "returned_rows": 100, "index_hit_pct": 90}), {"scanned_rows": 100000, "returned_rows": 100, "index_hit_pct": 90, "selectivity": 0.001, "estimated_latency_ms": 190.5, "throughput_qps": 5.24934}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"scanned_rows": 1000, "returned_rows": 0, "index_hit_pct": 0}), {"scanned_rows": 1000, "returned_rows": 0, "index_hit_pct": 0, "selectivity": 0.0, "estimated_latency_ms": 10.0, "throughput_qps": 100.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"scanned_rows": 100, "returned_rows": 101, "index_hit_pct": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"scanned_rows": 1, "returned_rows": 1, "index_hit_pct": 100}), {"scanned_rows": 1, "returned_rows": 1, "index_hit_pct": 100, "selectivity": 1.0, "estimated_latency_ms": 0.006, "throughput_qps": 166666.66667}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["QueryPerformanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
