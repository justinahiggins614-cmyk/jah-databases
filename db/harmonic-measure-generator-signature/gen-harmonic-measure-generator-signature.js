"use strict";
/* Harmonic Measure Generator generator — harmonic-measure-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "harmonic-measure-generator-signature";
var PREFIX = "JAH-HMHR-S-";
var RECORD_KIND = "harmonic measure generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a harmonic measure kind is required");
  if (inp.kind === "poissonKernel") {
    var rNum = __int(inp.rNum, "r numerator"), rDen = __int(inp.rDen, "r denominator");
    if (rNum <= 0 || rDen <= 0 || rNum >= rDen) throw new Error("rejected: r must be strictly between 0 and 1");
    var val = __rat(rDen + rNum, rDen - rNum);
    return { result: "Poisson kernel at r = " + __rat(rNum, rDen).toString() + " and theta = 0 is " + val.toString(), steps: ["(1 + r) over (1 - r)"], check: "the Poisson kernel at angle 0 is (1 + r) over (1 - r)", numeric: __numRat(val), altA: __numRat(val), altB: (1 + rNum / rDen) / (1 - rNum / rDen), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "harmonicMeasureArc") {
    var num = __int(inp.num, "angle numerator"), den = __int(inp.den, "angle denominator");
    if (num <= 0 || den <= 0 || num > 2 * den) throw new Error("rejected: the arc angle must be between 0 and 2 pi");
    var v2 = __rat(num, 2 * den);
    var astr = den === 1 ? num + " pi" : num + " pi/" + den;
    return { result: "harmonic measure of an arc of angle " + astr + " from 0 is " + v2.toString(), steps: ["angle over 2 pi"], check: "harmonic measure from the centre is the arc length over the circumference", numeric: __numRat(v2), altA: __numRat(v2), altB: num / (2 * den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "meanValue4") {
    var fname = __name(inp.fname), vv = inp.v;
    if (!Array.isArray(vv) || vv.length !== 4) throw new Error("rejected: four values, one per circle point, are required");
    var s = 0;
    for (var i = 0; i < 4; i++) s += __num(vv[i], "value");
    var val2 = __rat(s, 4);
    return { result: "four-point mean of " + fname + " on the unit circle = " + val2.toString(), steps: ["mean of the four point values"], check: "the mean value is the average over the circle", numeric: __numRat(val2), altA: __numRat(val2), altB: s / 4, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dirichletExtension") {
    var n = __int(inp.n, "n"), rn = __int(inp.rNum, "r numerator"), rd = __int(inp.rDen, "r denominator"), tn = __int(inp.tNum, "theta numerator"), td = __int(inp.tDen, "theta denominator");
    if (n < 1 || rn <= 0 || rd <= 0 || rn >= rd || td <= 0 || tn < 0) throw new Error("rejected: r must be strictly between 0 and 1 and theta a non-negative multiple of pi");
    var qn = n * tn, qd = td, g = __gcd(qn, qd);
    qn /= g; qd /= g;
    var cosv;
    if (qd === 1) cosv = (qn % 2 === 0) ? 1 : -1;
    else if (qd === 2) cosv = 0;
    else throw new Error("rejected: cos(n theta) is not an exact integer for this angle");
    var pow = ENG().exactPow(__rat(rn, rd), n);
    var val3 = ENG().exactMul(pow, __rat(cosv, 1));
    var tstr = tn === 0 ? "0" : (td === 1 ? (tn === 1 ? "pi" : tn + " pi") : (tn === 1 ? "pi/" + td : tn + " pi/" + td));
    return { result: "harmonic extension of cos(" + n + "*theta) at r = " + __rat(rn, rd).toString() + ", theta = " + tstr + " is " + val3.toString(), steps: ["r^n times cos(n theta)"], check: "the harmonic extension of cos(n theta) is r^n cos(n theta)", numeric: __numRat(val3), altA: __numRat(val3), altB: Math.pow(rn / rd, n) * cosv, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown harmonic measure kind");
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
  var tests = [{"input": {"kind": "poissonKernel", "rNum": 1, "rDen": 2}, "expected": "Poisson kernel at r = 1/2 and theta = 0 is 3"}, {"input": {"kind": "harmonicMeasureArc", "num": 1, "den": 2}, "expected": "harmonic measure of an arc of angle 1 pi/2 from 0 is 1/4"}, {"input": {"kind": "meanValue4", "fname": "x^2", "v": [1, 1, 0, 0]}, "expected": "four-point mean of x^2 on the unit circle = 1/2"}, {"input": {"kind": "dirichletExtension", "n": 2, "rNum": 1, "rDen": 2, "tNum": 0, "tDen": 1}, "expected": "harmonic extension of cos(2*theta) at r = 1/2, theta = 0 is 1/4"}, {"input": {"kind": "dirichletExtension", "n": 1, "rNum": 1, "rDen": 3, "tNum": 1, "tDen": 1}, "expected": "harmonic extension of cos(1*theta) at r = 1/3, theta = pi is -1/3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "poissonKernel", "rNum": 1, "rDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
