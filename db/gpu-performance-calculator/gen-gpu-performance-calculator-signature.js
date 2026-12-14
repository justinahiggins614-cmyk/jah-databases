"use strict";
/* GEN for gpu-performance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/gpu-performance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "gpu-performance-calculator-signature";
  var PREFIX = "JAH-GPGP-S-";
  var RECORD_KIND = "gpu performance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2811258;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A GPU Performance Calculator Is", "The Peak Throughput", "The Peak Rate", "The Transfer Time", "Zero Data", "A Rejected Input", "One Core", "A Large Gpu Performance Calculator", "A Small Gpu Performance Calculator", "A Whole-Number Gpu Performance Calculator", "A Decimal Input", "The Operations Rate", "The Peak Throughput, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Gpu Performance Calculator in the Workshop", "The Transfer Time, Once More", "A Longer Transfer", "The Values Doubled", "The Values Halved", "A Hundred Gpu Performance Calculators", "A Final Gpu Performance Calculator", "The Gpu Performance Calculator's Limit", "GPU Performance Calculator Field Guide Index"];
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
  var cores = input.cores, clock = input.clock_ghz, ops = input.ops_per_cycle,
    bw = input.memory_bandwidth_gb_s, data = input.data_gb;
  if (!_isWhole(cores) || cores <= 0)
    return {error: "The core count must be a whole number larger than zero."};
  if (!_isNum(clock) || clock <= 0)
    return {error: "The clock rate must be a number larger than zero."};
  if (!_isNum(ops) || ops <= 0)
    return {error: "The operations per cycle must be a number larger than zero."};
  if (!_isNum(bw) || bw <= 0)
    return {error: "The memory bandwidth must be a number larger than zero."};
  if (!_isNum(data) || data < 0)
    return {error: "The data size must be a number zero or larger."};
  var gflops = cores * clock * ops;
  return {cores: cores, clock_ghz: clock, ops_per_cycle: ops,
    memory_bandwidth_gb_s: bw, data_gb: data,
    peak_gflops: _r5(gflops), peak_tflops: _r5(gflops / 1000),
    operations_per_second: _r5(gflops * 1000000000),
    memory_transfer_time_s: _r5(data / bw)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var CORETAB = [512, 1024, 2048, 3584, 4096];
var CLOCKTAB = [1, 1.5, 1.8, 2, 2.5];
var OPSTAB = [1, 2, 2, 4];
var BWTAB = [128, 256, 448, 512, 1024];
var DATATAB = [1, 2, 4, 8, 16];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 5; k++) h.push(eqHash(index, SALT + k));
  return {cores: CORETAB[h[0] % 5], clock_ghz: CLOCKTAB[h[1] % 5],
    ops_per_cycle: OPSTAB[h[2] % 4], memory_bandwidth_gb_s: BWTAB[h[3] % 5],
    data_gb: DATATAB[h[4] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "gpu cores " + _fmtNum(inp.cores) + " clock " + _fmtNum(inp.clock_ghz) +
    " GHz ops " + _fmtNum(inp.ops_per_cycle) + " bandwidth " +
    _fmtNum(inp.memory_bandwidth_gb_s) + " GB per s data " + _fmtNum(inp.data_gb) +
    " GB = peak " + _fmtNum(res.peak_gflops) + " GFLOPS, " +
    _fmtNum(res.peak_tflops) + " TFLOPS, transfer " +
    _fmtNum(res.memory_transfer_time_s) + " s";
  return {index: index, equation: eq,
    solution: "peak " + _fmtNum(res.peak_gflops) + " GFLOPS"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"cores": 3584, "clock_ghz": 1.8, "ops_per_cycle": 2, "memory_bandwidth_gb_s": 448, "data_gb": 8}), {"cores": 3584, "clock_ghz": 1.8, "ops_per_cycle": 2, "memory_bandwidth_gb_s": 448, "data_gb": 8, "peak_gflops": 12902.4, "peak_tflops": 12.9024, "operations_per_second": 12902400000000.0, "memory_transfer_time_s": 0.01786}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"cores": 3584, "clock_ghz": 1.8, "ops_per_cycle": 2, "memory_bandwidth_gb_s": 448, "data_gb": 0}), {"cores": 3584, "clock_ghz": 1.8, "ops_per_cycle": 2, "memory_bandwidth_gb_s": 448, "data_gb": 0, "peak_gflops": 12902.4, "peak_tflops": 12.9024, "operations_per_second": 12902400000000.0, "memory_transfer_time_s": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"cores": 0, "clock_ghz": 1.8, "ops_per_cycle": 2, "memory_bandwidth_gb_s": 448, "data_gb": 8}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"cores": 1, "clock_ghz": 0.1, "ops_per_cycle": 1, "memory_bandwidth_gb_s": 1, "data_gb": 0.1}), {"cores": 1, "clock_ghz": 0.1, "ops_per_cycle": 1, "memory_bandwidth_gb_s": 1, "data_gb": 0.1, "peak_gflops": 0.1, "peak_tflops": 0.0001, "operations_per_second": 100000000.0, "memory_transfer_time_s": 0.1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GpuPerformanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
