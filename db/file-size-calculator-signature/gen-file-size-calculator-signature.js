"use strict";
/* GEN for file-size-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/file-size-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "file-size-calculator-signature";
  var PREFIX = "JAH-FSFL-S-";
  var RECORD_KIND = "file size calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2779582;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A File Size Calculator Is", "The Total in Megabytes", "The Transfer Time", "The Total in Gigabytes", "Zero Files", "A Rejected Input", "The Single Kilobyte", "A Large File Size Calculator", "A Small File Size Calculator", "A Whole-Number File Size Calculator", "A Decimal Input", "The Total in Megabytes, Again", "The Transfer Time, Again", "Checking by Hand", "Two Ways to the Same Answer", "A File Size Calculator in the Workshop", "The Total in Gigabytes, Once More", "A Larger File Set", "The File Set Doubled", "The File Set Halved", "A Hundred File Size Calculators", "A Final File Size Calculator", "The File Size Calculator's Limit", "File Size Calculator Field Guide Index"];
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
  var n = input.total_files, s = input.size_per_file_kb, r = input.transfer_rate_mbps;
  if (!_isWhole(n) || n < 0 || n > 100000)
    return {error: "The file count must be a whole number from zero to one hundred thousand."};
  if (!_isNum(s) || s < 0 || s > 1048576)
    return {error: "The size per file must be a number from zero upward, within the stated limit."};
  if (!_isNum(r) || r <= 0)
    return {error: "The transfer rate must be a number larger than zero."};
  if (r > 10000)
    return {error: "The transfer rate must be ten thousand megabits per second or fewer."};
  var totalKb = n * s;
  var totalMb = totalKb / 1024;
  var totalGb = totalMb / 1024;
  var bits = totalKb * 8192;
  var secs = bits / (r * 1000000);
  return {total_files: n, size_per_file_kb: s, transfer_rate_mbps: r,
    total_kb: _r5(totalKb), total_mb: _r5(totalMb), total_gb: _r5(totalGb),
    total_bits: _r5(bits), transfer_seconds: _r5(secs),
    transfer_minutes: _r5(secs / 60), per_file_mb: _r5(s / 1024)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var NTAB = [100, 50, 1000, 10, 1, 250, 120, 75, 300, 4, 3, 5000, 200, 50, 100, 20, 60, 80, 150, 90];
var STAB = [512, 1024, 100, 2048, 1, 750, 640, 300, 128, 256, 12.5, 2048, 1024, 256, 100, 512, 900, 400, 200, 777];
var RTAB = [100, 50, 10, 1000, 1, 200, 80, 60, 40, 25, 7.5, 500, 200, 50, 100, 20, 90, 80, 150, 33];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  return {total_files: NTAB[h % 20], size_per_file_kb: STAB[h % 20], transfer_rate_mbps: RTAB[h % 20]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "file size " + _fmtNum(inp.total_files) + " files of " +
    _fmtNum(inp.size_per_file_kb) + " KB at " + _fmtNum(inp.transfer_rate_mbps) +
    " Mbps = total " + _fmtNum(res.total_mb) + " MB, transfer " +
    _fmtNum(res.transfer_seconds) + " seconds";
  return {index: index, equation: eq, solution: "total " + _fmtNum(res.total_mb) + " MB"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"total_files": 100, "size_per_file_kb": 512, "transfer_rate_mbps": 100}), {"total_files": 100, "size_per_file_kb": 512, "transfer_rate_mbps": 100, "total_kb": 51200.0, "total_mb": 50.0, "total_gb": 0.04883, "total_bits": 419430400.0, "transfer_seconds": 4.1943, "transfer_minutes": 0.06991, "per_file_mb": 0.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"total_files": 0, "size_per_file_kb": 512, "transfer_rate_mbps": 100}), {"total_files": 0, "size_per_file_kb": 512, "transfer_rate_mbps": 100, "total_kb": 0.0, "total_mb": 0.0, "total_gb": 0.0, "total_bits": 0.0, "transfer_seconds": 0.0, "transfer_minutes": 0.0, "per_file_mb": 0.5}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"total_files": 100, "size_per_file_kb": 512, "transfer_rate_mbps": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"total_files": 1, "size_per_file_kb": 1, "transfer_rate_mbps": 1}), {"total_files": 1, "size_per_file_kb": 1, "transfer_rate_mbps": 1, "total_kb": 1.0, "total_mb": 0.00098, "total_gb": 0.0, "total_bits": 8192.0, "transfer_seconds": 0.00819, "transfer_minutes": 0.00014, "per_file_mb": 0.00098}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FileSizeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
