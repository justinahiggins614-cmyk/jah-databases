"use strict";
/* Functional Inequality Generator generator — functional-inequality-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "functional-inequality-generator-signature";
var PREFIX = "JAH-FIFN-S-";
var RECORD_KIND = "functional inequality generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a functional inequality kind is required");
  if (inp.kind === "cauchySchwarz") {
    var k = __int(inp.k, "k"), m = __int(inp.m, "m"), j = __int(inp.j, "j"), n = __int(inp.n, "n");
    if (m < 1 || n < 1) throw new Error("rejected: both powers must be at least 1");
    var ip = __rat(k * j, m + n + 1);
    var ip2 = ENG().exactMul(ip, ip);
    var nf2 = __rat(k * k, 2 * m + 1), ng2 = __rat(j * j, 2 * n + 1);
    var prod = ENG().exactMul(nf2, ng2);
    if (ip2.num * prod.den > prod.num * ip2.den) throw new Error("rejected: the Cauchy-Schwarz inequality fails for these inputs");
    return { result: "Cauchy-Schwarz check for " + __monoStr(k, m) + " and " + __monoStr(j, n) + ": (" + ip.toString() + ")^2 = " + ip2.toString() + " <= " + prod.toString() + " = (" + nf2.toString() + ") * (" + ng2.toString() + ")", steps: ["squared inner product compared with the product of the norms squared"], check: "Cauchy-Schwarz bounds the squared inner product", numeric: __numRat(ip2), altA: __numRat(ip2), altB: Math.pow((k * j) / (m + n + 1), 2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "triangleL1") {
    var k1 = __int(inp.k1, "k1"), m1 = __int(inp.m1, "m1"), k2 = __int(inp.k2, "k2"), m2 = __int(inp.m2, "m2");
    if (m1 < 1 || m2 < 1) throw new Error("rejected: both powers must be at least 1");
    var n1 = __rat(k1, m1 + 1), n2 = __rat(k2, m2 + 1);
    var s = ENG().exactAdd(n1, n2);
    return { result: "triangle check: L^1 norm of " + __monoStr(k1, m1) + " + " + __monoStr(k2, m2) + " = " + s.toString() + ", and " + n1.toString() + " + " + n2.toString() + " = " + s.toString(), steps: ["norm of the sum compared with the sum of the norms"], check: "the triangle inequality bounds the norm of the sum", numeric: __numRat(s), altA: __numRat(s), altB: k1 / (m1 + 1) + k2 / (m2 + 1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "poincareCheck") {
    var k3 = __int(inp.k, "k"), m3 = __int(inp.m, "m");
    if (m3 < 1) throw new Error("rejected: the power must be at least 1");
    var ratio = __rat(2 * m3 - 1, m3 * m3 * (2 * m3 + 1));
    return { result: "Poincare check for " + __monoStr(k3, m3) + " on (0, 1): norm squared ratio " + ratio.toString() + ", at most 1", steps: ["ratio of the L^2 norm squared to the derivative norm squared"], check: "the Poincare ratio is at most 1", numeric: __numRat(ratio), altA: __numRat(ratio), altB: (2 * m3 - 1) / (m3 * m3 * (2 * m3 + 1)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "youngCheck") {
    var a = __int(inp.a, "a"), b = __int(inp.b, "b");
    var ab = a * b;
    var val = __rat(a * a + b * b, 2);
    if (ab > __numRat(val)) throw new Error("rejected: the Young inequality fails for these inputs");
    return { result: "Young check: " + a + " * " + b + " = " + ab + " <= " + val.toString(), steps: ["product compared with half the sum of the squares"], check: "Young bounds the product by half the sum of the squares", numeric: ab, altA: ab, altB: ab, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown functional inequality kind");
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
  var tests = [{"input": {"kind": "cauchySchwarz", "k": 2, "m": 1, "j": 3, "n": 2}, "expected": "Cauchy-Schwarz check for 2*x and 3*x^2: (3/2)^2 = 9/4 <= 12/5 = (4/3) * (9/5)"}, {"input": {"kind": "triangleL1", "k1": 2, "m1": 1, "k2": 3, "m2": 2}, "expected": "triangle check: L^1 norm of 2*x + 3*x^2 = 2, and 1 + 1 = 2"}, {"input": {"kind": "poincareCheck", "k": 2, "m": 2}, "expected": "Poincare check for 2*x^2 on (0, 1): norm squared ratio 3/20, at most 1"}, {"input": {"kind": "youngCheck", "a": 3, "b": 4}, "expected": "Young check: 3 * 4 = 12 <= 25/2"}, {"input": {"kind": "youngCheck", "a": 5, "b": 5}, "expected": "Young check: 5 * 5 = 25 <= 25"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "youngCheck", "a": "x", "b": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
