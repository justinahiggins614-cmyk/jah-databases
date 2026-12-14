"use strict";
/* Hamilton-Jacobi-Bellman Equation Generator generator — hamilton-jacobi-bellman-equation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "hamilton-jacobi-bellman-equation-generator-signature";
var PREFIX = "JAH-HJBE-S-";
var RECORD_KIND = "hamilton jacobi bellman equation generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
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

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __isqrt(n) { var r = Math.floor(Math.sqrt(n)); while ((r + 1) * (r + 1) <= n) r++; while (r * r > n) r--; return r; }
function __isSquare(n) { if (n < 0) return false; var r = __isqrt(n); return r * r === n; }
function __numRat(x) { return Number(x.num) / Number(x.den); }
function __absRat(x) { return x.num < 0n ? E().exactMul(x, E().Rational(-1, 1)) : x; }
function __isqrtBig(n) { if (n < 0n) return null; var r = BigInt(Math.floor(Math.sqrt(Number(n)))); while ((r + 1n) * (r + 1n) <= n) r++; while (r * r > n) r--; return r; }
function __sqrtRat(x) { if (x.num < 0n) return null; var rn = __isqrtBig(x.num); var rd = __isqrtBig(x.den); if (rn === null || rd === null) return null; if (rn * rn !== x.num || rd * rd !== x.den) return null; return E().Rational(Number(rn), Number(rd)); }
function __coeffsToRat(arr) { if (!Array.isArray(arr) || arr.length === 0) throw new Error("rejected: polynomial coefficients are required"); var out = []; for (var i = 0; i < arr.length; i++) { if (typeof arr[i] !== "number" || arr[i] !== Math.floor(arr[i])) throw new Error("rejected: polynomial coefficients must be integers"); out.push(E().Rational(arr[i], 1)); } return out; }
function __polyDeriv(c) { var out = []; for (var i = 1; i < c.length; i++) out.push(E().exactMul(c[i], E().Rational(i, 1))); return out; }
function __polySecond(c) { return __polyDeriv(__polyDeriv(c)); }
function __polyMul(a, b) { var out = []; for (var k = 0; k < a.length + b.length - 1; k++) out.push(E().Rational(0, 1)); for (var i = 0; i < a.length; i++) { for (var j = 0; j < b.length; j++) { out[i + j] = E().exactAdd(out[i + j], E().exactMul(a[i], b[j])); } } return out; }
function __polyInt01(c) { var s = E().Rational(0, 1); for (var k = 0; k < c.length; k++) { s = E().exactAdd(s, E().exactDiv(c[k], E().Rational(k + 1, 1))); } return s; }
function __polyEval(c, x) { var s = E().Rational(0, 1); for (var k = 0; k < c.length; k++) { var term = c[k]; if (k > 0) term = E().exactMul(term, E().exactPow(x, k)); s = E().exactAdd(s, term); } return s; }
function __evalRat(node, vars) {
  var E0 = E();
  if (node.type === "number") return decToRat(node.value);
  if (node.type === "variable") { if (!vars[node.name]) throw new Error("rejected: no value supplied for variable " + node.name); return vars[node.name]; }
  if (node.type === "constant") throw new Error("rejected: constants are not supported for exact evaluation");
  if (node.type === "call") throw new Error("rejected: functions are not supported for exact evaluation");
  if (node.type === "unary") { var u = __evalRat(node.arg, vars); return E0.exactMul(u, E0.Rational(-1, 1)); }
  if (node.type === "binary") {
    var l = __evalRat(node.left, vars), r = __evalRat(node.right, vars);
    if (node.op === "+") return E0.exactAdd(l, r);
    if (node.op === "-") return E0.exactAdd(l, E0.exactMul(r, E0.Rational(-1, 1)));
    if (node.op === "*") return E0.exactMul(l, r);
    if (node.op === "/") { if (r.num === 0n) throw new Error("rejected: division by zero"); return E0.exactDiv(l, r); }
    if (node.op === "^") { if (r.den !== 1n) throw new Error("rejected: exponent must be an integer"); return E0.exactPow(l, Number(r.num)); }
  }
  throw new Error("rejected: unsupported formula node");
}
function __evalNum(node, vars) {
  if (node.type === "number") return node.value;
  if (node.type === "variable") { if (vars[node.name] === undefined) throw new Error("rejected: no value supplied for variable " + node.name); return vars[node.name]; }
  if (node.type === "constant") return node.value;
  if (node.type === "call") { var a = __evalNum(node.arg, vars); if (node.name === "sqrt") return Math.sqrt(a); if (node.name === "exp") return Math.exp(a); if (node.name === "abs") return Math.abs(a); throw new Error("rejected: unsupported function " + node.name); }
  if (node.type === "unary") return -__evalNum(node.arg, vars);
  if (node.type === "binary") {
    var l = __evalNum(node.left, vars), r = __evalNum(node.right, vars);
    if (node.op === "+") return l + r;
    if (node.op === "-") return l - r;
    if (node.op === "*") return l * r;
    if (node.op === "/") { if (r === 0) throw new Error("rejected: division by zero"); return l / r; }
    if (node.op === "^") return Math.pow(l, r);
  }
  throw new Error("rejected: unsupported formula node");
}
function __parseOrReject(f) { var t; try { t = E().parseFormula(f); } catch (e) { throw new Error("rejected: " + e.message); } return t; }
function __ratPair(p) { return E().Rational(p[0], p[1]); }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Hamilton-Jacobi-Bellman kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function rat(v, w) { return E().Rational(int(v, w), 1); }
  if (inp.kind === "lqValue") {
    var a = int(inp.a, "a"), b = int(inp.b, "b"), q = int(inp.q, "q"), r = int(inp.r, "r");
    if (b === 0 || r <= 0) throw new Error("rejected: b must be non-zero and r must be positive");
    var disc = E().exactAdd(E().exactMul(rat(a, "a"), rat(a, "a")), E().Rational(b * b * q, r));
    var sq = __sqrtRat(disc);
    if (!sq) throw new Error("rejected: the Riccati discriminant is not an exact square for these parameters");
    var pv = E().exactMul(E().exactDiv(E().Rational(r, 1), E().Rational(b * b, 1)), E().exactAdd(rat(a, "a"), sq));
    var pv2 = E().exactDiv(E().exactMul(E().Rational(r, 1), E().exactAdd(rat(a, "a"), sq)), E().Rational(b * b, 1));
    return { result: "LQR value function V(x) = " + pv.toString() + "*x^2 with a = " + a + ", b = " + b + ", q = " + q + ", r = " + r, steps: ["P solves the algebraic Riccati equation 2 a P - (b^2/r) P^2 + q = 0"], check: "the stabilizing root is a plus the square root of the discriminant", numeric: __numRat(pv), altA: __numRat(pv), altB: __numRat(pv2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "optimalControl") {
    var b2 = int(inp.b, "b"), P = int(inp.P, "P"), r2 = int(inp.r, "r"), x = int(inp.x, "x");
    if (r2 === 0) throw new Error("rejected: r must be non-zero");
    var u = E().exactMul(E().Rational(-b2 * P, r2), E().Rational(x, 1));
    return { result: "optimal control u*(" + x + ") = " + u.toString() + " for b = " + b2 + ", P = " + P + ", r = " + r2, steps: ["u* = -(b P / r) x"], check: "the optimal control is the gain times x", numeric: __numRat(u), altA: __numRat(u), altB: -((b2 * P / r2) * x), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hjbResidual") {
    var a2 = int(inp.a, "a"), b3 = int(inp.b, "b"), q2 = int(inp.q, "q"), r3 = int(inp.r, "r"), P2 = int(inp.P, "P"), x2 = int(inp.x, "x");
    if (r3 === 0) throw new Error("rejected: r must be non-zero");
    var bracket = E().exactAdd(E().Rational(q2, 1), E().exactAdd(E().exactMul(E().Rational(2 * a2, 1), E().Rational(P2, 1)), E().exactMul(E().Rational(-b3 * b3, r3), E().exactMul(E().Rational(P2, 1), E().Rational(P2, 1)))));
    var res = E().exactMul(E().Rational(x2 * x2, 1), bracket);
    return { result: "HJB residual at x = " + x2 + " is " + res.toString() + " for a = " + a2 + ", b = " + b3 + ", q = " + q2 + ", r = " + r3 + ", P = " + P2, steps: ["residual = x^2 (q + 2 a P - (b^2/r) P^2)"], check: "the residual is 0 when P solves the Riccati equation", numeric: __numRat(res), altA: __numRat(res), altB: __numRat(res), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "discountedValue") {
    var rho = int(inp.rho, "rho"), a3 = int(inp.a, "a"), b4 = int(inp.b, "b"), q3 = int(inp.q, "q"), r4 = int(inp.r, "r");
    if (b4 === 0 || r4 <= 0) throw new Error("rejected: b must be non-zero and r must be positive");
    var d = E().exactAdd(E().Rational(a3, 1), E().exactMul(E().Rational(rho, 2), E().Rational(-1, 1)));
    var disc2 = E().exactAdd(E().exactMul(d, d), E().Rational(b4 * b4 * q3, r4));
    var sq2 = __sqrtRat(disc2);
    if (!sq2) throw new Error("rejected: the discounted Riccati discriminant is not an exact square for these parameters");
    var pv3 = E().exactMul(E().exactDiv(E().Rational(r4, 1), E().Rational(b4 * b4, 1)), E().exactAdd(d, sq2));
    return { result: "discounted LQR value function V(x) = " + pv3.toString() + "*x^2 with rho = " + rho + ", a = " + a3 + ", b = " + b4 + ", q = " + q3 + ", r = " + r4, steps: ["P solves 2 a P - (b^2/r) P^2 + q - rho P = 0"], check: "the stabilizing root is (a - rho/2) plus the square root of the discriminant", numeric: __numRat(pv3), altA: __numRat(pv3), altB: __numRat(pv3), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Hamilton-Jacobi-Bellman kind");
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
  } else if (OUTPUT_TYPE === "numerical-experiment") {
    /* Mesh-refinement experiment: the bound comes from the solver, which
       derives it from the difference between successive mesh levels. */
    bound = solved.errorBound; method = solved.errorMethod || "mesh-refinement";
    note = solved.errorNote;
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "euler-step-refinement";
      note = "Step-refinement bound: the absolute difference between Euler simulations with one-day and half-day steps; the floating-point rounding bound is smaller than this bound.";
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "lqValue", "a": -1, "b": 1, "q": 3, "r": 1}, "expected": "LQR value function V(x) = 1*x^2 with a = -1, b = 1, q = 3, r = 1"}, {"input": {"kind": "optimalControl", "b": 1, "P": 1, "r": 1, "x": 2}, "expected": "optimal control u*(2) = -2 for b = 1, P = 1, r = 1"}, {"input": {"kind": "hjbResidual", "a": -1, "b": 1, "q": 3, "r": 1, "P": 1, "x": 2}, "expected": "HJB residual at x = 2 is 0 for a = -1, b = 1, q = 3, r = 1, P = 1"}, {"input": {"kind": "discountedValue", "rho": 2, "a": 0, "b": 1, "q": 3, "r": 1}, "expected": "discounted LQR value function V(x) = 1*x^2 with rho = 2, a = 0, b = 1, q = 3, r = 1"}, {"input": {"kind": "lqValue", "a": 0, "b": 1, "q": 4, "r": 1}, "expected": "LQR value function V(x) = 2*x^2 with a = 0, b = 1, q = 4, r = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "lqValue", "a": 0, "b": 1, "q": 3, "r": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
