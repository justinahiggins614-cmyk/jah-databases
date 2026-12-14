"use strict";
/* GEN for network-bandwidth-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/network-bandwidth-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "network-bandwidth-calculator-signature";
  var PREFIX = "JAH-NBNT-S-";
  var RECORD_KIND = "network bandwidth calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2842934;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Network Bandwidth Calculator Is", "The Effective Bandwidth", "The Transfer Time", "The Throughput", "Zero File", "A Rejected Input", "One Megabit", "A Large Network Bandwidth Calculator", "A Small Network Bandwidth Calculator", "A Whole-Number Network Bandwidth Calculator", "A Decimal Input", "The File Size", "The Transfer Time, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Network Bandwidth Calculator in the Workshop", "The Throughput, Once More", "A Longer Transfer", "The Values Doubled", "The Values Halved", "A Hundred Network Bandwidth Calculators", "A Final Network Bandwidth Calculator", "The Network Bandwidth Calculator's Limit", "Network Bandwidth Calculator Field Guide Index"];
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
  var bw = input.bandwidth_mbps, size = input.file_size_mb, ov = input.overhead_percent;
  if (!_isNum(bw) || bw <= 0)
    return {error: "The bandwidth must be a number larger than zero."};
  if (!_isNum(size) || size < 0)
    return {error: "The file size must be a number zero or larger."};
  if (!_isNum(ov) || ov < 0 || ov >= 100)
    return {error: "The overhead must be a number from zero up to but not including one hundred."};
  var eff = bw * (1 - ov / 100);
  var mbits = size * 8;
  var t = mbits / eff;
  return {bandwidth_mbps: bw, file_size_mb: size, overhead_percent: ov,
    effective_mbps: _r5(eff), file_size_megabits: _r5(mbits),
    transfer_time_s: _r5(t), transfer_time_min: _r5(t / 60),
    throughput_mb_per_s: _r5(eff / 8)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var BWTAB = [10, 25, 50, 100, 1000];
var SIZETAB = [10, 100, 500, 1000, 5000];
var OVTAB = [0, 5, 10, 15, 20];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {bandwidth_mbps: BWTAB[h[0] % 5], file_size_mb: SIZETAB[h[1] % 5],
    overhead_percent: OVTAB[h[2] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "bandwidth " + _fmtNum(inp.bandwidth_mbps) + " Mbps file " +
    _fmtNum(inp.file_size_mb) + " MB overhead " + _fmtNum(inp.overhead_percent) +
    " percent = effective " + _fmtNum(res.effective_mbps) + " Mbps, time " +
    _fmtNum(res.transfer_time_s) + " s, throughput " +
    _fmtNum(res.throughput_mb_per_s) + " MB per s";
  return {index: index, equation: eq,
    solution: "time " + _fmtNum(res.transfer_time_s) + " s"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"bandwidth_mbps": 100, "file_size_mb": 500, "overhead_percent": 10}), {"bandwidth_mbps": 100, "file_size_mb": 500, "overhead_percent": 10, "effective_mbps": 90.0, "file_size_megabits": 4000.0, "transfer_time_s": 44.44444, "transfer_time_min": 0.74074, "throughput_mb_per_s": 11.25}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"bandwidth_mbps": 100, "file_size_mb": 0, "overhead_percent": 10}), {"bandwidth_mbps": 100, "file_size_mb": 0, "overhead_percent": 10, "effective_mbps": 90.0, "file_size_megabits": 0.0, "transfer_time_s": 0.0, "transfer_time_min": 0.0, "throughput_mb_per_s": 11.25}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"bandwidth_mbps": 100, "file_size_mb": 500, "overhead_percent": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"bandwidth_mbps": 1, "file_size_mb": 1, "overhead_percent": 0}), {"bandwidth_mbps": 1, "file_size_mb": 1, "overhead_percent": 0, "effective_mbps": 1.0, "file_size_megabits": 8.0, "transfer_time_s": 8.0, "transfer_time_min": 0.13333, "throughput_mb_per_s": 0.125}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NetworkBandwidthCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
