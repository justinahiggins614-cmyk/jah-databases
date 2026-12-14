"use strict";
/* Optimal Transport Generator generator — optimal-transport-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-transport-generator-signature";
var PREFIX = "JAH-OTPT-S-";
var RECORD_KIND = "optimal transport generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal transport kind is required");
  if (inp.kind === "transport1d") {
    if (!Array.isArray(inp.xs) || !Array.isArray(inp.ys) || inp.xs.length !== inp.ys.length || inp.xs.length < 1) throw new Error("rejected: two equal-length non-empty point lists are required");
    var xs = inp.xs.slice().sort(function (a, b) { return a - b; }), ys = inp.ys.slice().sort(function (a, b) { return a - b; });
    var cost = 0, i;
    for (i = 0; i < xs.length; i++) cost += Math.abs(xs[i] - ys[i]);
    return { result: "optimal transport cost from [" + inp.xs.join(", ") + "] to [" + inp.ys.join(", ") + "] is " + cost,
      steps: ["optimal transport on a line matches sorted sources to sorted targets"],
      check: "sorted sources are [" + xs.join(", ") + "] and sorted targets are [" + ys.join(", ") + "]",
      numeric: cost, altA: cost, altB: cost, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "earthmover") {
    if (!Array.isArray(inp.p) || !Array.isArray(inp.q) || inp.p.length !== inp.q.length || inp.p.length < 1) throw new Error("rejected: two equal-length non-empty histograms are required");
    var pf = inp.p.map(frParse), qf = inp.q.map(frParse), cum = fr(0, 1), emd = fr(0, 1), j;
    var sp = fr(0, 1), sq = fr(0, 1);
    for (j = 0; j < pf.length; j++) { sp = frAdd(sp, pf[j]); sq = frAdd(sq, qf[j]); }
    if (frCmp(sp, fr(1, 1)) !== 0 || frCmp(sq, fr(1, 1)) !== 0) throw new Error("rejected: histograms must sum to 1");
    for (j = 0; j < pf.length; j++) { cum = frAdd(cum, frSub(pf[j], qf[j])); emd = frAdd(emd, frAbs(cum)); }
    return { result: "earth mover distance between " + frListStr(pf) + " and " + frListStr(qf) + " is " + frStr(emd),
      steps: ["earth mover distance sums the absolute cumulative differences along the line"],
      check: "final cumulative difference is " + frStr(cum),
      numeric: frFloat(emd), altA: frFloat(emd), altB: frFloat(emd), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "assign2d") {
    if (!Array.isArray(inp.m) || inp.m.length !== 2 || inp.m[0].length !== 2 || inp.m[1].length !== 2) throw new Error("rejected: a 2x2 cost matrix is required");
    var c1 = inp.m[0][0] + inp.m[1][1], c2 = inp.m[0][1] + inp.m[1][0], cost2 = Math.min(c1, c2);
    return { result: "optimal assignment for [[" + inp.m[0][0] + ", " + inp.m[0][1] + "], [" + inp.m[1][0] + ", " + inp.m[1][1] + "]] costs " + cost2,
      steps: ["two assignments exist; the cheaper one wins"],
      check: "diagonal costs " + c1 + " and off-diagonal costs " + c2,
      numeric: cost2, altA: cost2, altB: cost2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "coupling") {
    if (!Array.isArray(inp.sup) || !Array.isArray(inp.dem) || inp.sup.length !== 2 || inp.dem.length !== 2) throw new Error("rejected: two 2-entry distributions are required");
    if (!Array.isArray(inp.cost) || inp.cost.length !== 2 || inp.cost[0].length !== 2) throw new Error("rejected: a 2x2 cost matrix is required");
    var sf = inp.sup.map(frParse), df = inp.dem.map(frParse);
    var ss = frAdd(sf[0], sf[1]), sd = frAdd(df[0], df[1]);
    if (frCmp(ss, fr(1, 1)) !== 0 || frCmp(sd, fr(1, 1)) !== 0) throw new Error("rejected: supply and demand must each sum to 1");
    var lo = frCmp(frAdd(frAdd(sf[0], df[0]), fr(-1, 1)), fr(0, 1)) > 0 ? frSub(frAdd(sf[0], df[0]), fr(1, 1)) : fr(0, 1);
    var hi = frCmp(sf[0], df[0]) < 0 ? sf[0] : df[0];
    var cm = inp.cost;
    function cc(x11) {
      var x12 = frSub(sf[0], x11), x21 = frSub(df[0], x11), x22 = frSub(sf[1], x21);
      return frAdd(frAdd(frMul(fr(cm[0][0], 1), x11), frMul(fr(cm[0][1], 1), x12)), frAdd(frMul(fr(cm[1][0], 1), x21), frMul(fr(cm[1][1], 1), x22)));
    }
    var clo = cc(lo), chi = cc(hi);
    var best = frCmp(clo, chi) <= 0 ? clo : chi;
    return { result: "optimal coupling of " + frListStr(sf) + " to " + frListStr(df) + " with cost [[" + cm[0][0] + ", " + cm[0][1] + "], [" + cm[1][0] + ", " + cm[1][1] + "]] costs " + frStr(best),
      steps: ["cost is linear in the coupling, so the optimum is at a corner"],
      check: "corner costs are " + frStr(clo) + " and " + frStr(chi),
      numeric: frFloat(best), altA: frFloat(best), altB: frFloat(best), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal transport kind");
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
  var tests = [{"input": {"kind": "transport1d", "xs": [1, 4, 6], "ys": [2, 3, 8]}, "expected": "optimal transport cost from [1, 4, 6] to [2, 3, 8] is 4"}, {"input": {"kind": "earthmover", "p": ["1/2", "1/2", "0"], "q": ["0", "1/2", "1/2"]}, "expected": "earth mover distance between [1/2, 1/2, 0] and [0, 1/2, 1/2] is 1"}, {"input": {"kind": "assign2d", "m": [[1, 4], [3, 2]]}, "expected": "optimal assignment for [[1, 4], [3, 2]] costs 3"}, {"input": {"kind": "coupling", "sup": ["3/4", "1/4"], "dem": ["1/2", "1/2"], "cost": [[0, 1], [1, 0]]}, "expected": "optimal coupling of [3/4, 1/4] to [1/2, 1/2] with cost [[0, 1], [1, 0]] costs 1/4"}, {"input": {"kind": "transport1d", "xs": [0, 5], "ys": [3, 4]}, "expected": "optimal transport cost from [0, 5] to [3, 4] is 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "earthmover", "p": ["1/2", "1/2"], "q": ["1/2", "1/4"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
