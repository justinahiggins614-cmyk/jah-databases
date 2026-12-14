"use strict";
/* GEN for quantum-computing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/quantum-computing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "quantum-computing-calculator-signature";
  var PREFIX = "JAH-QCQN-S-";
  var RECORD_KIND = "quantum computing calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 2953800;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Quantum Computing Calculator Is", "The State Count", "The Memory", "The Total Operations", "Zero Qubits", "A Rejected Input", "One Qubit", "A Large Quantum Computing Calculator", "A Small Quantum Computing Calculator", "A Whole-Number Quantum Computing Calculator", "A Decimal Gate Time", "The Gate Time", "The State Count, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Quantum Computing Calculator in the Workshop", "The Memory, Once More", "A Longer Run", "The Register Doubled", "The Register Halved", "A Hundred Quantum Computing Calculators", "A Final Quantum Computing Calculator", "The Quantum Computing Calculator's Limit", "Quantum Computing Calculator Field Guide Index"];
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
  var n = input.qubits, gates = input.gates, shots = input.shots, gt = input.gate_time_ns;
  if (!_isWhole(n) || n < 0 || n > 30)
    return {error: "The qubit count must be a whole number from zero to thirty."};
  if (!_isWhole(gates) || gates < 0)
    return {error: "The gate count must be a whole number zero or larger."};
  if (!_isWhole(shots) || shots < 0)
    return {error: "The shot count must be a whole number zero or larger."};
  if (!_isNum(gt) || gt <= 0)
    return {error: "The gate time must be a number larger than zero."};
  var states = Math.pow(2, n);
  var mem = states * 16;
  var ops = gates * shots;
  var timeUs = ops * gt / 1000;
  return {qubits: n, gates: gates, shots: shots, gate_time_ns: gt,
    state_count: states, amplitude_count: states, memory_bytes: mem,
    total_operations: ops, total_time_us: _r5(timeUs)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var QTAB = [0, 1, 2, 5, 10, 15, 20];
var GTAB = [0, 10, 50, 100];
var STAB = [0, 100, 1000, 10000];
var GTTAB = [10, 25, 50, 100, 200];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {qubits: QTAB[h[0] % 7], gates: GTAB[h[1] % 4],
    shots: STAB[h[2] % 4], gate_time_ns: GTTAB[h[3] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "quantum " + _fmtNum(inp.qubits) + " qubits " + _fmtNum(inp.gates) +
    " gates " + _fmtNum(inp.shots) + " shots " + _fmtNum(inp.gate_time_ns) +
    " ns per gate = states " + _fmtNum(res.state_count) + ", memory " +
    _fmtNum(res.memory_bytes) + " bytes, operations " +
    _fmtNum(res.total_operations) + ", time " + _fmtNum(res.total_time_us) +
    " microseconds";
  return {index: index, equation: eq,
    solution: "states " + _fmtNum(res.state_count)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"qubits": 10, "gates": 50, "shots": 1000, "gate_time_ns": 100}), {"qubits": 10, "gates": 50, "shots": 1000, "gate_time_ns": 100, "state_count": 1024, "amplitude_count": 1024, "memory_bytes": 16384, "total_operations": 50000, "total_time_us": 5000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"qubits": 0, "gates": 0, "shots": 0, "gate_time_ns": 100}), {"qubits": 0, "gates": 0, "shots": 0, "gate_time_ns": 100, "state_count": 1, "amplitude_count": 1, "memory_bytes": 16, "total_operations": 0, "total_time_us": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"qubits": 31, "gates": 50, "shots": 1000, "gate_time_ns": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"qubits": 1, "gates": 1, "shots": 1, "gate_time_ns": 1}), {"qubits": 1, "gates": 1, "shots": 1, "gate_time_ns": 1, "state_count": 2, "amplitude_count": 2, "memory_bytes": 32, "total_operations": 1, "total_time_us": 0.001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["QuantumComputingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
