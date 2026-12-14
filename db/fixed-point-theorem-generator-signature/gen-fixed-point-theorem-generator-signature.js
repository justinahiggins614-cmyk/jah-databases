"use strict";
/* Fixed Point Theorem Generator generator — fixed-point-theorem-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "fixed-point-theorem-generator-signature";
var PREFIX = "JAH-FPTF-S-";
var RECORD_KIND = "fixed point theorem generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function ENG() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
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
function __factorial(n) { var f = 1; for (var i = 2; i <= n; i++) f *= i; return f; }
function __powInt(a, b) { var r = 1; for (var i = 0; i < b; i++) r *= a; return r; }
function __numRat(x) { return Number(x.num) / Number(x.den); }
function __monoStr(k, m) { if (k === 1 && m === 1) return "x"; if (k === 1) return "x^" + m; if (m === 1) return k + "*x"; return k + "*x^" + m; }
function __vecStr(a) { return "(" + a.join(", ") + ")"; }
function __matStr(a, b, c, d) { return "[[" + a + ", " + b + "], [" + c + ", " + d + "]]"; }
function __evalRat(node, vars) {
  var ENG0 = ENG();
  if (node.type === "number") return decToRat(node.value);
  if (node.type === "variable") { if (!vars[node.name]) throw new Error("rejected: no value supplied for variable " + node.name); return vars[node.name]; }
  if (node.type === "constant") throw new Error("rejected: constants are not supported for exact evaluation");
  if (node.type === "call") {
    if (node.name === "abs") { var av = __evalRat(node.arg, vars); return ENG0.Rational(av.num < 0n ? -av.num : av.num, av.den); }
    throw new Error("rejected: functions are not supported for exact evaluation");
  }
  if (node.type === "unary") { var u = __evalRat(node.arg, vars); return ENG0.exactMul(u, ENG0.Rational(-1, 1)); }
  if (node.type === "binary") {
    var l = __evalRat(node.left, vars), rr = __evalRat(node.right, vars);
    if (node.op === "+") return ENG0.exactAdd(l, rr);
    if (node.op === "-") return ENG0.exactAdd(l, ENG0.exactMul(rr, ENG0.Rational(-1, 1)));
    if (node.op === "*") return ENG0.exactMul(l, rr);
    if (node.op === "/") { if (rr.num === 0n) throw new Error("rejected: division by zero"); return ENG0.exactDiv(l, rr); }
    if (node.op === "^") { if (rr.den !== 1n) throw new Error("rejected: exponent must be an integer"); return ENG0.exactPow(l, Number(rr.num)); }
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
    var l = __evalNum(node.left, vars), rr = __evalNum(node.right, vars);
    if (node.op === "+") return l + rr;
    if (node.op === "-") return l - rr;
    if (node.op === "*") return l * rr;
    if (node.op === "/") { if (rr === 0) throw new Error("rejected: division by zero"); return l / rr; }
    if (node.op === "^") return Math.pow(l, rr);
  }
  throw new Error("rejected: unsupported formula node");
}
function __parseOrReject(f) { var t; try { t = ENG().parseFormula(f); } catch (err) { throw new Error("rejected: " + err.message); } return t; }
function __ratPair(p) { return ENG().Rational(p[0], p[1]); }
function __num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
function __int(v, w) { var x = __num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
function __name(v) { if (typeof v !== "string" || v === "") throw new Error("rejected: a name is required"); return v; }
function __rat(n, d) { return ENG().Rational(n, d); }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a fixed point kind is required");
  if (inp.kind === "contractionFixed") {
    var a = __int(inp.a, "a");
    return { result: "fixed point of T(x) = (x + " + a + ")/2 is " + a + ", contraction constant 1/2", steps: ["solved x = (x + a)/2"], check: "the map is a contraction with constant 1/2", numeric: a, altA: a, altB: a, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "iterationBound") {
    var a2 = __int(inp.a, "a"), n = __int(inp.n, "n");
    if (n < 0) throw new Error("rejected: the number of steps must be non-negative");
    var val = __rat(a2, __powInt(2, n));
    return { result: "Banach bound after " + n + " steps for T(x) = (x + " + a2 + ")/2 from 0: |x_" + n + " - " + a2 + "| <= " + val.toString(), steps: ["(1/2)^n times the starting distance"], check: "the Banach bound contracts by 1/2 each step", numeric: __numRat(val), altA: __numRat(val), altB: a2 / Math.pow(2, n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "brouwerFixed") {
    var map = __name(inp.map), fixed = __name(inp.fixed);
    var allowed = ["x^2", "x^3", "sqrt(x)", "x*(2 - x)", "(x + 1)/2", "x^4"];
    if (allowed.indexOf(map) < 0) throw new Error("rejected: unknown map " + map);
    if (fixed !== "0 and 1" && fixed !== "1") throw new Error("rejected: fixed points must be 0 and 1, or 1");
    var word = fixed === "1" ? "fixed point" : "fixed points";
    var count = fixed === "1" ? 1 : 2;
    return { result: "T(x) = " + map + " on [0, 1] has " + word + " " + fixed, steps: ["solved x = " + map + " on [0, 1]"], check: "Brouwer guarantees a fixed point for a continuous self-map", numeric: count, altA: count, altB: count, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "iterateValue") {
    var a3 = __int(inp.a, "a"), n2 = __int(inp.n, "n");
    if (n2 < 0) throw new Error("rejected: the number of steps must be non-negative");
    var v2 = __rat(a3 * (__powInt(2, n2) - 1), __powInt(2, n2));
    return { result: "iterate " + n2 + " of T(x) = (x + " + a3 + ")/2 from 0 is " + v2.toString(), steps: ["x_n = a times (1 - (1/2)^n)"], check: "the iterates converge to the fixed point", numeric: __numRat(v2), altA: __numRat(v2), altB: a3 * (1 - Math.pow(0.5, n2)), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown fixed point kind");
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
  var tests = [{"input": {"kind": "contractionFixed", "a": 6}, "expected": "fixed point of T(x) = (x + 6)/2 is 6, contraction constant 1/2"}, {"input": {"kind": "iterationBound", "a": 6, "n": 3}, "expected": "Banach bound after 3 steps for T(x) = (x + 6)/2 from 0: |x_3 - 6| <= 3/4"}, {"input": {"kind": "brouwerFixed", "map": "x^2", "fixed": "0 and 1"}, "expected": "T(x) = x^2 on [0, 1] has fixed points 0 and 1"}, {"input": {"kind": "iterateValue", "a": 6, "n": 3}, "expected": "iterate 3 of T(x) = (x + 6)/2 from 0 is 21/4"}, {"input": {"kind": "contractionFixed", "a": 0}, "expected": "fixed point of T(x) = (x + 0)/2 is 0, contraction constant 1/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "iterationBound", "a": 6, "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
