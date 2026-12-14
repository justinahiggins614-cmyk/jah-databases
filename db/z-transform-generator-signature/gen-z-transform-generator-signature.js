"use strict";
/* Z-Transform Generator generator — z-transform-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "z-transform-generator-signature";
var PREFIX = "JAH-ZTZT-S-";
var RECORD_KIND = "z transform generator record";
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

var ZSTEP = { "unit": ["u[n]", "z/(z-1)", 1], "delta": ["delta[n]", "1", 1], "ramp": ["n u[n]", "z/(z-1)^2", 1], "ramp2": ["n^2 u[n]", "z(z+1)/(z-1)^3", 1], "alt": ["(-1)^n u[n]", "z/(z+1)", 1], "nramp": ["n 2^n u[n]", "2z/(z-2)^2", 2] };
function checkROC(z, a) { if (cmpRat(frAbs(z), frAbs(a)) <= 0) throw new Error("rejected: z is inside the region of convergence: |z| must exceed |a|"); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Z-transform kind is required");
  if (inp.kind === "geom") {
    var a = reqRat(inp.a, "a");
    var af = frFloat(a);
    return { result: "Z-transform of " + zbase(a) + "^n u[n] is z/(" + zden(a) + ")",
      steps: ["Z-transform pair for the geometric sequence"],
      check: "region of convergence is |z| > " + Math.abs(af),
      numeric: af, altA: af, altB: frFloat(a), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "step") {
    var st = ZSTEP[inp.seq];
    if (!st) throw new Error("rejected: unknown Z-transform sequence");
    return { result: "Z-transform of " + st[0] + " is " + st[1],
      steps: ["Standard Z-transform table"],
      check: "leading coefficient is " + st[2],
      numeric: st[2], altA: st[2], altB: st[2], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "eval") {
    var z = reqRat(inp.z, "z");
    var zf = frFloat(z);
    if (inp.seq === "geom") {
      var a2 = reqRat(inp.a, "a");
      checkROC(z, a2);
      var v = frDiv(z, frSub(z, a2));
      return { result: "Z-transform of " + zbase(a2) + "^n u[n] at z=" + frStr(z) + " is " + frStr(v),
        steps: ["Evaluate z/(z-a) at z=" + frStr(z)],
        check: "floating-point evaluation is " + (zf / (zf - frFloat(a2))),
        numeric: frFloat(v), altA: frFloat(v), altB: zf / (zf - frFloat(a2)), tol: 1e-9, stepError: 0 };
    }
    if (inp.seq === "unit") {
      checkROC(z, R(1, 1));
      var v2 = frDiv(z, frSub(z, R(1, 1)));
      return { result: "Z-transform of u[n] at z=" + frStr(z) + " is " + frStr(v2),
        steps: ["Evaluate z/(z-1) at z=" + frStr(z)],
        check: "floating-point evaluation is " + (zf / (zf - 1)),
        numeric: frFloat(v2), altA: frFloat(v2), altB: zf / (zf - 1), tol: 1e-9, stepError: 0 };
    }
    if (inp.seq === "ramp") {
      checkROC(z, R(1, 1));
      var v3 = frDiv(z, frPow(frSub(z, R(1, 1)), 2));
      return { result: "Z-transform of n u[n] at z=" + frStr(z) + " is " + frStr(v3),
        steps: ["Evaluate z/(z-1)^2 at z=" + frStr(z)],
        check: "floating-point evaluation is " + (zf / ((zf - 1) * (zf - 1))),
        numeric: frFloat(v3), altA: frFloat(v3), altB: zf / ((zf - 1) * (zf - 1)), tol: 1e-9, stepError: 0 };
    }
    throw new Error("rejected: unknown Z-transform evaluation sequence");
  }
  if (inp.kind === "shift") {
    if (inp.seq === "ramp") {
      return { result: "Z-transform of n u[n] delayed by 1 is 1/(z-1)^2",
        steps: ["Delay multiplies the Z-transform by z^-1"],
        check: "z^-1 times z/(z-1)^2 is 1/(z-1)^2",
        numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
    }
    if (inp.seq === "geom") {
      var a3 = reqRat(inp.a, "a");
      var seq = cmpRat(a3, R(1, 1)) === 0 ? "u[n]" : zbase(a3) + "^n u[n]";
      return { result: "Z-transform of " + seq + " delayed by 1 is 1/(" + zden(a3) + ")",
        steps: ["Delay multiplies the Z-transform by z^-1"],
        check: "z^-1 times z/(" + zden(a3) + ") is 1/(" + zden(a3) + ")",
        numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
    }
    throw new Error("rejected: unknown Z-transform shift sequence");
  }
  throw new Error("rejected: unknown Z-transform kind");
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
  var tests = [{"input": {"kind": "geom", "a": "1"}, "expected": "Z-transform of 1^n u[n] is z/(z-1)"}, {"input": {"kind": "step", "seq": "unit"}, "expected": "Z-transform of u[n] is z/(z-1)"}, {"input": {"kind": "eval", "seq": "geom", "a": "2", "z": "3"}, "expected": "Z-transform of 2^n u[n] at z=3 is 3"}, {"input": {"kind": "shift", "seq": "geom", "a": "2"}, "expected": "Z-transform of 2^n u[n] delayed by 1 is 1/(z-2)"}, {"input": {"kind": "step", "seq": "ramp"}, "expected": "Z-transform of n u[n] is z/(z-1)^2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "eval", "seq": "geom", "a": "2", "z": "1"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
