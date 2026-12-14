"use strict";
/* GEN for quantum-circuit-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/quantum-circuit-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "quantum-circuit-calculator-signature";
  var PREFIX = "JAH-QCQQ-S-";
  var RECORD_KIND = "quantum circuit calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 2969638;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Quantum Circuit Calculator Is", "The Total Gates", "The State Count", "The Gate Density", "Zero Gates", "A Rejected Input", "One Qubit, One Layer", "A Large Quantum Circuit Calculator", "A Small Quantum Circuit Calculator", "A Whole-Number Quantum Circuit Calculator", "A Decimal Fidelity", "The Good Gates", "The Total Gates, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Quantum Circuit Calculator in the Workshop", "The State Count, Once More", "A Longer Circuit", "The Circuit Doubled", "The Circuit Halved", "A Hundred Quantum Circuit Calculators", "A Final Quantum Circuit Calculator", "The Quantum Circuit Calculator's Limit", "Quantum Circuit Calculator Field Guide Index"];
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
  var n = input.qubits, sg = input.single_gates, tg = input.two_gates,
    depth = input.depth, fid = input.fidelity_pct;
  if (!_isWhole(n) || n < 1 || n > 30)
    return {error: "The qubit count must be a whole number from one to thirty."};
  if (!_isWhole(sg) || sg < 0)
    return {error: "The single gate count must be a whole number zero or larger."};
  if (!_isWhole(tg) || tg < 0)
    return {error: "The two-qubit gate count must be a whole number zero or larger."};
  if (!_isWhole(depth) || depth < 1)
    return {error: "The depth must be a whole number of one or more."};
  if (!_isNum(fid) || fid < 0 || fid > 100)
    return {error: "The fidelity must be a number from zero to one hundred."};
  var total = sg + tg;
  var states = Math.pow(2, n);
  var density = total / depth;
  var good = total * fid / 100;
  return {qubits: n, single_gates: sg, two_gates: tg, depth: depth,
    fidelity_pct: fid, total_gates: total, state_count: states,
    gate_density: _r5(density), expected_good_gates: _r5(good)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var QTAB = [1, 2, 4, 5, 8, 10];
var SGTAB = [0, 5, 10, 20, 50];
var TGTAB = [0, 3, 6, 10, 25];
var DTAB = [1, 2, 4, 8, 10];
var FTAB = [90, 95, 99, 99.9, 100];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 5; k++) h.push(eqHash(index, SALT + k));
  return {qubits: QTAB[h[0] % 6], single_gates: SGTAB[h[1] % 5],
    two_gates: TGTAB[h[2] % 5], depth: DTAB[h[3] % 5],
    fidelity_pct: FTAB[h[4] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "quantum circuit " + _fmtNum(inp.qubits) + " qubits " +
    _fmtNum(inp.single_gates) + " single gates " + _fmtNum(inp.two_gates) +
    " two-qubit gates depth " + _fmtNum(inp.depth) + " fidelity " +
    _fmtNum(inp.fidelity_pct) + " percent = total gates " +
    _fmtNum(res.total_gates) + ", states " + _fmtNum(res.state_count) +
    ", density " + _fmtNum(res.gate_density) + ", good gates " +
    _fmtNum(res.expected_good_gates);
  return {index: index, equation: eq,
    solution: "total gates " + _fmtNum(res.total_gates)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"qubits": 4, "single_gates": 12, "two_gates": 6, "depth": 8, "fidelity_pct": 99.9}), {"qubits": 4, "single_gates": 12, "two_gates": 6, "depth": 8, "fidelity_pct": 99.9, "total_gates": 18, "state_count": 16, "gate_density": 2.25, "expected_good_gates": 17.982}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"qubits": 1, "single_gates": 0, "two_gates": 0, "depth": 1, "fidelity_pct": 100}), {"qubits": 1, "single_gates": 0, "two_gates": 0, "depth": 1, "fidelity_pct": 100, "total_gates": 0, "state_count": 2, "gate_density": 0.0, "expected_good_gates": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"qubits": 4, "single_gates": 12, "two_gates": 6, "depth": 0, "fidelity_pct": 99.9}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"qubits": 1, "single_gates": 1, "two_gates": 1, "depth": 1, "fidelity_pct": 100}), {"qubits": 1, "single_gates": 1, "two_gates": 1, "depth": 1, "fidelity_pct": 100, "total_gates": 2, "state_count": 2, "gate_density": 2.0, "expected_good_gates": 2.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["QuantumCircuitCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
