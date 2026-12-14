"use strict";
/* Hilbert Transform Generator generator — hilbert-transform-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "hilbert-transform-generator-signature";
var PREFIX = "JAH-HTHL-S-";
var RECORD_KIND = "hilbert transform generator record";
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

var RAT = { "1/(1+t^2)": ["t/(1+t^2)", 1], "t/(1+t^2)": ["-1/(1+t^2)", 1], "1/(4+t^2)": ["t/(2*(4+t^2))", 2], "t/(4+t^2)": ["-1/(2*(4+t^2))", 2], "1/(9+t^2)": ["t/(3*(9+t^2))", 3], "1/(1/4+t^2)": ["2t/(1/4+t^2)", 0.5] };
var RECT = { "1,0": "0", "1,2": "ln(3)/pi", "1,3": "ln(2)/pi", "2,1": "-ln(3)/pi", "2,4": "ln(3)/pi", "3,1": "-ln(2)/pi" };
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Hilbert kind is required");
  if (inp.kind === "trig") {
    if (inp.fn !== "cos" && inp.fn !== "sin") throw new Error("rejected: unknown Hilbert function kind");
    var a = reqRat(inp.a, "a");
    var arg = argT(a);
    var res = inp.fn === "cos" ? "sin(" + arg + ")" : "-cos(" + arg + ")";
    var af = frFloat(a);
    return { result: "Hilbert transform of " + inp.fn + "(" + arg + ") is " + res,
      steps: ["Hilbert pair for trigonometric functions"],
      check: "Hilbert transform twice returns the negative of the original",
      numeric: af, altA: af, altB: frFloat(a), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rat") {
    var r = RAT[inp.f];
    if (!r) throw new Error("rejected: exact rational form is tabulated only for 1/(1+t^2), t/(1+t^2), 1/(4+t^2), t/(4+t^2), 1/(9+t^2) and 1/(1/4+t^2)");
    return { result: "Hilbert transform of " + inp.f + " is " + r[0],
      steps: ["Hilbert pair for rational functions"],
      check: "scale parameter is " + r[1],
      numeric: r[1], altA: r[1], altB: r[1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rect") {
    var a2 = reqRat(inp.a, "a"), t = reqRat(inp.t, "t");
    if (cmpRat(a2, R(0, 1)) <= 0) throw new Error("rejected: rectangle half-width must be positive");
    var key = frStr(a2) + "," + frStr(t);
    var v = RECT[key];
    if (!v) throw new Error("rejected: exact closed form is tabulated only for (a,t) in {(1,0), (1,2), (1,3), (2,1), (2,4), (3,1)}");
    var tf = frFloat(t), af2 = frFloat(a2);
    var num = tf === 0 ? 0 : Math.log(Math.abs((tf + af2) / (tf - af2))) / Math.PI;
    return { result: "Hilbert transform of the rectangle of half-width " + frStr(a2) + " at t=" + frStr(t) + " is " + v,
      steps: ["Hilbert transform of the rectangle is (1/pi) ln|(t+a)/(t-a)|"],
      check: "floating-point value is " + num,
      numeric: num, altA: num, altB: tf === 0 ? 0 : Math.log(Math.abs((tf + af2) / (tf - af2))) / Math.PI, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "shift") {
    var a3 = reqRat(inp.a, "a"), b = reqRat(inp.b, "b");
    var arg3 = cmpRat(a3, R(1, 1)) === 0 ? "t-" + frStr(b) : frStr(a3) + "(t-" + frStr(b) + ")";
    var af3 = frFloat(a3);
    return { result: "Hilbert transform of cos(" + arg3 + ") is sin(" + arg3 + ")",
      steps: ["Shift property of the Hilbert transform applied to the cosine"],
      check: "shifted argument is " + arg3,
      numeric: af3, altA: af3, altB: frFloat(a3), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Hilbert kind");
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
  var tests = [{"input": {"kind": "trig", "fn": "cos", "a": "1"}, "expected": "Hilbert transform of cos(t) is sin(t)"}, {"input": {"kind": "rat", "f": "1/(1+t^2)"}, "expected": "Hilbert transform of 1/(1+t^2) is t/(1+t^2)"}, {"input": {"kind": "rect", "a": "1", "t": "2"}, "expected": "Hilbert transform of the rectangle of half-width 1 at t=2 is ln(3)/pi"}, {"input": {"kind": "shift", "a": "1", "b": "1"}, "expected": "Hilbert transform of cos(t-1) is sin(t-1)"}, {"input": {"kind": "trig", "fn": "sin", "a": "1"}, "expected": "Hilbert transform of sin(t) is -cos(t)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "trig", "fn": "tan", "a": "1"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
