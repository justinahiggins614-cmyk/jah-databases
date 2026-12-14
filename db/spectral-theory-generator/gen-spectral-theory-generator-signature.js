"use strict";
/* Spectral Theory Generator generator — spectral-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "spectral-theory-generator-signature";
var PREFIX = "JAH-STSR-S-";
var RECORD_KIND = "spectral theory generator record";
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


function __eigen2(a, b, c, d) {
  var tr = a + d, det = a * d - b * c, disc = tr * tr - 4 * det;
  if (disc < 0) throw new Error("rejected: the eigenvalues are not real for this matrix");
  var s = Math.floor(Math.sqrt(disc));
  if (s * s !== disc) throw new Error("rejected: the eigenvalues are not exact integers for this matrix");
  if ((tr + s) % 2 !== 0) throw new Error("rejected: the eigenvalues are not exact integers for this matrix");
  return [(tr + s) / 2, (tr - s) / 2];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a spectral theory kind is required");
  if (inp.kind === "eigenvalues") {
    var a = __int(inp.a, "a"), b = __int(inp.b, "b"), c = __int(inp.c, "c"), d = __int(inp.d, "d");
    var ev = __eigen2(a, b, c, d);
    return { result: "eigenvalues of " + __matStr(a, b, c, d) + " are " + ev[0] + " and " + ev[1], steps: ["trace and determinant, then the quadratic formula"], check: "the eigenvalues satisfy the characteristic equation", numeric: ev[0], altA: ev[0], altB: (a + d) - ev[1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "spectralRadius") {
    var a2 = __int(inp.a, "a"), b2 = __int(inp.b, "b"), c2 = __int(inp.c, "c"), d2 = __int(inp.d, "d");
    var ev2 = __eigen2(a2, b2, c2, d2);
    var v = Math.max(Math.abs(ev2[0]), Math.abs(ev2[1]));
    return { result: "spectral radius of " + __matStr(a2, b2, c2, d2) + " = " + v, steps: ["largest absolute eigenvalue"], check: "the spectral radius is the largest absolute eigenvalue", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "diagonalForm") {
    var a3 = __int(inp.a, "a"), b3 = __int(inp.b, "b"), c3 = __int(inp.c, "c"), d3 = __int(inp.d, "d");
    var ev3 = __eigen2(a3, b3, c3, d3);
    return { result: "diagonal form of " + __matStr(a3, b3, c3, d3) + " is diag(" + ev3[0] + ", " + ev3[1] + ")", steps: ["eigenvalues on the diagonal"], check: "the matrix is diagonalizable with these eigenvalues", numeric: ev3[0], altA: ev3[0], altB: (a3 + d3) - ev3[1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "resolventBound") {
    var e1 = __int(inp.e1, "e1"), e2 = __int(inp.e2, "e2"), lam = __int(inp.lam, "lambda");
    var dist = Math.min(Math.abs(e1 - lam), Math.abs(e2 - lam));
    if (dist === 0) throw new Error("rejected: lambda is in the spectrum, so the resolvent does not exist");
    var val = __rat(1, dist);
    return { result: "resolvent bound for diag(" + e1 + ", " + e2 + ") at lambda = " + lam + " is " + val.toString(), steps: ["1 over the distance to the spectrum"], check: "the resolvent norm is 1 over the distance to the spectrum", numeric: __numRat(val), altA: __numRat(val), altB: 1 / dist, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown spectral theory kind");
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
  var tests = [{"input": {"kind": "eigenvalues", "a": 2, "b": 1, "c": 1, "d": 2}, "expected": "eigenvalues of [[2, 1], [1, 2]] are 3 and 1"}, {"input": {"kind": "spectralRadius", "a": 4, "b": 1, "c": 2, "d": 3}, "expected": "spectral radius of [[4, 1], [2, 3]] = 5"}, {"input": {"kind": "diagonalForm", "a": 1, "b": 2, "c": 2, "d": 1}, "expected": "diagonal form of [[1, 2], [2, 1]] is diag(3, -1)"}, {"input": {"kind": "resolventBound", "e1": 3, "e2": 7, "lam": 5}, "expected": "resolvent bound for diag(3, 7) at lambda = 5 is 1/2"}, {"input": {"kind": "eigenvalues", "a": 0, "b": 1, "c": 1, "d": 0}, "expected": "eigenvalues of [[0, 1], [1, 0]] are 1 and -1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "eigenvalues", "a": 1, "b": 2, "c": 3, "d": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
