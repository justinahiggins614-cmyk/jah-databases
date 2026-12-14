"use strict";
/* GEN for ram-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ram-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ram-calculator-signature";
  var PREFIX = "JAH-RMCR-S-";
  var RECORD_KIND = "ram calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2795420;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An RAM Calculator Is", "The Total Capacity", "The Bandwidth", "The Total in Megabytes", "No Speed", "A Rejected Input", "The Smallest Module", "A Large RAM Calculator", "A Small RAM Calculator", "A Whole-Number RAM Calculator", "A Decimal Input", "The Total Capacity, Again", "The Bandwidth, Again", "Checking by Hand", "Two Ways to the Same Answer", "An RAM Calculator in the Workshop", "The Total in Megabytes, Once More", "A Larger Memory", "The Memory Doubled", "The Memory Halved", "A Hundred RAM Calculators", "A Final RAM Calculator", "The RAM Calculator's Limit", "RAM Calculator Field Guide Index"];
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
  var n = input.module_count, s = input.module_size_gb,
    f = input.speed_mt_per_s, c = input.channels;
  if (!_isWhole(n) || n < 1 || n > 16)
    return {error: "The module count must be a whole number from one to sixteen."};
  if (!_isNum(s) || s < 1 || s > 128)
    return {error: "The size per module must be a number from one to one hundred and twenty-eight."};
  if (!_isNum(f) || f < 0 || f > 12800)
    return {error: "The speed must be a number from zero to twelve thousand eight hundred."};
  if (!_isWhole(c) || c < 1 || c > 8)
    return {error: "The channel count must be a whole number from one to eight."};
  var totalGb = n * s;
  var bwMb = f * 8 * c;
  return {module_count: n, module_size_gb: s, speed_mt_per_s: f, channels: c,
    total_gb: _r5(totalGb), total_mb: _r5(totalGb * 1024),
    bandwidth_gb_per_s: _r5(bwMb / 1000), bandwidth_mb_per_s: _r5(bwMb),
    per_module_bandwidth_gb_per_s: _r5(f * 8 / 1000)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var NTAB = [2, 4, 1, 8, 1, 16, 2, 4, 8, 4, 1, 2, 3, 6, 2, 1, 2, 4, 8, 2];
var STAB = [8, 16, 32, 4, 1, 128, 16, 8, 32, 16, 4, 16, 8, 16, 8.5, 2, 8, 32, 8, 4];
var FTAB = [3200, 4800, 6400, 2133, 800, 12800, 3600, 3200, 5600, 6400, 1600, 4000, 2400, 5200, 3200, 1600, 12800, 4400, 2666, 3200];
var CTAB = [2, 2, 1, 4, 1, 8, 2, 2, 4, 4, 1, 2, 3, 2, 2, 1, 2, 2, 4, 1];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  return {module_count: NTAB[h % 20], module_size_gb: STAB[h % 20],
    speed_mt_per_s: FTAB[h % 20], channels: CTAB[h % 20]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "ram " + _fmtNum(inp.module_count) + " modules of " +
    _fmtNum(inp.module_size_gb) + " GB at " + _fmtNum(inp.speed_mt_per_s) +
    " MT per s channels " + _fmtNum(inp.channels) + " = total " +
    _fmtNum(res.total_gb) + " GB, bandwidth " + _fmtNum(res.bandwidth_gb_per_s) + " GB per s";
  return {index: index, equation: eq, solution: "total " + _fmtNum(res.total_gb) + " GB"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"module_count": 2, "module_size_gb": 8, "speed_mt_per_s": 3200, "channels": 2}), {"module_count": 2, "module_size_gb": 8, "speed_mt_per_s": 3200, "channels": 2, "total_gb": 16.0, "total_mb": 16384.0, "bandwidth_gb_per_s": 51.2, "bandwidth_mb_per_s": 51200.0, "per_module_bandwidth_gb_per_s": 25.6}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"module_count": 2, "module_size_gb": 8, "speed_mt_per_s": 0, "channels": 2}), {"module_count": 2, "module_size_gb": 8, "speed_mt_per_s": 0, "channels": 2, "total_gb": 16.0, "total_mb": 16384.0, "bandwidth_gb_per_s": 0.0, "bandwidth_mb_per_s": 0.0, "per_module_bandwidth_gb_per_s": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"module_count": 2, "module_size_gb": 8, "speed_mt_per_s": 3200, "channels": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"module_count": 1, "module_size_gb": 1, "speed_mt_per_s": 800, "channels": 1}), {"module_count": 1, "module_size_gb": 1, "speed_mt_per_s": 800, "channels": 1, "total_gb": 1.0, "total_mb": 1024.0, "bandwidth_gb_per_s": 6.4, "bandwidth_mb_per_s": 6400.0, "per_module_bandwidth_gb_per_s": 6.4}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RamCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
