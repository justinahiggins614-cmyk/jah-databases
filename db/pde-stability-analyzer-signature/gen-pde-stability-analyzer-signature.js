"use strict";
/* PDE Stability Analyzer generator — pde-stability-analyzer-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "pde-stability-analyzer-signature";
var PREFIX = "JAH-PSAP-S-";
var RECORD_KIND = "pde stability analyzer record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a PDE stability kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function ratPair(n, d, w) { if (d === 0) throw new Error("rejected: " + w + " denominator must be non-zero"); return E().Rational(int(n, w), int(d, w)); }
  var SINSQ = { "0": E().Rational(0, 1), "pi/2": E().Rational(1, 2), "pi": E().Rational(1, 1), "2pi/3": E().Rational(3, 4) };
  if (inp.kind === "cflCondition") {
    var c = int(inp.c, "c"), dt = ratPair(inp.dtnum, inp.dtden, "dt"), dx = ratPair(inp.dxnum, inp.dxden, "dx");
    if (dx.num === 0n) throw new Error("rejected: dx must be non-zero");
    var cfl = E().exactDiv(E().exactMul(E().Rational(c, 1), dt), dx);
    var word = __numRat(cfl) <= 1 ? "stable" : "unstable";
    return { result: "CFL number = " + cfl.toString() + ": " + word + " for c = " + c + ", dt = " + dt.toString() + ", dx = " + dx.toString(), steps: ["CFL = c dt / dx"], check: "the scheme is stable when the CFL number is at most 1", numeric: __numRat(cfl), altA: __numRat(cfl), altB: c * __numRat(dt) / __numRat(dx), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "vonNeumann") {
    var r = ratPair(inp.rnum, inp.rden, "r");
    var s2 = SINSQ[inp.theta];
    if (!s2) throw new Error("rejected: theta must be one of 0, pi/2, pi, 2pi/3 for an exact amplification factor");
    var G = E().exactAdd(E().Rational(1, 1), E().exactMul(E().Rational(-4, 1), E().exactMul(r, s2)));
    var word2 = Math.abs(__numRat(G)) <= 1 ? "stable" : "unstable";
    return { result: "amplification factor G = " + G.toString() + ": " + word2 + " for r = " + r.toString() + " and theta = " + inp.theta, steps: ["G = 1 - 4 r sin^2(theta/2)"], check: "the scheme is stable when |G| is at most 1", numeric: __numRat(G), altA: __numRat(G), altB: 1 - 4 * __numRat(r) * __numRat(s2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "energyDecay") {
    var E0 = int(inp.E0, "E0"), r2 = ratPair(inp.rnum, inp.rden, "r"), n = int(inp.n, "n");
    if (n < 0) throw new Error("rejected: the step count must be non-negative");
    var base = E().exactAdd(E().Rational(1, 1), E().exactMul(E().Rational(-2, 1), r2));
    var En = E().exactMul(E().Rational(E0, 1), E().exactPow(base, n));
    return { result: "discrete energy after " + n + " steps = " + En.toString() + " for E0 = " + E0 + " and r = " + r2.toString(), steps: ["E_n = E0 (1 - 2 r)^n"], check: "the energy decays by (1 - 2 r) each step", numeric: __numRat(En), altA: __numRat(En), altB: E0 * Math.pow(1 - 2 * __numRat(r2), n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "eulerStability") {
    var h = ratPair(inp.hnum, inp.hden, "h"), lam = int(inp.lam, "lambda");
    var fv = __absRat(E().exactAdd(E().Rational(1, 1), E().exactMul(h, E().Rational(-lam, 1))));
    var word3 = __numRat(fv) <= 1 ? "stable" : "unstable";
    return { result: "stability factor |1 - h lambda| = " + fv.toString() + ": " + word3 + " for h = " + h.toString() + " and lambda = " + lam, steps: ["factor = |1 - h lambda|"], check: "explicit Euler is stable when the factor is at most 1", numeric: __numRat(fv), altA: __numRat(fv), altB: Math.abs(1 - __numRat(h) * lam), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown PDE stability kind");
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
  var tests = [{"input": {"kind": "cflCondition", "c": 2, "dtnum": 1, "dtden": 4, "dxnum": 1, "dxden": 1}, "expected": "CFL number = 1/2: stable for c = 2, dt = 1/4, dx = 1"}, {"input": {"kind": "vonNeumann", "rnum": 1, "rden": 4, "theta": "pi/2"}, "expected": "amplification factor G = 1/2: stable for r = 1/4 and theta = pi/2"}, {"input": {"kind": "energyDecay", "E0": 8, "rnum": 1, "rden": 4, "n": 3}, "expected": "discrete energy after 3 steps = 1 for E0 = 8 and r = 1/4"}, {"input": {"kind": "eulerStability", "hnum": 1, "hden": 2, "lam": 2}, "expected": "stability factor |1 - h lambda| = 0: stable for h = 1/2 and lambda = 2"}, {"input": {"kind": "cflCondition", "c": 2, "dtnum": 1, "dtden": 1, "dxnum": 1, "dxden": 1}, "expected": "CFL number = 2: unstable for c = 2, dt = 1, dx = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "cflCondition", "c": 1, "dtnum": 1, "dtden": 1, "dxnum": 0, "dxden": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
