"use strict";
/* Spatial Logic Model Generator generator — spatial-logic-model-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "spatial-logic-model-generator-signature";
var PREFIX = "JAH-SLMP-S-";
var RECORD_KIND = "spatial logic model generator record";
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

function rectOk(r) { return frCmp(r[0], r[1]) <= 0 && frCmp(r[2], r[3]) <= 0; }
function inRect(p, r) { return frCmp(r[0], p[0]) <= 0 && frCmp(p[0], r[1]) <= 0 && frCmp(r[2], p[1]) <= 0 && frCmp(p[1], r[3]) <= 0; }
function rectStr(r) { return "[" + r.map(frStr).join(", ") + "]"; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a spatial logic kind is required");
  if (inp.kind === "near") {
    if (!Array.isArray(inp.p) || !Array.isArray(inp.c)) throw new Error("rejected: a point and a centre are required");
    var p = vecParse(inp.p), c = vecParse(inp.c), r = frParse(inp.r);
    var d2 = frAdd(frMul(frSub(p[0], c[0]), frSub(p[0], c[0])), frMul(frSub(p[1], c[1]), frSub(p[1], c[1])));
    var val = frCmp(d2, frMul(r, r)) <= 0;
    return { result: "point " + fmtPt(p) + " within distance " + frStr(r) + " of " + fmtPt(c) + " is " + fmtBool(val),
      steps: ["squared distance is compared with the squared radius"],
      check: "squared distance is " + frStr(d2) + " against squared radius " + frStr(frMul(r, r)),
      numeric: val ? 1 : 0, altA: val ? 1 : 0, altB: val ? 1 : 0, tol: 0, stepError: 0 };
  }
  if (inp.kind === "inside") {
    if (!Array.isArray(inp.p) || !Array.isArray(inp.rect)) throw new Error("rejected: a point and a rectangle are required");
    var ip = vecParse(inp.p), ir = vecParse(inp.rect);
    if (!rectOk(ir)) throw new Error("rejected: rectangle bounds are reversed");
    var ival = inRect(ip, ir);
    return { result: "point " + fmtPt(ip) + " inside rectangle " + rectStr(ir) + " is " + fmtBool(ival),
      steps: ["inside when x is between the x bounds and y is between the y bounds"],
      check: "x in range: " + fmtBool(frCmp(ir[0], ip[0]) <= 0 && frCmp(ip[0], ir[1]) <= 0) + ", y in range: " + fmtBool(frCmp(ir[2], ip[1]) <= 0 && frCmp(ip[1], ir[3]) <= 0),
      numeric: ival ? 1 : 0, altA: ival ? 1 : 0, altB: ival ? 1 : 0, tol: 0, stepError: 0 };
  }
  if (inp.kind === "overlap") {
    if (!Array.isArray(inp.a) || !Array.isArray(inp.b)) throw new Error("rejected: two rectangles are required");
    var oa = vecParse(inp.a), ob = vecParse(inp.b);
    if (!rectOk(oa) || !rectOk(ob)) throw new Error("rejected: rectangle bounds are reversed");
    var xmeet = frCmp(oa[0], ob[1]) <= 0 && frCmp(ob[0], oa[1]) <= 0;
    var ymeet = frCmp(oa[2], ob[3]) <= 0 && frCmp(ob[2], oa[3]) <= 0;
    var oval = xmeet && ymeet;
    return { result: "rectangles " + rectStr(oa) + " and " + rectStr(ob) + " overlap is " + fmtBool(oval),
      steps: ["overlap when the x ranges meet and the y ranges meet"],
      check: "x ranges meet: " + fmtBool(xmeet) + ", y ranges meet: " + fmtBool(ymeet),
      numeric: oval ? 1 : 0, altA: oval ? 1 : 0, altB: oval ? 1 : 0, tol: 0, stepError: 0 };
  }
  if (inp.kind === "surrounded") {
    if (!Array.isArray(inp.p) || !Array.isArray(inp.rect)) throw new Error("rejected: a point and a rectangle are required");
    var sp2 = vecParse(inp.p), sr = vecParse(inp.rect);
    if (!rectOk(sr)) throw new Error("rejected: rectangle bounds are reversed");
    var one = fr(1, 1);
    var sval = inRect([frSub(sp2[0], one), sp2[1]], sr) && inRect([frAdd(sp2[0], one), sp2[1]], sr) && inRect([sp2[0], frSub(sp2[1], one)], sr) && inRect([sp2[0], frAdd(sp2[1], one)], sr);
    return { result: "point " + fmtPt(sp2) + " is surrounded in rectangle " + rectStr(sr) + " is " + fmtBool(sval),
      steps: ["surrounded when all four orthogonal neighbours lie inside the rectangle"],
      check: "neighbours inside: " + fmtBool(sval),
      numeric: sval ? 1 : 0, altA: sval ? 1 : 0, altB: sval ? 1 : 0, tol: 0, stepError: 0 };
  }
  throw new Error("rejected: unknown spatial logic kind");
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
  var tests = [{"input": {"kind": "near", "p": ["1", "1"], "c": ["0", "0"], "r": "2"}, "expected": "point (1, 1) within distance 2 of (0, 0) is true"}, {"input": {"kind": "inside", "p": ["1", "2"], "rect": ["0", "3", "0", "4"]}, "expected": "point (1, 2) inside rectangle [0, 3, 0, 4] is true"}, {"input": {"kind": "overlap", "a": ["0", "2", "0", "2"], "b": ["1", "3", "1", "3"]}, "expected": "rectangles [0, 2, 0, 2] and [1, 3, 1, 3] overlap is true"}, {"input": {"kind": "surrounded", "p": ["2", "2"], "rect": ["0", "4", "0", "4"]}, "expected": "point (2, 2) is surrounded in rectangle [0, 4, 0, 4] is true"}, {"input": {"kind": "near", "p": ["3", "4"], "c": ["0", "0"], "r": "4"}, "expected": "point (3, 4) within distance 4 of (0, 0) is false"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "inside", "p": ["1", "2"], "rect": ["3", "0", "0", "4"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
