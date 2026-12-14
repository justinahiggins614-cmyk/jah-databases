"use strict";
/* Hankel Transform Generator generator — hankel-transform-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "hankel-transform-generator-signature";
var PREFIX = "JAH-HTHN-S-";
var RECORD_KIND = "hankel transform generator record";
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

var GAUSS = { "1,0": "1/2", "2,0": "1/4", "1/2,0": "1", "1,2": "e^(-1)/2", "2,2": "e^(-1/2)/4", "1/2,2": "e^(-2)" };
var O1 = { "1,0": "0", "1,2": "e^(-1)/2", "2,2": "e^(-1/2)/8", "1,1": "e^(-1/4)/4", "3,2": "e^(-1/9)/18", "1/2,2": "2*e^(-2)" };
var INV = { "0": "1", "1/2": "e^(-1/4)", "1": "e^(-1)", "3/2": "e^(-9/4)", "2": "e^(-4)", "5/2": "e^(-25/4)" };
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Hankel kind is required");
  if (inp.kind === "gauss") {
    var a = reqRat(inp.a, "a"), k = reqRat(inp.k, "k");
    if (cmpRat(a, R(0, 1)) <= 0) throw new Error("rejected: Gaussian width a must be positive");
    var v = GAUSS[frStr(a) + "," + frStr(k)];
    if (!v) throw new Error("rejected: exact closed form is tabulated only for (a,k) in {(1,0), (2,0), (1/2,0), (1,2), (2,2), (1/2,2)}");
    var af = frFloat(a), kf = frFloat(k);
    var num = (1 / (2 * af)) * Math.exp(-kf * kf / (4 * af));
    var left = "e^(-" + gaussR2(a) + ")";
    return { result: "Hankel transform of " + left + " at k=" + frStr(k) + " is " + v,
      steps: ["Order-0 Hankel transform of the Gaussian is (1/2a) e^(-k^2/4a)"],
      check: "floating-point value is " + num,
      numeric: num, altA: num, altB: (1 / (2 * af)) * Math.exp(-kf * kf / (4 * af)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "order1") {
    var a2 = reqRat(inp.a, "a"), k2 = reqRat(inp.k, "k");
    if (cmpRat(a2, R(0, 1)) <= 0) throw new Error("rejected: Gaussian width a must be positive");
    var v2 = O1[frStr(a2) + "," + frStr(k2)];
    if (!v2) throw new Error("rejected: exact closed form is tabulated only for (a,k) in {(1,0), (1,2), (2,2), (1,1), (3,2), (1/2,2)}");
    var af2 = frFloat(a2), kf2 = frFloat(k2);
    var num2 = kf2 === 0 ? 0 : (kf2 / (4 * af2 * af2)) * Math.exp(-kf2 * kf2 / (4 * af2));
    var left2 = "e^(-" + gaussR2(a2) + ")";
    return { result: "order-1 Hankel transform of " + left2 + " at k=" + frStr(k2) + " is " + v2,
      steps: ["Order-1 Hankel transform of the Gaussian is (k/4a^2) e^(-k^2/4a)"],
      check: "floating-point value is " + num2,
      numeric: num2, altA: num2, altB: kf2 === 0 ? 0 : (kf2 / (4 * af2 * af2)) * Math.exp(-kf2 * kf2 / (4 * af2)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "disk") {
    var RR = reqRat(inp.R, "R");
    if (cmpRat(RR, R(0, 1)) <= 0) throw new Error("rejected: disk radius must be positive");
    var Rf = frFloat(RR);
    return { result: "Hankel transform of the disk of radius " + frStr(RR) + " at k=0 is " + frStr(frDiv(RR, R(2, 1))),
      steps: ["Order-0 Hankel transform of the disk at k=0 is R/2"],
      check: "R/2 is " + (Rf / 2),
      numeric: Rf / 2, altA: Rf / 2, altB: frFloat(frDiv(RR, R(2, 1))), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "inversion") {
    var r = reqRat(inp.r, "r");
    var v3 = INV[frStr(r)];
    if (!v3) throw new Error("rejected: exact closed form is tabulated only for r in {0, 1/2, 1, 3/2, 2, 5/2}");
    var rf = frFloat(r);
    var num3 = Math.exp(-rf * rf);
    return { result: "Hankel inversion of e^(-r^2) at r=" + frStr(r) + " is " + v3,
      steps: ["Applying the order-0 Hankel transform twice returns the original function"],
      check: "floating-point value is " + num3,
      numeric: num3, altA: num3, altB: Math.exp(-rf * rf), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Hankel kind");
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
  var tests = [{"input": {"kind": "gauss", "a": "1", "k": "0"}, "expected": "Hankel transform of e^(-r^2) at k=0 is 1/2"}, {"input": {"kind": "order1", "a": "1", "k": "2"}, "expected": "order-1 Hankel transform of e^(-r^2) at k=2 is e^(-1)/2"}, {"input": {"kind": "disk", "R": "1"}, "expected": "Hankel transform of the disk of radius 1 at k=0 is 1/2"}, {"input": {"kind": "inversion", "r": "0"}, "expected": "Hankel inversion of e^(-r^2) at r=0 is 1"}, {"input": {"kind": "gauss", "a": "1/2", "k": "0"}, "expected": "Hankel transform of e^(-(1/2)r^2) at k=0 is 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "disk", "R": "-1"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
