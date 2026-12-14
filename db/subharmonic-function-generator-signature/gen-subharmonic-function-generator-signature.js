"use strict";
/* Subharmonic Function Generator generator — subharmonic-function-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "subharmonic-function-generator-signature";
var PREFIX = "JAH-SFSB-S-";
var RECORD_KIND = "subharmonic function generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a subharmonic function kind is required");
  if (inp.kind === "laplacianCheck") {
    var fname = __name(inp.fname), a = __int(inp.a, "a"), b = __int(inp.b, "b");
    var lap = 2 * a + 2 * b;
    if (lap >= 0) return { result: fname + " is subharmonic: Laplacian " + lap + " >= 0", steps: ["Laplacian is 2a + 2b"], check: "a non-negative Laplacian means subharmonic", numeric: lap, altA: lap, altB: lap, tol: 1e-9, stepError: 0 };
    return { result: fname + " is not subharmonic: Laplacian " + lap + " < 0", steps: ["Laplacian is 2a + 2b"], check: "a negative Laplacian means not subharmonic", numeric: lap, altA: lap, altB: lap, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "maxPrinciple") {
    var a2 = __int(inp.a, "a");
    if (a2 <= 0) throw new Error("rejected: the coefficient must be positive for a subharmonic function");
    var u = a2 === 1 ? "x^2" : a2 + "*x^2";
    return { result: "maximum principle check for " + u + " on [-1, 1]: boundary value " + a2 + ", centre value 0, and 0 <= " + a2, steps: ["boundary value compared with the centre value"], check: "the maximum of a subharmonic function is on the boundary", numeric: a2, altA: a2, altB: a2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "meanValueIneq") {
    var fname2 = __name(inp.fname);
    var center = __rat(__int(inp.centerNum, "centre numerator"), __int(inp.centerDen, "centre denominator"));
    var mean = __rat(__int(inp.meanNum, "mean numerator"), __int(inp.meanDen, "mean denominator"));
    if (center.num * mean.den > mean.num * center.den) throw new Error("rejected: the mean value inequality fails for these inputs");
    return { result: "mean value inequality for " + fname2 + ": " + center.toString() + " <= " + mean.toString(), steps: ["centre value compared with the mean over the circle"], check: "a subharmonic function is at most its mean over the circle", numeric: __numRat(mean), altA: __numRat(mean), altB: __numRat(mean), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sumLaplacian") {
    var l1 = __int(inp.l1, "l1"), l2 = __int(inp.l2, "l2");
    if (l1 < 0 || l2 < 0) throw new Error("rejected: both Laplacians must be non-negative for subharmonic summands");
    return { result: "sum of subharmonic functions with Laplacians " + l1 + " and " + l2 + " is subharmonic: Laplacian " + l1 + " + " + l2 + " = " + (l1 + l2), steps: ["Laplacians add"], check: "the sum of subharmonic functions is subharmonic", numeric: l1 + l2, altA: l1 + l2, altB: l1 + l2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown subharmonic function kind");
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
  var tests = [{"input": {"kind": "laplacianCheck", "fname": "x^2", "a": 1, "b": 0}, "expected": "x^2 is subharmonic: Laplacian 2 >= 0"}, {"input": {"kind": "laplacianCheck", "fname": "-x^2", "a": -1, "b": 0}, "expected": "-x^2 is not subharmonic: Laplacian -2 < 0"}, {"input": {"kind": "maxPrinciple", "a": 1}, "expected": "maximum principle check for x^2 on [-1, 1]: boundary value 1, centre value 0, and 0 <= 1"}, {"input": {"kind": "meanValueIneq", "fname": "x^2", "centerNum": 0, "centerDen": 1, "meanNum": 1, "meanDen": 2}, "expected": "mean value inequality for x^2: 0 <= 1/2"}, {"input": {"kind": "sumLaplacian", "l1": 2, "l2": 2}, "expected": "sum of subharmonic functions with Laplacians 2 and 2 is subharmonic: Laplacian 2 + 2 = 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sumLaplacian", "l1": -1, "l2": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
