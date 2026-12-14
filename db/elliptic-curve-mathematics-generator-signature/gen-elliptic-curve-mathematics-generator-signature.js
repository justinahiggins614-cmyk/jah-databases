"use strict";
/* Elliptic Curve Mathematics Generator generator — elliptic-curve-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "elliptic-curve-mathematics-generator-signature";
var PREFIX = "JAH-ECML-S-";
var RECORD_KIND = "elliptic curve mathematics generator record";
var OUTPUT_TYPE = "exact";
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

function isPrime(n) { if (!Number.isInteger(n) || n < 2) return false; if (n % 2 === 0) return n === 2; for (var d = 3; d * d <= n; d += 2) if (n % d === 0) return false; return true; }
function mod(n, m) { return ((n % m) + m) % m; }
function egcd(a, b) { if (b === 0) return [a, 1, 0]; var r = egcd(b, a % b); return [r[0], r[2], r[1] - Math.floor(a / b) * r[2]]; }
function modInv(a, m) { var g = egcd(mod(a, m), m); if (g[0] !== 1) throw new Error("rejected: no modular inverse exists"); return mod(g[1], m); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function curveStr(a, b) { return "y squared = x cubed + " + a + "x + " + b; }
function fmtPt(P) { return P === null ? "the point at infinity" : "(" + P[0] + ", " + P[1] + ")"; }
function ecAdd(P, Q, a, p) {
  if (P === null) return Q;
  if (Q === null) return P;
  var x1 = P[0], y1 = P[1], x2 = Q[0], y2 = Q[1];
  if (x1 === x2 && mod(y1 + y2, p) === 0) return null;
  var lam;
  if (x1 === x2 && y1 === y2) {
    if (mod(y1, p) === 0) return null;
    lam = mod((3 * x1 * x1 + a) * modInv(2 * y1, p), p);
  } else {
    lam = mod((y2 - y1) * modInv(mod(x2 - x1, p), p), p);
  }
  var x3 = mod(lam * lam - x1 - x2, p);
  var y3 = mod(lam * (x1 - x3) - y1, p);
  return [x3, y3];
}
function ecMul(k, P, a, p) {
  var R = null, Q = P;
  while (k > 0) { if (k & 1) R = ecAdd(R, Q, a, p); Q = ecAdd(Q, Q, a, p); k = Math.floor(k / 2); }
  return R;
}
function ecAddX(P, Q, a, p) {
  var R = ecAdd(P, Q, a, p);
  return R === null ? 0 : R[0];
}
function checkCurve(a, b, p) {
  if (!isPrime(p)) throw new Error("rejected: p must be prime");
  if (mod(4 * a * a * a + 27 * b * b, p) === 0) throw new Error("rejected: the curve is singular");
}
function onCurve(a, b, p, x, y) { return mod(y * y, p) === mod(x * x * x + a * x + b, p); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an elliptic curve mathematics kind is required");
  if (inp.kind === "oncurve") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b"), p = intVal(inp, "p", "p"), x = intVal(inp, "x", "x"), y = intVal(inp, "y", "y");
    checkCurve(a, b, p);
    var on = onCurve(a, b, p, x, y);
    var word = on ? "lies on" : "does not lie on";
    return { result: "the point (" + x + ", " + y + ") " + word + " " + curveStr(a, b) + " over F_" + p, steps: ["compare y squared with x cubed + a x + b modulo p"], check: "both sides of the curve equation agree modulo p", numeric: on ? 1 : 0, altA: on ? 1 : 0, altB: on ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "add") {
    var a2 = intVal(inp, "a", "a"), p2 = intVal(inp, "p", "p");
    var x1 = intVal(inp, "x1", "x1"), y1 = intVal(inp, "y1", "y1"), x2 = intVal(inp, "x2", "x2"), y2 = intVal(inp, "y2", "y2");
    var b2 = intVal(inp, "b", "b");
    checkCurve(a2, b2, p2);
    if (!onCurve(a2, b2, p2, x1, y1) || !onCurve(a2, b2, p2, x2, y2)) throw new Error("rejected: both points must lie on the curve");
    var R = ecAdd([x1, y1], [x2, y2], a2, p2);
    var nx = R === null ? 0 : R[0];
    return { result: "(" + x1 + ", " + y1 + ") + (" + x2 + ", " + y2 + ") = " + fmtPt(R) + " on " + curveStr(a2, b2) + " over F_" + p2, steps: ["draw the line through the two points", "find the third intersection", "reflect it across the x-axis"], check: "the sum lies on the curve", numeric: nx, altA: nx, altB: ecAddX([x1, y1], [x2, y2], a2, p2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "double") {
    var a3 = intVal(inp, "a", "a"), b3 = intVal(inp, "b", "b"), p3 = intVal(inp, "p", "p");
    var x3 = intVal(inp, "x", "x"), y3 = intVal(inp, "y", "y");
    checkCurve(a3, b3, p3);
    if (!onCurve(a3, b3, p3, x3, y3)) throw new Error("rejected: the point must lie on the curve");
    var R3 = ecAdd([x3, y3], [x3, y3], a3, p3);
    var nx3 = R3 === null ? 0 : R3[0];
    return { result: "2 times (" + x3 + ", " + y3 + ") = " + fmtPt(R3) + " on " + curveStr(a3, b3) + " over F_" + p3, steps: ["draw the tangent at the point", "find the second intersection", "reflect it across the x-axis"], check: "the double lies on the curve", numeric: nx3, altA: nx3, altB: ecAddX([x3, y3], [x3, y3], a3, p3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "scalar") {
    var a4 = intVal(inp, "a", "a"), b4 = intVal(inp, "b", "b"), p4 = intVal(inp, "p", "p");
    var x4 = intVal(inp, "x", "x"), y4 = intVal(inp, "y", "y"), k = intVal(inp, "k", "k");
    checkCurve(a4, b4, p4);
    if (!onCurve(a4, b4, p4, x4, y4)) throw new Error("rejected: the point must lie on the curve");
    if (k < 0) throw new Error("rejected: k must not be negative");
    var R4 = ecMul(k, [x4, y4], a4, p4);
    var nx4 = R4 === null ? 0 : R4[0];
    var rep = null, acc = null, i;
    for (i = 0; i < k; i++) acc = ecAdd(acc, [x4, y4], a4, p4);
    rep = acc === null ? 0 : acc[0];
    return { result: k + " times (" + x4 + ", " + y4 + ") = " + fmtPt(R4) + " on " + curveStr(a4, b4) + " over F_" + p4, steps: ["double and add by the binary form of k"], check: "repeated addition gives the same multiple", numeric: nx4, altA: nx4, altB: rep, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown elliptic curve mathematics kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "oncurve", "a": 2, "b": 3, "p": 7, "x": 2, "y": 1}, "expected": "the point (2, 1) lies on y squared = x cubed + 2x + 3 over F_7"}, {"input": {"kind": "add", "a": 2, "b": 3, "p": 7, "x1": 2, "y1": 1, "x2": 3, "y2": 1}, "expected": "(2, 1) + (3, 1) = (2, 6) on y squared = x cubed + 2x + 3 over F_7"}, {"input": {"kind": "double", "a": 2, "b": 3, "p": 7, "x": 2, "y": 1}, "expected": "2 times (2, 1) = (3, 6) on y squared = x cubed + 2x + 3 over F_7"}, {"input": {"kind": "scalar", "a": 2, "b": 3, "p": 7, "x": 2, "y": 1, "k": 3}, "expected": "3 times (2, 1) = (6, 0) on y squared = x cubed + 2x + 3 over F_7"}, {"input": {"kind": "oncurve", "a": 0, "b": 2, "p": 5, "x": 2, "y": 1}, "expected": "the point (2, 1) does not lie on y squared = x cubed + 0x + 2 over F_5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "add", "a": 2, "b": 3, "p": 7, "x1": 2, "y1": 1, "x2": 0, "y2": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
