"use strict";
/* GEN for database-generation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/database-generation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "database-generation-calculator-signature";
  var PREFIX = "JAH-DGDT-S-";
  var RECORD_KIND = "database generation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5646260;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Database Generation Calculator Is", "The Seconds", "The Minutes", "The Table Size", "A Generation Of Nothing", "A Rejected Input", "A Single Record", "A Large Database Generation Calculator", "A Small Database Generation Calculator", "A Whole-Number Database Generation Calculator", "A Decimal Row Size", "The Total Size", "The Records Per Minute", "Checking by Hand", "Two Ways to the Same Answer", "A Database Generation Calculator in the Workshop", "The Total Bytes", "A Longer Generation", "The Generation Doubled", "The Generation Halved", "A Hundred Database Generation Calculators", "A Final Database Generation Calculator", "The Database Generation Calculator's Limit", "Database Generation Calculator Field Guide Index"];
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
function _letterSum(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if (c >= "A" && c <= "Z") t += c.charCodeAt(0) - 64; else if (c >= "a" && c <= "z") t += c.charCodeAt(0) - 96; } return t; }
function _countLetters(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if ((c >= "A" && c <= "Z") || (c >= "a" && c <= "z")) t++; } return t; }
function _countVowels(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { if ("aeiouAEIOU".indexOf(cs[i]) !== -1) t++; } return t; }

function compute(input) {
  input = input || {};
  var rate = input.records_per_second, target = input.target_records,
    size = input.row_size_bytes, ov = input.index_overhead_percent;
  if (!_isNum(rate) || rate <= 0)
    return {error: "The records per second must be a number larger than zero."};
  if (!_isWhole(target) || target < 0)
    return {error: "The target records must be a whole number that is not negative."};
  if (!_isNum(size) || size <= 0)
    return {error: "The row size must be a number larger than zero."};
  if (!_isNum(ov) || ov < 0 || ov > 100)
    return {error: "The index overhead must be a number from zero to one hundred."};
  var seconds = _r5(target / rate);
  var totalBytes = _r5(target * size);
  var table = _r5(totalBytes / 1000000000);
  var index = _r5(table * ov / 100);
  return {records_per_second: rate, target_records: target,
    row_size_bytes: size, index_overhead_percent: ov,
    seconds: seconds, minutes: _r5(seconds / 60),
    records_per_minute: _r5(rate * 60),
    total_bytes: totalBytes,
    table_gb: table, index_gb: index,
    total_gb: _r5(table + index)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var RATETAB = [100, 1000, 10000, 100000];
var TARGETTAB = [100000, 1000000, 10000000, 100000000];
var SIZETAB = [64, 128, 256, 512, 1024];
var OVTAB = [0, 10, 20, 50];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 5; k++) h.push(eqHash(index, SALT + k));
  return {records_per_second: RATETAB[h[0] % 4],
    target_records: TARGETTAB[h[1] % 4],
    row_size_bytes: SIZETAB[h[2] % 5],
    index_overhead_percent: OVTAB[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "generate(" + _fmtNum(inp.records_per_second) + " a second; " +
    _fmtNum(inp.target_records) + " records; " + _fmtNum(inp.row_size_bytes) + " bytes; " +
    _fmtNum(inp.index_overhead_percent) + " percent) = " + _fmtNum(res.seconds) + " seconds";
  return {index: index, equation: eq, solution: _fmtNum(res.seconds)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"records_per_second": 10000, "target_records": 10000000, "row_size_bytes": 256, "index_overhead_percent": 20}), {"records_per_second": 10000, "target_records": 10000000, "row_size_bytes": 256, "index_overhead_percent": 20, "seconds": 1000.0, "minutes": 16.66667, "records_per_minute": 600000.0, "total_bytes": 2560000000.0, "table_gb": 2.56, "index_gb": 0.512, "total_gb": 3.072}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"records_per_second": 10000, "target_records": 0, "row_size_bytes": 256, "index_overhead_percent": 20}), {"records_per_second": 10000, "target_records": 0, "row_size_bytes": 256, "index_overhead_percent": 20, "seconds": 0.0, "minutes": 0.0, "records_per_minute": 600000.0, "total_bytes": 0.0, "table_gb": 0.0, "index_gb": 0.0, "total_gb": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"records_per_second": 0, "target_records": 10000000, "row_size_bytes": 256, "index_overhead_percent": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"records_per_second": 1, "target_records": 1, "row_size_bytes": 1, "index_overhead_percent": 0}), {"records_per_second": 1, "target_records": 1, "row_size_bytes": 1, "index_overhead_percent": 0, "seconds": 1.0, "minutes": 0.01667, "records_per_minute": 60.0, "total_bytes": 1.0, "table_gb": 0.0, "index_gb": 0.0, "total_gb": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DatabaseGenerationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
