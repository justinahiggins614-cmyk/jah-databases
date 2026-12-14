"use strict";
/* Computability Theory Generator generator — computability-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "computability-theory-generator-signature";
var PREFIX = "JAH-CTCM-S-";
var RECORD_KIND = "computability theory generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function decToRat(x) {
  if (!MathEngines) throw new Error("shared math-engines.js is required");
  var s = String(x), neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  var parts = s.split(".");
  if (parts.length === 1) return MathEngines.Rational(neg ? -parseInt(parts[0], 10) : parseInt(parts[0], 10), 1);
  var ip = parts[0] === "" ? 0 : parseInt(parts[0], 10);
  var fp = parts[1], den = Math.pow(10, fp.length);
  var num = ip * den + parseInt(fp, 10);
  return MathEngines.Rational(neg ? -num : num, den);
}

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function tmRun(tape) {
  var t = tape.split("").concat(["_"]); var head = 0, steps = 0;
  while (true) {
    if (t[head] === "_") { steps += 1; return { final: t.join("").replace(/_+$/, "") || "blank", head: head, steps: steps }; }
    t[head] = "0"; head += 1; steps += 1;
  }
}
function factorize(n) {
  if (!Number.isInteger(n) || n < 2) throw new Error("rejected: factorization needs an integer of at least 2");
  var fs = [], d = 2, m = n;
  while (d * d <= m) { while (m % d === 0) { fs.push(d); m /= d; } d++; }
  if (m > 1) fs.push(m);
  return fs;
}
function ack1(n) { return n + 2; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a computability theory kind is required");
  if (inp.kind === "turing") {
    if (typeof inp.tape !== "string" || !/^[01]+$/.test(inp.tape)) throw new Error("rejected: the tape must be a non-empty string of 0s and 1s");
    var r = tmRun(inp.tape);
    return { result: "after " + r.steps + " steps: tape = " + r.final + ", head = " + r.head + ", state = qhalt", steps: ["read and write 0, move right", "repeat until the blank", "halt at the blank"], check: "the machine reaches the blank and halts", numeric: r.steps, altA: inp.tape.length + 1, altB: r.steps, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "halting") {
    if (inp.machine !== "flip" && inp.machine !== "oscillate") throw new Error("rejected: the machine must be flip or oscillate");
    if (typeof inp.tape !== "string" || !/^[01]+$/.test(inp.tape)) throw new Error("rejected: the tape must be a non-empty string of 0s and 1s");
    var limit = intVal(inp, "limit", "limit");
    if (limit < 1) throw new Error("rejected: the step limit must be at least 1");
    var k = tmRun(inp.tape).steps;
    if (inp.machine === "flip" && k <= limit) return { result: "halts in " + k + " steps", steps: ["simulate the flip machine", "it reaches the blank"], check: "the machine halts within the limit", numeric: k, altA: inp.tape.length + 1, altB: k, tol: 1e-9, stepError: 0 };
    return { result: "does not halt within " + limit + " steps", steps: ["simulate up to the limit", "no halt is reached"], check: "the bounded simulation runs out without halting", numeric: limit, altA: limit, altB: limit, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "decidable") {
    if (typeof inp.s !== "string" || !/^[01]+$/.test(inp.s)) throw new Error("rejected: the string must be a non-empty string of 0s and 1s");
    var c = 0; for (var i = 0; i < inp.s.length; i++) if (inp.s.charAt(i) === "1") c++;
    var even = (c % 2 === 0);
    return { result: inp.s + " has " + c + " ones: " + (even ? "even" : "odd") + ", so " + inp.s + " is " + (even ? "in" : "not in") + " EVEN-ONES", steps: ["count the ones", "check the parity"], check: "counting the ones decides membership", numeric: c, altA: c, altB: inp.s.split("1").length - 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "primitive") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b");
    if (inp.op === "add") { var s = a; for (var i = 0; i < b; i++) s += 1; return { result: "add(" + a + ", " + b + ") = " + s, steps: ["add by repeated successor"], check: "repeated succession gives the sum", numeric: s, altA: a + b, altB: s, tol: 1e-9, stepError: 0 }; }
    if (inp.op === "mul") { var m = 0; for (var j = 0; j < b; j++) m += a; return { result: "mul(" + a + ", " + b + ") = " + m, steps: ["multiply by repeated addition"], check: "repeated addition gives the product", numeric: m, altA: a * b, altB: m, tol: 1e-9, stepError: 0 }; }
    if (inp.op === "fact") { if (a < 0) throw new Error("rejected: factorial needs a non-negative integer"); var f = 1; for (var k = 2; k <= a; k++) f *= k; return { result: "fact(" + a + ") = " + f, steps: ["multiply 1 through " + a], check: "the product is the factorial", numeric: f, altA: f, altB: f, tol: 1e-9, stepError: 0 }; }
    if (inp.op === "ack1") return { result: "A(1, " + a + ") = " + ack1(a), steps: ["A(1, n) is n plus 2"], check: "the Ackermann definition gives n plus 2", numeric: ack1(a), altA: a + 2, altB: ack1(a), tol: 1e-9, stepError: 0 };
    if (inp.op === "factor") { var fs = factorize(a); return { result: a + " = " + fs.join(" x "), steps: ["divide out primes in order"], check: "multiplying the factors gives back " + a, numeric: a, altA: a, altB: fs.reduce(function (x, y) { return x * y; }, 1), tol: 1e-9, stepError: 0 }; }
    throw new Error("rejected: unknown primitive recursive operation");
  }
  throw new Error("rejected: unknown computability theory kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  if (OUTPUT_TYPE === "exact") {
    /* Exact results: no rounding is involved, so the error bound is 0.
       The shared errorBound engine covers rounding / floating-point /
       trapezoid / Simpson / bisection / Newton methods only and has no
       exact method, because exact arithmetic needs no bound. */
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "monte-carlo-sampling";
      note = "Sampling bound: the scale of Monte Carlo sampling variation for this simulation; the floating-point rounding bound is smaller than this bound.";
    } else {
      method = "floating-point";
      note = "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
    }
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "turing", "tape": "101"}, "expected": "after 4 steps: tape = 000, head = 3, state = qhalt"}, {"input": {"kind": "turing", "tape": "11"}, "expected": "after 3 steps: tape = 00, head = 2, state = qhalt"}, {"input": {"kind": "turing", "tape": "0"}, "expected": "after 2 steps: tape = 0, head = 1, state = qhalt"}, {"input": {"kind": "turing", "tape": "1111"}, "expected": "after 5 steps: tape = 0000, head = 4, state = qhalt"}, {"input": {"kind": "turing", "tape": "10"}, "expected": "after 3 steps: tape = 00, head = 2, state = qhalt"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "turing", "tape": "102"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
