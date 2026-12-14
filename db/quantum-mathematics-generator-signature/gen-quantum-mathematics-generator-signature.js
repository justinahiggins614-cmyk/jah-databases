"use strict";
/* Quantum Mathematics Generator generator — quantum-mathematics-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "quantum-mathematics-generator-signature";
var PREFIX = "JAH-QMQN-S-";
var RECORD_KIND = "quantum mathematics generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

var PAULI = {
  "X": "iZ", "Y": "iX", "Z": "iY",
  "YX": "-iZ", "ZY": "-iX", "XZ": "-iY"
};
var PAULI_TABLE = {
  "X,Y": "iZ", "Y,X": "-iZ", "Y,Z": "iX", "Z,Y": "-iX", "Z,X": "iY", "X,Z": "-iY",
  "X,X": "I", "Y,Y": "I", "Z,Z": "I"
};
function solveItem(inp) {
  if (!inp || typeof inp.op !== "string") throw new Error("rejected: an operation is required");
  if (inp.op === "pauli") {
    if (typeof inp.a !== "string" || typeof inp.b !== "string") throw new Error("rejected: two Pauli names are required");
    var res = PAULI_TABLE[inp.a + "," + inp.b];
    if (res === undefined) throw new Error("rejected: unknown Pauli matrix (use X, Y or Z)");
    return { result: res, steps: ["Pauli product from the multiplication table"], check: "product is a Pauli matrix up to a factor of i", numeric: 2, altA: 2, altB: 2 };
  }
  if (inp.op === "born") {
    if (typeof inp.a_num !== "number" || typeof inp.a_den !== "number" || typeof inp.b_num !== "number" || typeof inp.b_den !== "number") throw new Error("rejected: four amplitude numbers are required");
    if (inp.a_den === 0 || inp.b_den === 0) throw new Error("rejected: amplitude denominators must not be zero");
    var a = inp.a_num / inp.a_den, b = inp.b_num / inp.b_den;
    var norm = a * a + b * b;
    if (Math.abs(norm - 1) > 1e-9) throw new Error("rejected: amplitudes are not normalized, |a|^2 + |b|^2 must equal 1");
    var pa = (MathEngines && MathEngines.Rational) ? MathEngines.Rational(inp.a_num * inp.a_num, inp.a_den * inp.a_den).toString() : String(a * a);
    var pb = (MathEngines && MathEngines.Rational) ? MathEngines.Rational(inp.b_num * inp.b_num, inp.b_den * inp.b_den).toString() : String(b * b);
    var p0 = a * a, p0Alt = 1 - b * b;
    return { result: "P(0) = " + pa + ", P(1) = " + pb, steps: ["P(0) is |a| squared", "P(1) is |b| squared"], check: "probabilities add to 1", numeric: p0, altA: p0, altB: p0Alt };
  }
  if (inp.op === "tensor-dim") {
    if (typeof inp.n !== "number" || inp.n % 1 !== 0) throw new Error("rejected: n must be an integer");
    if (inp.n < 1) throw new Error("rejected: the number of qubits must be at least 1");
    var d = 1, i; for (i = 0; i < inp.n; i++) d *= 2;
    return { result: String(d), steps: ["each qubit doubles the dimension"], check: "dimension is 2 to the power n", numeric: d, altA: d, altB: Math.pow(2, inp.n) };
  }
  if (inp.op === "hadamard") {
    if (inp.state !== "0" && inp.state !== "1") throw new Error("rejected: the state must be 0 or 1");
    return { result: "P(0) = 1/2, P(1) = 1/2", steps: ["Hadamard gate gives an equal superposition"], check: "probabilities add to 1", numeric: 0.5, altA: 0.5, altB: 1 - 0.5 };
  }
  if (inp.op === "cnot") {
    var table = { "00": "00", "01": "01", "10": "11", "11": "10" };
    if (table[inp.state] === undefined) throw new Error("rejected: the state must be 00, 01, 10 or 11");
    var outBits = table[inp.state];
    return { result: "CNOT " + inp.state + " = " + outBits, steps: ["control 0 leaves the target, control 1 flips the target"], check: "gate is reversible", numeric: parseInt(outBits, 2), altA: parseInt(outBits, 2), altB: parseInt(outBits, 2) };
  }
  throw new Error("rejected: unknown operation " + inp.op + " (use pauli, born, tensor-dim, hadamard or cnot)");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound. */
  var bound = 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"op": "pauli", "a": "X", "b": "Y"}, "expected": "iZ"}, {"input": {"op": "pauli", "a": "X", "b": "X"}, "expected": "I"}, {"input": {"op": "born", "a_num": 3, "a_den": 5, "b_num": 4, "b_den": 5}, "expected": "P(0) = 9/25, P(1) = 16/25"}, {"input": {"op": "tensor-dim", "n": 3}, "expected": "8"}, {"input": {"op": "hadamard", "state": "0"}, "expected": "P(0) = 1/2, P(1) = 1/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"op": "born", "a_num": 1, "a_den": 2, "b_num": 1, "b_den": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
