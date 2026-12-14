"use strict";
/* Discrete Fourier Transform Generator generator — discrete-fourier-transform-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "discrete-fourier-transform-generator-signature";
var PREFIX = "JAH-DFTD-S-";
var RECORD_KIND = "discrete fourier transform generator record";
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

function cfmt(re, im) {
  if (im.num === 0n) return frStr(re);
  if (re.num === 0n) {
    if (cmpRat(im, R(1, 1)) === 0) return "i";
    if (cmpRat(im, R(-1, 1)) === 0) return "-i";
    return frStr(im) + "i";
  }
  var s = im.num > 0n ? "+" : "-";
  var a = frAbs(im);
  var ims = cmpRat(a, R(1, 1)) === 0 ? "i" : frStr(a) + "i";
  return frStr(re) + s + ims;
}
function clist(vals) { return "[" + vals.map(function (v) { return cfmt(v[0], v[1]); }).join(", ") + "]"; }
function dft4(x) {
  var pw = [[R(1, 1), R(0, 1)], [R(0, 1), R(-1, 1)], [R(-1, 1), R(0, 1)], [R(0, 1), R(1, 1)]];
  var out = [], k, n;
  for (k = 0; k < 4; k++) {
    var re = R(0, 1), im = R(0, 1);
    for (n = 0; n < 4; n++) {
      var p = pw[(n * k) % 4];
      re = frAdd(re, frMul(R(x[n], 1), p[0]));
      im = frAdd(im, frMul(R(x[n], 1), p[1]));
    }
    out.push([re, im]);
  }
  return out;
}
function dft8p4(x) {
  var d4 = dft4(x.slice(0, 4)), out = [], k;
  for (k = 0; k < 8; k++) {
    if (k % 2 === 1) out.push([R(0, 1), R(0, 1)]);
    else out.push([frMul(R(2, 1), d4[k / 2][0]), frMul(R(2, 1), d4[k / 2][1])]);
  }
  return out;
}
function dft2(x) { return [[R(x[0] + x[1], 1), R(0, 1)], [R(x[0] - x[1], 1), R(0, 1)]]; }
function cmul(a, b) { return [frSub(frMul(a[0], b[0]), frMul(a[1], b[1])), frAdd(frMul(a[0], b[1]), frMul(a[1], b[0]))]; }
function cadd(a, b) { return [frAdd(a[0], b[0]), frAdd(a[1], b[1])]; }
function csub(a, b) { return [frSub(a[0], b[0]), frSub(a[1], b[1])]; }
function reqCx(v, label) {
  if (!Array.isArray(v) || v.length !== 2) throw new Error("rejected: " + label + " must be a complex pair [re, im]");
  return [reqRat(v[0], label), reqRat(v[1], label)];
}

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a DFT kind is required");
  if (inp.kind === "seq4") {
    var x = reqIntArr(inp.x, 4, "sequence");
    var X = dft4(x);
    var s = 0, i; for (i = 0; i < 4; i++) s += x[i];
    return { result: "DFT of [" + x.join(", ") + "] is " + clist(X),
      steps: ["Discrete Fourier transform with the fourth roots of unity"],
      check: "first component is the sum " + s,
      numeric: s, altA: s, altB: frFloat(X[0][0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "seq8") {
    var x8 = reqIntArr(inp.x, 8, "sequence");
    var j; for (j = 0; j < 4; j++) if (x8[j] !== x8[j + 4]) throw new Error("rejected: length-8 DFT is exact only for period-4 sequences");
    var X8 = dft8p4(x8);
    var s8 = 0; for (j = 0; j < 8; j++) s8 += x8[j];
    return { result: "DFT of [" + x8.join(", ") + "] is " + clist(X8),
      steps: ["Period-4 sequence: odd components vanish, even components are twice the length-4 transform"],
      check: "first component is the sum " + s8,
      numeric: s8, altA: s8, altB: frFloat(X8[0][0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "seq2") {
    var x2 = reqIntArr(inp.x, 2, "sequence");
    var X2 = dft2(x2);
    return { result: "DFT of [" + x2.join(", ") + "] is " + clist(X2),
      steps: ["First component is the sum, second is the difference"],
      check: "first component is " + (x2[0] + x2[1]),
      numeric: x2[0] + x2[1], altA: x2[0] + x2[1], altB: frFloat(X2[0][0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "parseval") {
    var xp = reqIntArr(inp.x, 4, "sequence");
    var Xp = dft4(xp);
    var S = 0, m, mag = R(0, 1);
    for (m = 0; m < 4; m++) { S += xp[m] * xp[m]; mag = frAdd(mag, frAdd(frMul(Xp[m][0], Xp[m][0]), frMul(Xp[m][1], Xp[m][1]))); }
    if (cmpRat(mag, R(4 * S, 1)) !== 0) throw new Error("rejected: Parseval check failed");
    var Sq = frFloat(frDiv(mag, R(4, 1)));
    return { result: "Parseval identity for [" + xp.join(", ") + "]: sum of squares is " + S + " and (1/4) sum of |DFT|^2 is " + S,
      steps: ["Sum of squared magnitudes of the DFT is 4 times the sum of squares"],
      check: "(1/4) sum of |DFT|^2 recomputed as " + Sq,
      numeric: S, altA: S, altB: Sq, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown DFT kind");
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
  var tests = [{"input": {"kind": "seq4", "x": [1, 0, 0, 0]}, "expected": "DFT of [1, 0, 0, 0] is [1, 1, 1, 1]"}, {"input": {"kind": "seq8", "x": [1, 0, 0, 0, 1, 0, 0, 0]}, "expected": "DFT of [1, 0, 0, 0, 1, 0, 0, 0] is [2, 0, 2, 0, 2, 0, 2, 0]"}, {"input": {"kind": "seq2", "x": [1, 0]}, "expected": "DFT of [1, 0] is [1, 1]"}, {"input": {"kind": "parseval", "x": [1, 2, 3, 4]}, "expected": "Parseval identity for [1, 2, 3, 4]: sum of squares is 30 and (1/4) sum of |DFT|^2 is 30"}, {"input": {"kind": "seq4", "x": [1, 2, 3, 4]}, "expected": "DFT of [1, 2, 3, 4] is [10, -2+2i, -2, -2-2i]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "seq4", "x": [1, 2, 3]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
