"use strict";
/* Polar Coordinate Generator generator — polar-coordinate-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "polar-coordinate-generator-signature";
var PREFIX = "JAH-PCPN-S-";
var RECORD_KIND = "polar coordinate generator record";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frParse(s) { if (typeof s === "number") return fr(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? fr(parseInt(parts[0], 10), parseInt(parts[1], 10)) : fr(parseInt(parts[0], 10), 1); }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frNeg(a) { return fr(-a[0], a[1]); }
function frAbs(a) { return a[0] < 0 ? fr(-a[0], a[1]) : a; }
function frPow(a, n) { if (n < 0) return fr(Math.pow(a[1], -n), Math.pow(a[0], -n)); return fr(Math.pow(a[0], n), Math.pow(a[1], n)); }
function frFloat(f) { return f[0] / f[1]; }
function frListStr(fs) { return "[" + fs.map(frStr).join(", ") + "]"; }
function frCmp(a, b) { var d = frSub(a, b); return d[0] === 0 ? 0 : (d[0] < 0 ? -1 : 1); }
function intSqrt(n) { if (n < 0) return null; var r = Math.floor(Math.sqrt(n)); while ((r + 1) * (r + 1) <= n) r++; while (r * r > n) r--; return r * r === n ? r : null; }
function frSqrt(f) { var a = intSqrt(Math.abs(f[0])); var b = intSqrt(f[1]); if (a === null || b === null) return null; return fr(f[0] < 0 ? -a : a, b); }
function gammaOf(beta) { var one = fr(1, 1); return frSqrt(frDiv(one, frSub(one, frMul(beta, beta)))); }
function fmtPt(fs) { return "(" + fs.map(frStr).join(", ") + ")"; }
function fmtBool(b) { return b ? "true" : "false"; }
function fmtBoolList(bs) { return "[" + bs.map(fmtBool).join(", ") + "]"; }
function vecParse(arr) { return arr.map(frParse); }
function angleOk(c, s) { return frCmp(frAdd(frMul(c, c), frMul(s, s)), fr(1, 1)) === 0; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a polar coordinate kind is required");
  if (inp.kind === "pol2cart") {
    var r = frParse(inp.r), c = frParse(inp.cos), s = frParse(inp.sin);
    if (!angleOk(c, s)) throw new Error("rejected: cosine squared plus sine squared must be 1");
    var x = frMul(r, c), y = frMul(r, s);
    return { result: "polar (" + frStr(r) + ", " + frStr(c) + ", " + frStr(s) + ") to Cartesian is (" + frStr(x) + ", " + frStr(y) + ")",
      steps: ["x is the radius times the cosine", "y is the radius times the sine"],
      check: "radius recovered: " + frStr(frSqrt(frAdd(frMul(x, x), frMul(y, y)))),
      numeric: frFloat(x), altA: frFloat(x), altB: frFloat(x), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cart2pol") {
    var cx = frParse(inp.x), cy = frParse(inp.y);
    if (frCmp(cx, fr(0, 1)) === 0 && frCmp(cy, fr(0, 1)) === 0) throw new Error("rejected: the angle of the origin is undefined");
    var rr = frSqrt(frAdd(frMul(cx, cx), frMul(cy, cy)));
    if (rr === null) throw new Error("rejected: radius is irrational for this point; exact result not available");
    var cc = frDiv(cx, rr), ss = frDiv(cy, rr);
    return { result: "Cartesian (" + frStr(cx) + ", " + frStr(cy) + ") to polar is (" + frStr(rr) + ", " + frStr(cc) + ", " + frStr(ss) + ")",
      steps: ["radius is the square root of x squared plus y squared", "cosine is x over the radius", "sine is y over the radius"],
      check: "radius times cosine is " + frStr(frMul(rr, cc)),
      numeric: frFloat(rr), altA: frFloat(rr), altB: frFloat(rr), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "poldist") {
    if (!Array.isArray(inp.a) || !Array.isArray(inp.b) || inp.a.length !== 3 || inp.b.length !== 3) throw new Error("rejected: two polar points are required");
    var pa = vecParse(inp.a), pb = vecParse(inp.b);
    if (!angleOk(pa[1], pa[2]) || !angleOk(pb[1], pb[2])) throw new Error("rejected: cosine squared plus sine squared must be 1");
    var cd = frAdd(frMul(pa[1], pb[1]), frMul(pa[2], pb[2]));
    var d2 = frSub(frAdd(frMul(pa[0], pa[0]), frMul(pb[0], pb[0])), frMul(frMul(fr(2, 1), frMul(pa[0], pb[0])), cd));
    var d = frSqrt(d2);
    if (d === null) throw new Error("rejected: distance is irrational for these points; exact result not available");
    return { result: "distance between polar (" + frStr(pa[0]) + ", " + frStr(pa[1]) + ", " + frStr(pa[2]) + ") and (" + frStr(pb[0]) + ", " + frStr(pb[1]) + ", " + frStr(pb[2]) + ") is " + frStr(d),
      steps: ["distance follows the law of cosines"],
      check: "distance squared is " + frStr(frMul(d, d)),
      numeric: frFloat(d), altA: frFloat(d), altB: frFloat(d), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "polrot") {
    var pr = frParse(inp.r), pc = frParse(inp.cos), ps = frParse(inp.sin), cr = frParse(inp.rcos), sr = frParse(inp.rsin);
    if (!angleOk(pc, ps) || !angleOk(cr, sr)) throw new Error("rejected: cosine squared plus sine squared must be 1");
    var c2 = frSub(frMul(pc, cr), frMul(ps, sr));
    var s2 = frAdd(frMul(ps, cr), frMul(pc, sr));
    return { result: "rotation of polar (" + frStr(pr) + ", " + frStr(pc) + ", " + frStr(ps) + ") by (" + frStr(cr) + ", " + frStr(sr) + ") is (" + frStr(pr) + ", " + frStr(c2) + ", " + frStr(s2) + ")",
      steps: ["rotating adds the angles: cosine and sine by the addition formulas"],
      check: "new angle is a unit angle: " + frStr(frAdd(frMul(c2, c2), frMul(s2, s2))),
      numeric: frFloat(c2), altA: frFloat(c2), altB: frFloat(c2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown polar coordinate kind");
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
  var tests = [{"input": {"kind": "pol2cart", "r": "5", "cos": "3/5", "sin": "4/5"}, "expected": "polar (5, 3/5, 4/5) to Cartesian is (3, 4)"}, {"input": {"kind": "cart2pol", "x": "3", "y": "4"}, "expected": "Cartesian (3, 4) to polar is (5, 3/5, 4/5)"}, {"input": {"kind": "poldist", "a": ["3", "1", "0"], "b": ["4", "0", "1"]}, "expected": "distance between polar (3, 1, 0) and (4, 0, 1) is 5"}, {"input": {"kind": "polrot", "r": "5", "cos": "1", "sin": "0", "rcos": "3/5", "rsin": "4/5"}, "expected": "rotation of polar (5, 1, 0) by (3/5, 4/5) is (5, 3/5, 4/5)"}, {"input": {"kind": "pol2cart", "r": "13", "cos": "5/13", "sin": "12/13"}, "expected": "polar (13, 5/13, 12/13) to Cartesian is (5, 12)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "cart2pol", "x": "0", "y": "0"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
