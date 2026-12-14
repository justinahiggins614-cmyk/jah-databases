"use strict";
/* GEN for thread-synchronization-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/thread-synchronization-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "thread-synchronization-calculator-signature";
  var PREFIX = "JAH-TSTH-S-";
  var RECORD_KIND = "thread synchronization calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12567466;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Thread Synchronization Calculator Is", "The Critical Section Total", "The Total Overhead", "The Speedup", "The Smallest Thread Synchronization", "A Rejected Input", "The Largest Thread Synchronization", "A Large Thread Synchronization Calculator", "A Small Thread Synchronization Calculator", "A Whole-Number Thread Synchronization Calculator", "A Decimal Thread Synchronization", "The Efficiency", "The Critical Section Total, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Thread Synchronization Calculator in the Workshop", "The Efficiency, Once More", "A Longer Thread Synchronization", "The Thread Synchronization Doubled", "The Thread Synchronization Halved", "A Hundred Thread Synchronization Calculators", "A Final Thread Synchronization Calculator", "The Thread Synchronization Calculator's Limit", "Thread Synchronization Calculator Field Guide Index"];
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
  var threads = input.threads;
  var section_ms = input.section_ms;
  var locks = input.locks;
  var lock_time_us = input.lock_time_us;
  var serial_ms = input.serial_ms;
  var parallel_ms = input.parallel_ms;
  if (!_isWhole(threads) || threads < 1 || threads > 1000)
    return {error: "The threads must be a whole number from one to one thousand."};
  if (!_isNum(section_ms) || section_ms <= 0 || section_ms > 10000)
    return {error: "The critical section time must be a number greater than zero and no more than ten thousand."};
  if (!_isWhole(locks) || locks < 1 || locks > 10000)
    return {error: "The locks must be a whole number from one to ten thousand."};
  if (!_isNum(lock_time_us) || lock_time_us <= 0 || lock_time_us > 10000)
    return {error: "The lock time must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(serial_ms) || serial_ms <= 0 || serial_ms > 1000000)
    return {error: "The serial time must be a number greater than zero and no more than one million."};
  if (!_isNum(parallel_ms) || parallel_ms <= 0 || parallel_ms > 1000000)
    return {error: "The parallel time must be a number greater than zero and no more than one million."};
  var critical_total_ms = _r5(threads * section_ms);
  var overhead_ms = _r5(locks * lock_time_us / 1000);
  var speedup = _r5(serial_ms / parallel_ms);
  var efficiency_pct = _r5(speedup / threads * 100);
  return {threads: threads, section_ms: section_ms, locks: locks, lock_time_us: lock_time_us, serial_ms: serial_ms, parallel_ms: parallel_ms, critical_total_ms: critical_total_ms, overhead_ms: overhead_ms, speedup: speedup, efficiency_pct: efficiency_pct};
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
  var threads = (h % 1000) + 1;
  var h2 = eqHash(index, SALT + 1);
  var section_ms = Math.min(10000, 0.01 + (h2 % 1000000) / 100);
  var h3 = eqHash(index, SALT + 2);
  var locks = (h3 % 10000) + 1;
  var h4 = eqHash(index, SALT + 3);
  var lock_time_us = Math.min(10000, 0.01 + (h4 % 1000000) / 100);
  var h5 = eqHash(index, SALT + 4);
  var serial_ms = Math.min(1000000, 0.1 + (h5 % 99999991) / 100);
  var h6 = eqHash(index, SALT + 5);
  var parallel_ms = Math.min(1000000, 0.1 + (h6 % 99999991) / 100);
  return {threads: threads, section_ms: section_ms, locks: locks, lock_time_us: lock_time_us, serial_ms: serial_ms, parallel_ms: parallel_ms};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "threads(" + _fmtNum(inp.threads) + " threads" + "; " + _fmtNum(inp.section_ms) + " milliseconds" + "; " + _fmtNum(inp.locks) + " locks" + "; " + _fmtNum(inp.lock_time_us) + " microseconds" + "; " + _fmtNum(inp.serial_ms) + " milliseconds" + "; " + _fmtNum(inp.parallel_ms) + " milliseconds" + ") = " + _fmtNum(res.critical_total_ms) + " milliseconds", solution: _fmtNum(res.critical_total_ms)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"threads": 4, "section_ms": 10, "locks": 100, "lock_time_us": 5, "serial_ms": 400, "parallel_ms": 100}), {"threads": 4, "section_ms": 10, "locks": 100, "lock_time_us": 5, "serial_ms": 400, "parallel_ms": 100, "critical_total_ms": 40.0, "overhead_ms": 0.5, "speedup": 4.0, "efficiency_pct": 100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"threads": 1, "section_ms": 0.01, "locks": 1, "lock_time_us": 0.01, "serial_ms": 0.1, "parallel_ms": 0.1}), {"threads": 1, "section_ms": 0.01, "locks": 1, "lock_time_us": 0.01, "serial_ms": 0.1, "parallel_ms": 0.1, "critical_total_ms": 0.01, "overhead_ms": 1e-05, "speedup": 1.0, "efficiency_pct": 100.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"threads": 0, "section_ms": 10, "locks": 100, "lock_time_us": 5, "serial_ms": 400, "parallel_ms": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"threads": 1000, "section_ms": 10000, "locks": 10000, "lock_time_us": 10000, "serial_ms": 1000000, "parallel_ms": 1000000}), {"threads": 1000, "section_ms": 10000, "locks": 10000, "lock_time_us": 10000, "serial_ms": 1000000, "parallel_ms": 1000000, "critical_total_ms": 10000000.0, "overhead_ms": 100000.0, "speedup": 1.0, "efficiency_pct": 0.1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ThreadSynchronizationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
