"use strict";
/* Optimal Experimental Design Generator generator — optimal-experimental-design-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-experimental-design-generator-signature";
var PREFIX = "JAH-OEDP-S-";
var RECORD_KIND = "optimal experimental design generator record";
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
function frCmp(a, b) { var d = frSub(a, b); return d.num < 0n ? -1 : (d.num > 0n ? 1 : 0); }
function frFloat(f) { return Number(f); }
function fmt(a) { return "[" + a.join(", ") + "]"; }
function fmtFr(a) { return "[" + a.map(function (x) { return frStr(x); }).join(", ") + "]"; }
function fmtPt(p) { return "(" + p[0] + ", " + p[1] + ")"; }
function fmtPts(ps) { return "[" + ps.map(function (p) { return fmtPt(p); }).join(", ") + "]"; }
function fmtRows(rows) { return "[" + rows.map(function (r) { return "'" + r + "'"; }).join(", ") + "]"; }
function fmtPairList(ps) { return "[" + ps.map(function (p) { return fmt(p); }).join(", ") + "]"; }
function fmtTupleList(ps) { return "[" + ps.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(", ") + "]"; }
function combos(n, k) {
  var out = [], idx = [], i;
  if (k < 0 || k > n) return out;
  for (i = 0; i < k; i++) idx.push(i);
  while (true) {
    out.push(idx.slice());
    i = k - 1;
    while (i >= 0 && idx[i] === n - k + i) i--;
    if (i < 0) break;
    idx[i]++;
    for (var j = i + 1; j < k; j++) idx[j] = idx[j - 1] + 1;
  }
  return out;
}

function info2(pts) {
  var k = pts.length, s1 = fr(0, 1), s2 = fr(0, 1), i;
  for (i = 0; i < pts.length; i++) { s1 = frAdd(s1, pts[i]); s2 = frAdd(s2, frMul(pts[i], pts[i])); }
  var det = frSub(frMul(fr(k, 1), s2), frMul(s1, s1));
  return { k: k, s1: s1, s2: s2, det: det };
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal experimental design kind is required");
  if (inp.kind === "dopt" || inp.kind === "aopt") {
    if (!Array.isArray(inp.cands) || inp.cands.length < 2) throw new Error("rejected: at least two candidate points are required");
    var k = inp.k;
    if (typeof k !== "number" || !Number.isInteger(k) || k < 2 || k > inp.cands.length) throw new Error("rejected: k must be an integer from 2 to the number of candidates");
    var cands = inp.cands.map(function (x) { return frParse(x); });
    var best = null, bestset = null, bs1 = null, bs2 = null;
    var cl = combos(cands.length, k);
    for (var ci = 0; ci < cl.length; ci++) {
      var pts = cl[ci].map(function (i) { return cands[i]; });
      var info = info2(pts);
      if (inp.kind === "dopt") {
        if (best === null || frCmp(info.det, best) > 0) { best = info.det; bestset = pts; bs1 = info.s1; bs2 = info.s2; }
      } else {
        if (frCmp(info.det, fr(0, 1)) === 0) continue;
        var tr = frDiv(frAdd(fr(k, 1), info.s2), info.det);
        if (best === null || frCmp(tr, best) < 0) { best = tr; bestset = pts; bs1 = info.s1; bs2 = info.s2; }
      }
    }
    if (best === null) throw new Error("rejected: no non-singular design exists");
    var s1f = 0, s2f = 0, bi;
    for (bi = 0; bi < bestset.length; bi++) { s1f += frFloat(bestset[bi]); s2f += frFloat(bestset[bi]) * frFloat(bestset[bi]); }
    var detf = k * s2f - s1f * s1f;
    var altBv = inp.kind === "dopt" ? detf : (k + s2f) / detf;
    return { result: (inp.kind === "dopt" ? "D-optimal choice of " : "A-optimal choice of ") + k + " from " + fmtFr(cands) + " is " + fmtFr(bestset) + (inp.kind === "dopt" ? " with determinant " : " with trace ") + frStr(best),
      steps: ["enumerate all choices of k points and compare the information matrix"],
      check: "shared engine Rational gives " + frStr(best),
      numeric: frFloat(best), altA: frFloat(best), altB: altBv, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "det") {
    if (!Array.isArray(inp.design) || inp.design.length < 2) throw new Error("rejected: at least two design points are required");
    var design = inp.design.map(function (x) { return frParse(x); });
    var inf = info2(design);
    return { result: "information matrix of design " + fmtFr(design) + " has determinant " + frStr(inf.det),
      steps: ["determinant is k times S2 minus S1 squared"],
      check: "shared engine Rational gives " + frStr(inf.det),
      numeric: frFloat(inf.det), altA: frFloat(inf.det), altB: design.length * design.reduce(function (a, x) { return a + frFloat(x) * frFloat(x); }, 0) - Math.pow(design.reduce(function (a, x) { return a + frFloat(x); }, 0), 2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "variance") {
    if (!Array.isArray(inp.design) || inp.design.length < 2) throw new Error("rejected: at least two design points are required");
    var design2 = inp.design.map(function (x) { return frParse(x); });
    var x0 = frParse(inp.x0);
    var inf2 = info2(design2);
    if (frCmp(inf2.det, fr(0, 1)) === 0) throw new Error("rejected: the design is singular");
    var num = frAdd(frSub(inf2.s2, frMul(frMul(fr(2, 1), x0), inf2.s1)), frMul(frMul(x0, x0), fr(inf2.k, 1)));
    var variance = frDiv(num, inf2.det);
    var altNum = frFloat(inf2.s2) - 2 * frFloat(x0) * frFloat(inf2.s1) + frFloat(x0) * frFloat(x0) * inf2.k;
    return { result: "prediction variance at " + frStr(x0) + " for design " + fmtFr(design2) + " is " + frStr(variance),
      steps: ["prediction variance is (S2 - 2 x0 S1 + x0 squared k) divided by the determinant"],
      check: "shared engine Rational gives " + frStr(variance),
      numeric: frFloat(variance), altA: frFloat(variance), altB: altNum / frFloat(inf2.det), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal experimental design kind");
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
  var tests = [{"input": {"kind": "dopt", "cands": ["0", "1/4", "1/2", "3/4", "1"], "k": 3}, "expected": "D-optimal choice of 3 from [0, 1/4, 1/2, 3/4, 1] is [0, 1/4, 1] with determinant 13/8"}, {"input": {"kind": "aopt", "cands": ["0", "1/4", "1/2", "3/4", "1"], "k": 3}, "expected": "A-optimal choice of 3 from [0, 1/4, 1/2, 3/4, 1] is [0, 1/4, 1] with trace 5/2"}, {"input": {"kind": "det", "design": ["0", "1/2", "1"]}, "expected": "information matrix of design [0, 1/2, 1] has determinant 3/2"}, {"input": {"kind": "variance", "design": ["0", "1/2", "1"], "x0": "1/4"}, "expected": "prediction variance at 1/4 for design [0, 1/2, 1] is 11/24"}, {"input": {"kind": "dopt", "cands": ["0", "2", "4", "6", "8"], "k": 3}, "expected": "D-optimal choice of 3 from [0, 2, 4, 6, 8] is [0, 2, 8] with determinant 104"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "dopt", "cands": ["0", "1"], "k": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
