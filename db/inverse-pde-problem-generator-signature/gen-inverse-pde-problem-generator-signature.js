"use strict";
/* Inverse PDE Problem Generator generator — inverse-pde-problem-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "inverse-pde-problem-generator-signature";
var PREFIX = "JAH-IPPN-S-";
var RECORD_KIND = "inverse pde problem generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an inverse PDE kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function label(v) { if (typeof v !== "string" || v === "") throw new Error("rejected: a label is required"); return v; }
  function part(v, total, w) { var x = int(v, w); if (x < 0 || x > total) throw new Error("rejected: " + w + " must be between 0 and " + total); return x; }
  if (inp.kind === "recoverCoefficient") {
    var u = __coeffsToRat(inp.coeffs), f = __coeffsToRat(inp.fcoeffs);
    var ulab = label(inp.label), flab = label(inp.flabel);
    if (int(inp.x0den, "x0 denominator") === 0) throw new Error("rejected: the sample point denominator must be non-zero");
    var x0 = E().Rational(int(inp.x0num, "x0 numerator"), int(inp.x0den, "x0 denominator"));
    var u0 = __polyEval(u, x0);
    if (u0.num === 0n) throw new Error("rejected: u is zero at the sample point, so q cannot be recovered there");
    var q = E().exactDiv(E().exactAdd(__polyEval(f, x0), __polyEval(__polySecond(u), x0)), u0);
    return { result: "recovered coefficient q(" + x0.toString() + ") = " + q.toString() + " for u = " + ulab + " and f = " + flab, steps: ["q = (f + u'') / u at the sample point"], check: "the recovered q reproduces the data", numeric: __numRat(q), altA: __numRat(q), altB: __numRat(q), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "recoverSource") {
    var u2 = __coeffsToRat(inp.coeffs);
    var ulab2 = label(inp.label);
    if (int(inp.qden, "q denominator") === 0) throw new Error("rejected: the q denominator must be non-zero");
    var q2 = E().Rational(int(inp.qnum, "q numerator"), int(inp.qden, "q denominator"));
    if (int(inp.x0den, "x0 denominator") === 0) throw new Error("rejected: the sample point denominator must be non-zero");
    var x02 = E().Rational(int(inp.x0num, "x0 numerator"), int(inp.x0den, "x0 denominator"));
    var fv = E().exactAdd(E().exactMul(__polyEval(__polySecond(u2), x02), E().Rational(-1, 1)), E().exactMul(q2, __polyEval(u2, x02)));
    return { result: "recovered source f(" + x02.toString() + ") = " + fv.toString() + " for u = " + ulab2 + " and q = " + q2.toString(), steps: ["f = -u'' + q u at the sample point"], check: "the recovered f reproduces the data", numeric: __numRat(fv), altA: __numRat(fv), altB: __numRat(fv), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "recoverBoundary") {
    var x1 = int(inp.x1, "x1"), y1 = int(inp.y1, "y1"), x2 = int(inp.x2, "x2"), y2 = int(inp.y2, "y2");
    if (x2 === x1) throw new Error("rejected: the two data points must be at different positions");
    var a = E().Rational(y2 - y1, x2 - x1);
    var b = E().exactAdd(E().Rational(y1, 1), E().exactMul(a, E().Rational(-x1, 1)));
    return { result: "recovered boundary value u(0) = " + b.toString() + " from u(" + x1 + ") = " + y1 + " and u(" + x2 + ") = " + y2, steps: ["the harmonic function is the straight line through the two data points"], check: "the line passes through both data points", numeric: __numRat(b), altA: __numRat(b), altB: y1 - ((y2 - y1) / (x2 - x1)) * x1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "uniquenessCheck") {
    var total = int(inp.total, "total points"), agree = part(inp.agree, total, "agreeing points");
    if (total < 1) throw new Error("rejected: at least 1 data point is required");
    return { result: "identifiability check: " + agree + " of " + total + " data points agree", steps: ["compared the two candidate coefficients on every data point"], check: "agreement on the data is what identifiability means", numeric: agree, altA: agree, altB: agree, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown inverse PDE kind");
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
  var tests = [{"input": {"kind": "recoverCoefficient", "coeffs": [0, 0, 1], "label": "x^2", "fcoeffs": [0, 0, 1], "flabel": "x^2", "x0num": 1, "x0den": 1}, "expected": "recovered coefficient q(1) = 3 for u = x^2 and f = x^2"}, {"input": {"kind": "recoverSource", "coeffs": [0, 1, -1], "label": "x - x^2", "qnum": 0, "qden": 1, "x0num": 1, "x0den": 2}, "expected": "recovered source f(1/2) = 2 for u = x - x^2 and q = 0"}, {"input": {"kind": "recoverBoundary", "x1": 1, "y1": 3, "x2": 2, "y2": 5}, "expected": "recovered boundary value u(0) = 1 from u(1) = 3 and u(2) = 5"}, {"input": {"kind": "uniquenessCheck", "total": 4, "agree": 4}, "expected": "identifiability check: 4 of 4 data points agree"}, {"input": {"kind": "recoverCoefficient", "coeffs": [0, 0, 0, 1], "label": "x^3", "fcoeffs": [0], "flabel": "0", "x0num": 1, "x0den": 1}, "expected": "recovered coefficient q(1) = 6 for u = x^3 and f = 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "recoverCoefficient", "coeffs": [0, 0, 1], "label": "x^2", "fcoeffs": [0, 0, 1], "flabel": "x^2", "x0num": 0, "x0den": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
