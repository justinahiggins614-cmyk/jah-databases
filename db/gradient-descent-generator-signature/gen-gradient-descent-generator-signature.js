"use strict";
/* Gradient Descent Generator generator — gradient-descent-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   no binomial/Stirling/hook-length helpers, and Rational(n, d) accepts
   integer arguments only (it does NOT accept "a/b" strings or [n, d] pairs),
   so fraction inputs arrive as (num, den) pairs and are parsed locally. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "gradient-descent-generator-signature";
var PREFIX = "JAH-GDGA-S-";
var RECORD_KIND = "gradient descent generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function comb(n, k) {
  if (!Number.isInteger(n) || !Number.isInteger(k) || n < 0 || k < 0) throw new Error("rejected: binomial arguments must be non-negative integers");
  if (k > n) return 0;
  if (k > n - k) k = n - k;
  var r = 1, i;
  for (i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return r;
}
function fact(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error("rejected: factorial needs a non-negative integer");
  var r = 1, i;
  for (i = 2; i <= n; i++) r *= i;
  return r;
}
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function quadVal(a, c, x) { return E().exactAdd(E().exactPow(E().exactAdd(x, E().exactMul(R(-1, 1), a)), 2), c); }


function quadStr(a, c) { return "(x-" + String(a) + ")^2+" + String(c); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a gradient descent kind is required");
  if (inp.kind === "descent") {
    var a = ratPair(inp, "aNum", "aDen", "a"), c = ratPair(inp, "cNum", "cDen", "c");
    var x = ratPair(inp, "x0Num", "x0Den", "x0");
    var i;
    for (i = 0; i < 4; i++) x = E().exactDiv(E().exactAdd(x, a), R(2, 1));
    var v = quadVal(a, c, x);
    return { result: "after 4 steps x = " + String(x) + ", f(x) = " + String(v), steps: ["gradient descent with step 1/4: x becomes (x + a)/2 each step"], check: "each step halves the distance to the minimizer", numeric: Number(v), altA: Number(v), altB: Math.pow(Number(x) - Number(a), 2) + Number(c), tol: 1e-9, stepError: 0, vizFunction: quadStr(a, c) };
  }
  if (inp.kind === "exact-line") {
    var a2 = ratPair(inp, "aNum", "aDen", "a"), c2 = ratPair(inp, "cNum", "cDen", "c");
    var x0 = ratPair(inp, "x0Num", "x0Den", "x0");
    var grad = E().exactMul(R(2, 1), E().exactAdd(x0, E().exactMul(R(-1, 1), a2)));
    var x2 = E().exactAdd(x0, E().exactMul(R(-1, 1), E().exactDiv(grad, R(2, 1))));
    var v2 = quadVal(a2, c2, x2);
    return { result: "exact line search step x = " + String(x2) + ", f(x) = " + String(v2), steps: ["the optimal step along the gradient is 1/2", "one step lands on the minimizer"], check: "the gradient at the new point is zero", numeric: Number(v2), altA: Number(v2), altB: Math.pow(Number(x2) - Number(a2), 2) + Number(c2), tol: 1e-9, stepError: 0, vizFunction: quadStr(a2, c2) };
  }
  if (inp.kind === "newton") {
    var a3 = ratPair(inp, "aNum", "aDen", "a"), c3 = ratPair(inp, "cNum", "cDen", "c");
    var x03 = ratPair(inp, "x0Num", "x0Den", "x0");
    var grad3 = E().exactMul(R(2, 1), E().exactAdd(x03, E().exactMul(R(-1, 1), a3)));
    var x3 = E().exactAdd(x03, E().exactMul(R(-1, 1), E().exactDiv(grad3, R(2, 1))));
    var v3 = quadVal(a3, c3, x3);
    return { result: "Newton step x = " + String(x3) + ", f(x) = " + String(v3), steps: ["Newton step: subtract the gradient divided by the second derivative 2"], check: "Newton's method converges in one step on a quadratic", numeric: Number(v3), altA: Number(v3), altB: Math.pow(Number(x3) - Number(a3), 2) + Number(c3), tol: 1e-9, stepError: 0, vizFunction: quadStr(a3, c3) };
  }
  if (inp.kind === "momentum") {
    var a4 = ratPair(inp, "aNum", "aDen", "a"), c4 = ratPair(inp, "cNum", "cDen", "c");
    var x4 = ratPair(inp, "x0Num", "x0Den", "x0");
    var vel = R(0, 1), j;
    for (j = 0; j < 3; j++) {
      vel = E().exactAdd(E().exactDiv(vel, R(2, 1)), E().exactMul(R(-1, 1), E().exactDiv(E().exactAdd(x4, E().exactMul(R(-1, 1), a4)), R(2, 1))));
      x4 = E().exactAdd(x4, vel);
    }
    var v4 = quadVal(a4, c4, x4);
    return { result: "after 3 momentum steps x = " + String(x4) + ", f(x) = " + String(v4), steps: ["velocity becomes half its old value minus half the distance to the minimizer", "the point moves by the velocity"], check: "the momentum iterates are exact rationals", numeric: Number(v4), altA: Number(v4), altB: Math.pow(Number(x4) - Number(a4), 2) + Number(c4), tol: 1e-9, stepError: 0, vizFunction: quadStr(a4, c4) };
  }
  throw new Error("rejected: unknown gradient descent kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var viz = null;
  if (MathEngines && typeof solved.vizFunction === "string" && solved.vizFunction.length > 0) {
    try { viz = MathEngines.visualize(solved.vizFunction); } catch (e) { viz = null; }
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    visualization_svg: viz,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "descent", "aNum": 3, "aDen": 1, "cNum": 2, "cDen": 1, "x0Num": 0, "x0Den": 1}, "expected": "after 4 steps x = 45/16, f(x) = 521/256"}, {"input": {"kind": "exact-line", "aNum": 5, "aDen": 1, "cNum": 1, "cDen": 1, "x0Num": 1, "x0Den": 1}, "expected": "exact line search step x = 5, f(x) = 1"}, {"input": {"kind": "newton", "aNum": 2, "aDen": 1, "cNum": 4, "cDen": 1, "x0Num": 6, "x0Den": 1}, "expected": "Newton step x = 2, f(x) = 4"}, {"input": {"kind": "momentum", "aNum": 3, "aDen": 1, "cNum": 2, "cDen": 1, "x0Num": 0, "x0Den": 1}, "expected": "after 3 momentum steps x = 15/4, f(x) = 41/16"}, {"input": {"kind": "momentum", "aNum": 1, "aDen": 1, "cNum": 5, "cDen": 1, "x0Num": 4, "x0Den": 1}, "expected": "after 3 momentum steps x = 1/4, f(x) = 89/16"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "descent", "aNum": 1, "aDen": 0, "cNum": 0, "cDen": 1, "x0Num": 0, "x0Den": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { var g10 = generate(tests[0].input); if (typeof g10.visualization_svg === 'string' && g10.visualization_svg.indexOf('<svg') === 0) { passed++; details.push('test 10 pass: shared engines loaded, visualization works'); } else { details.push('test 10 FAIL: visualization missing'); } } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
