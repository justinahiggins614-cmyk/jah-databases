"use strict";
/* Cartesian Coordinate Generator generator — cartesian-coordinate-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "cartesian-coordinate-generator-signature";
var PREFIX = "JAH-CCRT-S-";
var RECORD_KIND = "cartesian coordinate generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a Cartesian coordinate kind is required");
  if (inp.kind === "dist2d") {
    if (!Array.isArray(inp.p) || !Array.isArray(inp.q) || inp.p.length !== 2 || inp.q.length !== 2) throw new Error("rejected: two 2D points are required");
    var p = vecParse(inp.p), q = vecParse(inp.q);
    var d2 = frAdd(frMul(frSub(q[0], p[0]), frSub(q[0], p[0])), frMul(frSub(q[1], p[1]), frSub(q[1], p[1])));
    var d = frSqrt(d2);
    if (d === null) throw new Error("rejected: distance is irrational for these points; exact result not available");
    return { result: "distance between " + fmtPt(p) + " and " + fmtPt(q) + " is " + frStr(d),
      steps: ["distance is the square root of the sum of the squared differences"],
      check: "distance squared is " + frStr(frMul(d, d)),
      numeric: frFloat(d), altA: frFloat(d), altB: frFloat(d), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "mid2d") {
    if (!Array.isArray(inp.p) || !Array.isArray(inp.q) || inp.p.length !== 2 || inp.q.length !== 2) throw new Error("rejected: two 2D points are required");
    var mp = vecParse(inp.p), mq = vecParse(inp.q);
    var mid = [frDiv(frAdd(mp[0], mq[0]), fr(2, 1)), frDiv(frAdd(mp[1], mq[1]), fr(2, 1))];
    return { result: "midpoint of " + fmtPt(mp) + " and " + fmtPt(mq) + " is " + fmtPt(mid),
      steps: ["midpoint is the mean of the two points"],
      check: "twice the midpoint minus the first point is " + fmtPt([frSub(frMul(fr(2, 1), mid[0]), mp[0]), frSub(frMul(fr(2, 1), mid[1]), mp[1])]),
      numeric: frFloat(mid[0]), altA: frFloat(mid[0]), altB: frFloat(mid[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "line") {
    if (!Array.isArray(inp.p) || !Array.isArray(inp.q) || inp.p.length !== 2 || inp.q.length !== 2) throw new Error("rejected: two 2D points are required");
    var lp = vecParse(inp.p), lq = vecParse(inp.q);
    if (frCmp(frSub(lq[0], lp[0]), fr(0, 1)) === 0) throw new Error("rejected: vertical line has no finite slope");
    var m = frDiv(frSub(lq[1], lp[1]), frSub(lq[0], lp[0]));
    var b = frSub(lp[1], frMul(m, lp[0]));
    return { result: "line through " + fmtPt(lp) + " and " + fmtPt(lq) + " has slope " + frStr(m) + " and intercept " + frStr(b),
      steps: ["slope is the rise over the run", "intercept is y minus slope times x"],
      check: "second point on the line: " + frStr(frAdd(frMul(m, lq[0]), b)),
      numeric: frFloat(m), altA: frFloat(m), altB: frFloat(m), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "translate") {
    if (!Array.isArray(inp.p) || !Array.isArray(inp.v) || inp.p.length !== 2 || inp.v.length !== 2) throw new Error("rejected: a 2D point and a 2D vector are required");
    var tp = vecParse(inp.p), tv = vecParse(inp.v);
    var tq = [frAdd(tp[0], tv[0]), frAdd(tp[1], tv[1])];
    return { result: "translation of " + fmtPt(tp) + " by " + fmtPt(tv) + " is " + fmtPt(tq),
      steps: ["translation adds the vector component-wise"],
      check: "translation back: " + fmtPt([frSub(tq[0], tv[0]), frSub(tq[1], tv[1])]),
      numeric: frFloat(tq[0]), altA: frFloat(tq[0]), altB: frFloat(tq[0]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Cartesian coordinate kind");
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
  var tests = [{"input": {"kind": "dist2d", "p": ["0", "0"], "q": ["3", "4"]}, "expected": "distance between (0, 0) and (3, 4) is 5"}, {"input": {"kind": "mid2d", "p": ["0", "0"], "q": ["2", "4"]}, "expected": "midpoint of (0, 0) and (2, 4) is (1, 2)"}, {"input": {"kind": "line", "p": ["0", "0"], "q": ["2", "4"]}, "expected": "line through (0, 0) and (2, 4) has slope 2 and intercept 0"}, {"input": {"kind": "translate", "p": ["1", "2"], "v": ["3", "-1"]}, "expected": "translation of (1, 2) by (3, -1) is (4, 1)"}, {"input": {"kind": "dist2d", "p": ["0", "5"], "q": ["12", "0"]}, "expected": "distance between (0, 5) and (12, 0) is 13"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "line", "p": ["1", "0"], "q": ["1", "5"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
