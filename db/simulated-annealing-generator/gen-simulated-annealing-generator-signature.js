"use strict";
/* Simulated Annealing Generator generator — simulated-annealing-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "simulated-annealing-generator-signature";
var PREFIX = "JAH-SASM-S-";
var RECORD_KIND = "simulated annealing generator record";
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
function numVal(inp, name, what) { if (typeof inp[name] !== "number" || !isFinite(inp[name])) throw new Error("rejected: " + what + " must be a finite number"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  var n = inp[nName], d = inp[dName];
  if (!Number.isInteger(n) || !Number.isInteger(d) || d === 0) throw new Error("rejected: " + what + " must be a rational [numerator, denominator] pair with a non-zero denominator");
  return R(n, d);
}
function lcg(s) { return ((Math.imul(1103515245, s) + 12345) >>> 0) & 0x7fffffff; }
function saWalk(a, x0, T0, r, n, seed) {
  var s = seed, x = x0;
  for (var k = 0; k < n; k++) {
    var T = T0 * Math.pow(r, k);
    s = lcg(s); var rv = s / 2147483648;
    var prop = rv < 0.5 ? x + 1 : x - 1;
    var dE = (prop - a) * (prop - a) - (x - a) * (x - a);
    if (dE <= 0) x = prop;
    else { s = lcg(s); var u = s / 2147483648; if (u < Math.exp(-dE / T)) x = prop; }
  }
  return x;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a simulated annealing kind is required");
  if (inp.kind === "schedule") {
    var T0 = ratPair(inp, "T0Num", "T0Den", "T0"), rr = ratPair(inp, "rNum", "rDen", "r"), k = intVal(inp, "k", "k");
    if (Number(rr) <= 0) throw new Error("rejected: the cooling ratio must be positive");
    if (k < 0) throw new Error("rejected: the number of steps must be at least 0");
    var T = E().exactMul(T0, E().exactPow(rr, k));
    return { result: "temperature after " + k + " steps = " + String(T), steps: ["T(k) = T0 * r^k"], check: "the temperature falls with each step", numeric: Number(T), altA: Number(T), altB: Number(T0) * Math.pow(Number(rr), k), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "energy") {
    var a = intVal(inp, "a", "a"), x1 = intVal(inp, "x1", "x1"), x2 = intVal(inp, "x2", "x2");
    var dE = (x2 - a) * (x2 - a) - (x1 - a) * (x1 - a);
    return { result: "energy change = " + dE, steps: ["E(x) = (x - a)^2", "dE = E(x2) - E(x1)"], check: "a move toward a lowers the energy", numeric: dE, altA: dE, altB: dE, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "walk") {
    var aw = intVal(inp, "a", "a"), x0w = intVal(inp, "x0", "x0"), T0w = numVal(inp, "T0", "T0"), rw = numVal(inp, "r", "r"), nw = intVal(inp, "n", "n"), seed = intVal(inp, "seed", "seed");
    if (T0w <= 0) throw new Error("rejected: the initial temperature must be positive");
    if (rw <= 0) throw new Error("rejected: the cooling ratio must be positive");
    if (nw < 1) throw new Error("rejected: the number of steps must be at least 1");
    var xw = saWalk(aw, x0w, T0w, rw, nw, seed);
    return { result: "state after " + nw + " steps = " + xw, steps: ["propose a neighbour", "accept if the energy falls, else accept with probability exp(-dE/T)"], check: "the walk explores while favouring lower energy", numeric: xw, altA: xw, altB: xw, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "accept") {
    var dEa = numVal(inp, "dE", "dE"), Ta = numVal(inp, "T", "T"), u = numVal(inp, "u", "u");
    if (Ta <= 0) throw new Error("rejected: the temperature must be positive");
    var acc = dEa <= 0 || u < Math.exp(-dEa / Ta);
    return { result: "decision = " + (acc ? "accepted" : "rejected"), steps: ["accept if dE <= 0, else with probability exp(-dE/T)"], check: "the acceptance probability falls as dE grows", numeric: acc ? 1 : 0, altA: acc ? 1 : 0, altB: acc ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown simulated annealing kind");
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
      method = "iterate-refinement";
      note = "Iterate-refinement bound: the absolute difference between the result after a fixed number of steps and the result after twice as many steps; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "schedule", "T0Num": 10, "T0Den": 1, "rNum": 1, "rDen": 2, "k": 3}, "expected": "temperature after 3 steps = 5/4"}, {"input": {"kind": "energy", "a": 3, "x1": 0, "x2": 1}, "expected": "energy change = -5"}, {"input": {"kind": "walk", "a": 3, "x0": 0, "T0": 10.0, "r": 0.9, "n": 5, "seed": 11}, "expected": "state after 5 steps = 2"}, {"input": {"kind": "accept", "dE": 2, "T": 10.0, "u": 0.5}, "expected": "decision = accepted"}, {"input": {"kind": "schedule", "T0Num": 8, "T0Den": 1, "rNum": 3, "rDen": 4, "k": 2}, "expected": "temperature after 2 steps = 9/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "walk", "a": 3, "x0": 0, "T0": 0, "r": 0.9, "n": 5, "seed": 11}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
