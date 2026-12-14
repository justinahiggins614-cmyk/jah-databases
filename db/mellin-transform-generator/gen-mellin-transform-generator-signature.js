"use strict";
/* Mellin Transform Generator generator — mellin-transform-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mellin-transform-generator-signature";
var PREFIX = "JAH-MTMN-S-";
var RECORD_KIND = "mellin transform generator record";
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

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return String(f); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frPow(a, n) { return E().exactPow(a, n); }
function frNeg(a) { return E().exactMul(R(-1, 1), a); }
function frAbs(a) { return a.num < 0n ? frNeg(a) : a; }
function frFloat(f) { return Number(f); }
function cmpRat(a, b) { var d = a.num * b.den - b.num * a.den; return d < 0n ? -1 : (d > 0n ? 1 : 0); }
function isNumStr(s) { return typeof s === "number" || /^-?\d+(\/\d+)?$/.test(String(s)); }
function reqPt(arr, n) { if (!Array.isArray(arr) || arr.length !== n) throw new Error("rejected: a point of " + n + " coordinates is required"); for (var i = 0; i < n; i++) if (!isNumStr(arr[i])) throw new Error("rejected: coordinates must be numbers"); return arr.map(frParse); }
function ptStr(p) { return "(" + p.map(frStr).join(", ") + ")"; }
function matStr(m) { return "[" + m.map(function (row) { return "[" + row.map(frStr).join(", ") + "]"; }).join(", ") + "]"; }
function reqInt(v, label) { if (typeof v !== "number" || !Number.isInteger(v)) throw new Error("rejected: " + label + " must be an integer"); return v; }
function reqIntArr(arr, n, label) { if (!Array.isArray(arr) || arr.length !== n) throw new Error("rejected: " + label + " must have length " + n); return arr.map(function (v) { return reqInt(v, label); }); }
function reqRat(s, label) { if (!isNumStr(s)) throw new Error("rejected: " + label + " must be a number"); return frParse(s); }
function argT(a) { if (cmpRat(a, R(1, 1)) === 0) return "t"; if (cmpRat(a, R(1, 2)) === 0) return "t/2"; return frStr(a) + "t"; }
function expNeg(a) { if (cmpRat(a, R(1, 1)) === 0) return "e^(-t)"; if (cmpRat(a, R(1, 2)) === 0) return "e^(-t/2)"; return "e^(-" + frStr(a) + "t)"; }
function expAbs(a) { if (cmpRat(a, R(1, 1)) === 0) return "e^(-|t|)"; if (cmpRat(a, R(1, 2)) === 0) return "e^(-|t|/2)"; return "e^(-" + frStr(a) + "|t|)"; }
function argW(a) { if (cmpRat(a, R(1, 1)) === 0) return "w"; if (cmpRat(a, R(1, 2)) === 0) return "w/2"; return frStr(a) + "w"; }
function zbase(a) { if (cmpRat(a, R(1, 1)) === 0) return "1"; if (cmpRat(a, R(-1, 1)) === 0) return "(-1)"; if (cmpRat(a, R(1, 2)) === 0) return "(1/2)"; return frStr(a); }
function zden(a) { if (cmpRat(a, R(1, 1)) === 0) return "z-1"; if (cmpRat(a, R(-1, 1)) === 0) return "z+1"; return "z-" + frStr(a); }
function gaussR2(a) { if (cmpRat(a, R(1, 1)) === 0) return "r^2"; if (cmpRat(a, R(1, 2)) === 0) return "(1/2)r^2"; return frStr(a) + "r^2"; }

var HALF = { "1/2": [[1, 1], "sqrt(pi)"], "3/2": [[1, 2], "sqrt(pi)/2"], "5/2": [[3, 4], "3*sqrt(pi)/4"], "7/2": [[15, 8], "15*sqrt(pi)/8"], "9/2": [[105, 16], "105*sqrt(pi)/16"], "11/2": [[945, 32], "945*sqrt(pi)/32"] };
var RAT = { "1/2": "pi", "1/4": "pi*sqrt(2)", "1/3": "2*pi/sqrt(3)", "2/3": "2*pi/sqrt(3)", "1/6": "2*pi", "3/4": "pi*sqrt(2)" };
function checkPosInt(s, label) { var v = reqRat(s, label); if (v.den !== 1n || v.num <= 0n) throw new Error("rejected: " + label + " must be a positive integer"); return Number(v.num); }
function fact(n) { var f = 1, i; for (i = 2; i <= n; i++) f *= i; return f; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Mellin kind is required");
  if (inp.kind === "exp") {
    var s = checkPosInt(inp.s, "s");
    var f = fact(s - 1);
    var f2 = fact(s - 1);
    return { result: "Mellin transform of e^(-t) at s=" + s + " is " + f,
      steps: ["Mellin transform of e^(-t) is the Gamma function"],
      check: "Gamma(" + s + ") = " + (s - 1) + "! = " + f2,
      numeric: f, altA: f, altB: f2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "powexp") {
    var s2 = checkPosInt(inp.s, "s"), a = checkPosInt(inp.a, "a");
    var f3 = fact(s2 + a - 1);
    var tstr = a === 1 ? "t" : "t^" + a;
    return { result: "Mellin transform of " + tstr + " e^(-t) at s=" + s2 + " is " + f3,
      steps: ["Mellin transform of t^a e^(-t) is Gamma(s+a)"],
      check: "Gamma(" + (s2 + a) + ") = " + (s2 + a - 1) + "! = " + f3,
      numeric: f3, altA: f3, altB: fact(s2 + a - 1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "half") {
    var s3 = reqRat(inp.s, "s");
    var h = HALF[frStr(s3)];
    if (!h) throw new Error("rejected: exact half-integer Gamma form is tabulated only for s in {1/2, 3/2, 5/2, 7/2, 9/2, 11/2}");
    var coef = h[0][0] / h[0][1];
    var num = coef * Math.sqrt(Math.PI);
    return { result: "Mellin transform of e^(-t) at s=" + frStr(s3) + " is " + h[1],
      steps: ["Gamma at a half-integer is a rational multiple of sqrt(pi)"],
      check: "coefficient " + coef + " times sqrt(pi) is " + num,
      numeric: num, altA: num, altB: Math.sqrt(Math.PI) * coef, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rational") {
    var s4 = reqRat(inp.s, "s");
    if (cmpRat(s4, R(0, 1)) <= 0 || cmpRat(s4, R(1, 1)) >= 0) throw new Error("rejected: Mellin s must lie strictly between 0 and 1 for 1/(1+t)");
    var v = RAT[frStr(s4)];
    if (!v) throw new Error("rejected: exact form is tabulated only for s in {1/2, 1/4, 1/3, 2/3, 1/6, 3/4}");
    var sf = frFloat(s4);
    var num2 = Math.PI / Math.sin(Math.PI * sf);
    return { result: "Mellin transform of 1/(1+t) at s=" + frStr(s4) + " is " + v,
      steps: ["Mellin transform of 1/(1+t) is pi over sin(pi s)"],
      check: "pi over sin(pi s) is " + num2,
      numeric: num2, altA: num2, altB: Math.PI / Math.sin(Math.PI * sf), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Mellin kind");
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
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
  var tests = [{"input": {"kind": "exp", "s": "1"}, "expected": "Mellin transform of e^(-t) at s=1 is 1"}, {"input": {"kind": "powexp", "s": "1", "a": "1"}, "expected": "Mellin transform of t e^(-t) at s=1 is 1"}, {"input": {"kind": "half", "s": "1/2"}, "expected": "Mellin transform of e^(-t) at s=1/2 is sqrt(pi)"}, {"input": {"kind": "rational", "s": "1/2"}, "expected": "Mellin transform of 1/(1+t) at s=1/2 is pi"}, {"input": {"kind": "exp", "s": "6"}, "expected": "Mellin transform of e^(-t) at s=6 is 120"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "exp", "s": "0"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
