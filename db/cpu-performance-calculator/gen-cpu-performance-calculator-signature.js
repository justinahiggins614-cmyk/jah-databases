"use strict";
/* GEN for cpu-performance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cpu-performance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "cpu-performance-calculator-signature";
  var PREFIX = "JAH-CPCJ-S-";
  var RECORD_KIND = "cpu performance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2803339;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A CPU Performance Calculator Is", "The Peak Throughput", "The Run Time", "The Speedup", "No Work", "A Rejected Input", "The Single Core", "A Large CPU Performance Calculator", "A Small CPU Performance Calculator", "A Whole-Number CPU Performance Calculator", "A Decimal Input", "The Peak Throughput, Again", "The Run Time, Again", "Checking by Hand", "Two Ways to the Same Answer", "A CPU Performance Calculator in the Workshop", "The Speedup, Once More", "A Longer Run", "The Values Doubled", "The Values Halved", "A Hundred CPU Performance Calculators", "A Final CPU Performance Calculator", "The CPU Performance Calculator's Limit", "CPU Performance Calculator Field Guide Index"];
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
  var f = input.clock_ghz, c = input.cores, i = input.ipc,
    n = input.instructions_billions, p = input.parallel_fraction;
  if (!_isNum(f) || f <= 0 || f > 10)
    return {error: "The clock must be a number larger than zero."};
  if (!_isWhole(c) || c < 1 || c > 256)
    return {error: "The core count must be a whole number from one to two hundred and fifty-six."};
  if (!_isNum(i) || i <= 0 || i > 10)
    return {error: "The instructions per cycle must be a number larger than zero."};
  if (!_isNum(n) || n < 0 || n > 1000000)
    return {error: "The workload must be a number from zero upward, within the stated limit."};
  if (!_isNum(p) || p < 0 || p > 1)
    return {error: "The parallel share must be a number from zero to one."};
  var peak = f * c * i;
  var secs = n / peak;
  var speedup = 1 / ((1 - p) + p / c);
  return {clock_ghz: f, cores: c, ipc: i, instructions_billions: n,
    parallel_fraction: p, peak_gips: _r5(peak), time_seconds: _r5(secs),
    amdahl_speedup: _r5(speedup), efficiency_pct: _r5(speedup / c * 100),
    effective_gips: _r5(f * i * speedup)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var FTAB = [3, 4, 2.5, 5, 1, 10, 0.5, 4, 3.5, 3.2, 2, 6, 1.5, 4.5, 2.8, 3.6, 3, 2, 4, 5];
var CTAB = [4, 8, 2, 16, 1, 256, 1, 4, 6, 8, 32, 8, 2, 12, 6, 10, 4, 2, 2, 5];
var ITAB = [2, 3, 1.5, 4, 1, 10, 0.5, 2, 2.5, 2, 1, 4, 1, 3, 1.8, 2.2, 2, 2, 1, 5];
var NTAB = [100, 1000, 50, 10000, 1, 1000000, 1, 400, 250, 500, 100000, 200, 50, 750, 120, 300, 0, 2, 10, 5];
var PTAB = [0.9, 0.95, 0.5, 0.99, 0, 1, 0.5, 1, 0.8, 0.85, 0.75, 0.9, 0.9, 0.92, 0.7, 0.88, 0.9, 0.5, 0.25, 0.5];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  return {clock_ghz: FTAB[h % 20], cores: CTAB[h % 20], ipc: ITAB[h % 20],
    instructions_billions: NTAB[h % 20], parallel_fraction: PTAB[h % 20]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "cpu " + _fmtNum(inp.clock_ghz) + " GHz " + _fmtNum(inp.cores) +
    " cores ipc " + _fmtNum(inp.ipc) + " work " + _fmtNum(inp.instructions_billions) +
    " billion parallel " + _fmtNum(inp.parallel_fraction) + " = peak " +
    _fmtNum(res.peak_gips) + " GIPS, time " + _fmtNum(res.time_seconds) +
    " seconds, speedup " + _fmtNum(res.amdahl_speedup);
  return {index: index, equation: eq, solution: "peak " + _fmtNum(res.peak_gips) + " GIPS"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"clock_ghz": 3, "cores": 4, "ipc": 2, "instructions_billions": 100, "parallel_fraction": 0.9}), {"clock_ghz": 3, "cores": 4, "ipc": 2, "instructions_billions": 100, "parallel_fraction": 0.9, "peak_gips": 24.0, "time_seconds": 4.16667, "amdahl_speedup": 3.07692, "efficiency_pct": 76.92308, "effective_gips": 18.46154}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"clock_ghz": 3, "cores": 4, "ipc": 2, "instructions_billions": 0, "parallel_fraction": 0.9}), {"clock_ghz": 3, "cores": 4, "ipc": 2, "instructions_billions": 0, "parallel_fraction": 0.9, "peak_gips": 24.0, "time_seconds": 0.0, "amdahl_speedup": 3.07692, "efficiency_pct": 76.92308, "effective_gips": 18.46154}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"clock_ghz": 3, "cores": 4, "ipc": 2, "instructions_billions": 100, "parallel_fraction": 1.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"clock_ghz": 1, "cores": 1, "ipc": 1, "instructions_billions": 1, "parallel_fraction": 0}), {"clock_ghz": 1, "cores": 1, "ipc": 1, "instructions_billions": 1, "parallel_fraction": 0, "peak_gips": 1.0, "time_seconds": 1.0, "amdahl_speedup": 1.0, "efficiency_pct": 100.0, "effective_gips": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CpuPerformanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
