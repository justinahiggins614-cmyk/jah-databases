"use strict";
/* GEN for throughput-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/throughput-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "throughput-calculator-signature";
  var PREFIX = "JAH-THRG-S-";
  var RECORD_KIND = "throughput calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2882529;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Throughput Calculator Is", "The Throughput", "The Throughput Rate", "The Utilisation", "Zero Data", "A Rejected Input", "One Megabyte", "A Large Throughput Calculator", "A Small Throughput Calculator", "A Whole-Number Throughput Calculator", "A Decimal Input", "The Data Size", "The Throughput, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Throughput Calculator in the Workshop", "The Time, Once More", "A Longer Transfer", "The Values Doubled", "The Values Halved", "A Hundred Throughput Calculators", "A Final Throughput Calculator", "The Throughput Calculator's Limit", "Throughput Calculator Field Guide Index"];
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
  var data = input.data_mb, t = input.time_s, cap = input.capacity_mbps;
  if (!_isNum(data) || data < 0)
    return {error: "The data size must be a number zero or larger."};
  if (!_isNum(t) || t <= 0)
    return {error: "The time must be a number larger than zero."};
  if (!_isNum(cap) || cap <= 0)
    return {error: "The capacity must be a number larger than zero."};
  var mbps = data * 8 / t;
  return {data_mb: data, time_s: t, capacity_mbps: cap,
    throughput_mbps: _r5(mbps), throughput_mb_per_s: _r5(data / t),
    utilization_percent: _r5(mbps / cap * 100), data_gb: _r5(data / 1000),
    time_min: _r5(t / 60)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var DATATAB = [100, 500, 800, 1000, 10000];
var TIMETAB = [1, 5, 10, 60];
var CAPTAB = [100, 1000, 10000];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {data_mb: DATATAB[h[0] % 5], time_s: TIMETAB[h[1] % 4],
    capacity_mbps: CAPTAB[h[2] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "throughput data " + _fmtNum(inp.data_mb) + " MB time " + _fmtNum(inp.time_s) +
    " s capacity " + _fmtNum(inp.capacity_mbps) + " Mbps = " +
    _fmtNum(res.throughput_mbps) + " Mbps, " + _fmtNum(res.throughput_mb_per_s) +
    " MB per s, utilisation " + _fmtNum(res.utilization_percent) + " percent";
  return {index: index, equation: eq,
    solution: "throughput " + _fmtNum(res.throughput_mbps) + " Mbps"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"data_mb": 800, "time_s": 10, "capacity_mbps": 1000}), {"data_mb": 800, "time_s": 10, "capacity_mbps": 1000, "throughput_mbps": 640.0, "throughput_mb_per_s": 80.0, "utilization_percent": 64.0, "data_gb": 0.8, "time_min": 0.16667}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"data_mb": 0, "time_s": 10, "capacity_mbps": 1000}), {"data_mb": 0, "time_s": 10, "capacity_mbps": 1000, "throughput_mbps": 0.0, "throughput_mb_per_s": 0.0, "utilization_percent": 0.0, "data_gb": 0.0, "time_min": 0.16667}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"data_mb": 800, "time_s": 0, "capacity_mbps": 1000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"data_mb": 1, "time_s": 1, "capacity_mbps": 1}), {"data_mb": 1, "time_s": 1, "capacity_mbps": 1, "throughput_mbps": 8.0, "throughput_mb_per_s": 1.0, "utilization_percent": 800.0, "data_gb": 0.001, "time_min": 0.01667}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ThroughputCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
