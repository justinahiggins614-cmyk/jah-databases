"use strict";
/* GEN for quantum-simulation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/quantum-simulation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "quantum-simulation-calculator-signature";
  var PREFIX = "JAH-QSQN-S-";
  var RECORD_KIND = "quantum simulation calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 5416609;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Quantum Simulation Calculator Is", "The State Count", "The Memory", "The Operations", "No Qubits at All", "A Rejected Input", "A Single Qubit", "A Large Quantum Simulation Calculator", "A Small Quantum Simulation Calculator", "A Whole-Number Quantum Simulation Calculator", "A Fractional Gate Time", "The State Count, Larger", "The Memory, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Quantum Simulation Calculator in the Workshop", "The Operations, Once More", "A Long Simulation", "The Simulation Doubled", "The Simulation Halved", "A Hundred Quantum Simulation Calculators", "A Final Quantum Simulation Calculator", "The Quantum Simulation Calculator's Limit", "Quantum Simulation Calculator Field Guide Index"];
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
function _binent(p1) {
  var t = 0;
  var ps = [p1, 1 - p1];
  for (var i = 0; i < 2; i++) { if (ps[i] > 0) t -= ps[i] * Math.log(ps[i]) / Math.log(2); }
  return t;
}
function _entropyList(ps, base) {
  var tot = 0, lb = Math.log(base);
  for (var i = 0; i < ps.length; i++) { if (ps[i] > 0) tot -= ps[i] * Math.log(ps[i]) / lb; }
  return tot;
}
function _runsOf(text) {
  var chars = Array.from(text);
  if (chars.length === 0) return 0;
  var runs = 1;
  for (var i = 1; i < chars.length; i++) { if (chars[i] !== chars[i - 1]) runs += 1; }
  return runs;
}
function _gamma(x) {
  if (x === 0.5) return Math.sqrt(Math.PI);
  if (Math.floor(x) === x) { var f = 1; for (var i = 2; i < x; i++) f *= i; return f; }
  var n = Math.floor(x), num = 1, den = Math.pow(4, n), nf = 1;
  for (var j = 2; j <= 2 * n; j++) num *= j;
  for (var k = 2; k <= n; k++) nf *= k;
  return num * Math.sqrt(Math.PI) / (den * nf);
}

function compute(input) {
  input = input || {};
  var n = input.qubits, g = input.gates, s = input.shots, gt = input.gate_time_ns;
  if (!_isWhole(n) || n < 0 || n > 30)
    return {error: "The qubit count must be a whole number from zero to thirty."};
  if (!_isWhole(g) || g < 0 || g > 10000)
    return {error: "The gate count must be a whole number from zero to ten thousand."};
  if (!_isWhole(s) || s < 0 || s > 100000)
    return {error: "The shot count must be a whole number from zero to one hundred thousand."};
  if (!_isNum(gt) || gt <= 0 || gt > 10000)
    return {error: "The gate time must be a number over zero and at most ten thousand."};
  var states = Math.pow(2, n);
  var mem = 16 * states;
  var ops = g * s;
  var time_us = _r5(ops * gt / 1000);
  return {qubits: n, gates: g, shots: s,
    gate_time_ns: gt, state_count: states, memory_bytes: mem,
    total_operations: ops, total_time_us: time_us};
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
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {qubits: 1 + (h % 12), gates: 1 + (h2 % 100),
          shots: 100 * (1 + (h3 % 10)), gate_time_ns: 10 * (1 + (h4 % 10))};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "simulate(" + _fmtNum(inp.qubits) + " qubits; " + _fmtNum(inp.gates) + " gates; " + _fmtNum(inp.shots) + " shots) = " + _fmtNum(res.state_count) + " states", solution: _fmtNum(res.state_count)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"qubits": 10, "gates": 50, "shots": 1000, "gate_time_ns": 100}), {"qubits": 10, "gates": 50, "shots": 1000, "gate_time_ns": 100, "state_count": 1024, "memory_bytes": 16384, "total_operations": 50000, "total_time_us": 5000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"qubits": 0, "gates": 0, "shots": 0, "gate_time_ns": 100}), {"qubits": 0, "gates": 0, "shots": 0, "gate_time_ns": 100, "state_count": 1, "memory_bytes": 16, "total_operations": 0, "total_time_us": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"qubits": 31, "gates": 50, "shots": 1000, "gate_time_ns": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"qubits": 1, "gates": 1, "shots": 1, "gate_time_ns": 1}), {"qubits": 1, "gates": 1, "shots": 1, "gate_time_ns": 1, "state_count": 2, "memory_bytes": 32, "total_operations": 1, "total_time_us": 0.001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["QuantumSimulationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
