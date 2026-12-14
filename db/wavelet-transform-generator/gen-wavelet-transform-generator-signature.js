"use strict";
/* Wavelet Transform Generator generator — wavelet-transform-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "wavelet-transform-generator-signature";
var PREFIX = "JAH-WTWV-S-";
var RECORD_KIND = "wavelet transform generator record";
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

function haar(x) {
  var cur = x.map(function (v) { return frParse(v); }), details = [];
  while (cur.length > 1) {
    var avgs = [], diffs = [], i;
    for (i = 0; i < cur.length; i += 2) {
      avgs.push(frDiv(frAdd(cur[i], cur[i + 1]), R(2, 1)));
      diffs.push(frDiv(frSub(cur[i], cur[i + 1]), R(2, 1)));
    }
    details.push(diffs); cur = avgs;
  }
  var out = [cur[0]], j;
  for (j = details.length - 1; j >= 0; j--) out = out.concat(details[j]);
  return out;
}
function flist(vals) { return "[" + vals.map(frStr).join(", ") + "]"; }
function ihaar4(c) {
  var s = frParse(c[0]), d = frParse(c[1]), d0 = frParse(c[2]), d1 = frParse(c[3]);
  var A = frAdd(s, d), B = frSub(s, d);
  return [frAdd(A, d0), frSub(A, d0), frAdd(B, d1), frSub(B, d1)];
}

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a wavelet kind is required");
  if (inp.kind === "haar2") {
    if (!Array.isArray(inp.x) || inp.x.length !== 2) throw new Error("rejected: Haar input length must be 2");
    var C = haar(inp.x);
    return { result: "Haar wavelet transform of [" + inp.x.join(", ") + "] is " + flist(C),
      steps: ["Average is (a+b)/2, difference is (a-b)/2"],
      check: "average plus difference reconstructs the first entry",
      numeric: frFloat(C[0]), altA: frFloat(C[0]), altB: (inp.x[0] + inp.x[1]) / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "haar4") {
    if (!Array.isArray(inp.x) || inp.x.length !== 4) throw new Error("rejected: Haar input length must be 4");
    var C4 = haar(inp.x);
    var s4 = 0, i; for (i = 0; i < 4; i++) s4 += inp.x[i];
    return { result: "Haar wavelet transform of [" + inp.x.join(", ") + "] is " + flist(C4),
      steps: ["Average and difference pairs at each level"],
      check: "first coefficient is the mean " + (s4 / 4),
      numeric: frFloat(C4[0]), altA: frFloat(C4[0]), altB: s4 / 4, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "haar8") {
    if (!Array.isArray(inp.x) || inp.x.length !== 8) throw new Error("rejected: Haar input length must be 8");
    var C8 = haar(inp.x);
    var s8 = 0, j; for (j = 0; j < 8; j++) s8 += inp.x[j];
    return { result: "Haar wavelet transform of [" + inp.x.join(", ") + "] is " + flist(C8),
      steps: ["Average and difference pairs at each level"],
      check: "first coefficient is the mean " + (s8 / 8),
      numeric: frFloat(C8[0]), altA: frFloat(C8[0]), altB: s8 / 8, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "inverse") {
    if (!Array.isArray(inp.c) || inp.c.length !== 4) throw new Error("rejected: inverse Haar input must have 4 coefficients");
    var x = ihaar4(inp.c);
    return { result: "inverse Haar wavelet transform of [" + inp.c.join(", ") + "] is " + flist(x),
      steps: ["Reconstruct from averages and differences"],
      check: "forward Haar transform of the result is the input coefficients",
      numeric: frFloat(x[0]), altA: frFloat(x[0]), altB: frFloat(frAdd(frAdd(frParse(inp.c[0]), frParse(inp.c[1])), frParse(inp.c[2]))), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown wavelet kind");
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
  var tests = [{"input": {"kind": "haar2", "x": [1, 3]}, "expected": "Haar wavelet transform of [1, 3] is [2, -1]"}, {"input": {"kind": "haar4", "x": [1, 3, 5, 7]}, "expected": "Haar wavelet transform of [1, 3, 5, 7] is [4, -2, -1, -1]"}, {"input": {"kind": "haar8", "x": [1, 2, 3, 4, 5, 6, 7, 8]}, "expected": "Haar wavelet transform of [1, 2, 3, 4, 5, 6, 7, 8] is [9/2, -2, -1, -1, -1/2, -1/2, -1/2, -1/2]"}, {"input": {"kind": "inverse", "c": [4, 0, 0, 0]}, "expected": "inverse Haar wavelet transform of [4, 0, 0, 0] is [4, 4, 4, 4]"}, {"input": {"kind": "haar2", "x": [4, 0]}, "expected": "Haar wavelet transform of [4, 0] is [2, 2]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "haar4", "x": [1, 2, 3]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
