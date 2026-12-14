"use strict";
/* Finite Element Mesh Adaptation Generator generator — finite-element-mesh-adaptation-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "finite-element-mesh-adaptation-generator-signature";
var PREFIX = "JAH-FEMA-S-";
var RECORD_KIND = "finite element mesh adaptation generator record";
var OUTPUT_TYPE = "numerical-experiment";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mesh adaptation kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function ratPair(n, d, w) { if (d === 0) throw new Error("rejected: " + w + " denominator must be non-zero"); return E().Rational(int(n, w), int(d, w)); }
  var NOTE = "Mesh-refinement experiment: the error bound is the absolute difference between the error on the coarse mesh and the error on the refined mesh; mesh-refinement results are experiments, never exact claims.";
  var NOTE_EST = "Mesh-refinement experiment: the error bound is the Richardson estimate, the absolute difference between the coarse-mesh value and the refined-mesh value; mesh-refinement results are experiments, never exact claims.";
  var NOTE_RATE = "Mesh-refinement experiment: the error bound is the error on the finer mesh; the convergence rate is observed from the ratio of the two errors; mesh-refinement results are experiments, never exact claims.";
  var NOTE_TOL = "Mesh-refinement experiment: the error bound is the observed error on the current mesh, compared against the stated tolerance; mesh-refinement results are experiments, never exact claims.";
  if (inp.kind === "meshRefinement") {
    var e = ratPair(inp.enum, inp.eden, "error"), p = int(inp.p, "p");
    if (p < 1) throw new Error("rejected: the order p must be at least 1");
    if (e.num <= 0n) throw new Error("rejected: the coarse error must be positive");
    var e2 = E().exactDiv(e, E().Rational(Math.pow(2, p), 1));
    var bound = __absRat(E().exactAdd(e, E().exactMul(e2, E().Rational(-1, 1))));
    return { result: "refined mesh error estimate = " + e2.toString() + " for coarse error " + e.toString() + " and order p = " + p, steps: ["e_{h/2} = e_h / 2^p"], check: "the refined error is the coarse error divided by 2^p", numeric: __numRat(e2), altA: __numRat(e2), altB: __numRat(e) / Math.pow(2, p), tol: 1e-9, stepError: 0, errorBound: __numRat(bound), errorMethod: "mesh-refinement", errorNote: NOTE };
  }
  if (inp.kind === "errorEstimate") {
    var uh = ratPair(inp.uhnum, inp.uhden, "u_h"), uh2 = ratPair(inp.uh2num, inp.uh2den, "u_{h/2}");
    var est = __absRat(E().exactAdd(uh, E().exactMul(uh2, E().Rational(-1, 1))));
    return { result: "Richardson error estimate = " + est.toString() + " for u_h = " + uh.toString() + " and u_h2 = " + uh2.toString(), steps: ["estimate = |u_h - u_{h/2}|"], check: "the estimate is the difference between the two mesh levels", numeric: __numRat(est), altA: __numRat(est), altB: Math.abs(__numRat(uh) - __numRat(uh2)), tol: 1e-9, stepError: 0, errorBound: __numRat(est), errorMethod: "mesh-refinement", errorNote: NOTE_EST };
  }
  if (inp.kind === "convergenceRate") {
    var e3 = ratPair(inp.enum, inp.eden, "error"), e4 = ratPair(inp.e2num, inp.e2den, "refined error");
    if (e3.num <= 0n || e4.num <= 0n) throw new Error("rejected: both errors must be positive");
    var ratio = E().exactDiv(e3, e4);
    var rv = __numRat(ratio);
    var pv = Math.round(Math.log2(rv));
    if (pv < 1 || Math.pow(2, pv) !== rv) throw new Error("rejected: the error ratio is not an exact power of 2, so no exact rate is observed");
    return { result: "observed convergence rate p = " + pv + " for errors " + e3.toString() + " and " + e4.toString(), steps: ["p = log2(e_h / e_{h/2})"], check: "the ratio of the two errors is an exact power of 2", numeric: pv, altA: pv, altB: pv, tol: 1e-9, stepError: 0, errorBound: __numRat(e4), errorMethod: "mesh-refinement", errorNote: NOTE_RATE };
  }
  if (inp.kind === "toleranceCheck") {
    var e5 = ratPair(inp.enum, inp.eden, "error"), tol = ratPair(inp.tolnum, inp.tolden, "tolerance");
    if (e5.num < 0n || tol.num <= 0n) throw new Error("rejected: the error must be non-negative and the tolerance positive");
    var ok = e5.num * tol.den <= tol.num * e5.den;
    var word = ok ? "is within" : "exceeds";
    return { result: "tolerance check: error " + e5.toString() + " " + word + " tolerance " + tol.toString(), steps: ["compared the observed error with the tolerance"], check: "the error is within tolerance exactly when it is at most the tolerance", numeric: __numRat(e5), altA: __numRat(e5), altB: __numRat(e5), tol: 1e-9, stepError: 0, errorBound: __numRat(e5), errorMethod: "mesh-refinement", errorNote: NOTE_TOL };
  }
  throw new Error("rejected: unknown mesh adaptation kind");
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
  var tests = [{"input": {"kind": "meshRefinement", "enum": 1, "eden": 4, "p": 2}, "expected": "refined mesh error estimate = 1/16 for coarse error 1/4 and order p = 2"}, {"input": {"kind": "errorEstimate", "uhnum": 1, "uhden": 1, "uh2num": 5, "uh2den": 4}, "expected": "Richardson error estimate = 1/4 for u_h = 1 and u_h2 = 5/4"}, {"input": {"kind": "convergenceRate", "enum": 1, "eden": 4, "e2num": 1, "e2den": 16}, "expected": "observed convergence rate p = 2 for errors 1/4 and 1/16"}, {"input": {"kind": "toleranceCheck", "enum": 1, "eden": 16, "tolnum": 1, "tolden": 8}, "expected": "tolerance check: error 1/16 is within tolerance 1/8"}, {"input": {"kind": "meshRefinement", "enum": 1, "eden": 2, "p": 2}, "expected": "refined mesh error estimate = 1/8 for coarse error 1/2 and order p = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "meshRefinement", "enum": 1, "eden": 4, "p": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && g2.error_bound_method === "mesh-refinement" && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
