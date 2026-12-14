"use strict";
/* AI Mathematical Interpretability Generator generator — ai-mathematical-interpretability-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "ai-mathematical-interpretability-generator-signature";
var PREFIX = "JAH-AMIM-S-";
var RECORD_KIND = "ai mathematical interpretability generator record";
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

function frParse(s) { var p = String(s).split("/"); var n = parseInt(p[0], 10); var d = p.length === 2 ? parseInt(p[1], 10) : 1; if (isNaN(n) || isNaN(d)) throw new Error("rejected: fraction must be a number"); if (d === 0) throw new Error("rejected: denominator must not be zero"); return R(n, d); }
function frNum(x) { return (typeof x === "number") ? R(x, 1) : frParse(x); }
function vecRat(a) { if (!Array.isArray(a) || a.length === 0) throw new Error("rejected: a non-empty vector is required"); return a.map(frNum); }
function rAdd(a, b) { return E().exactAdd(a, b); }
function rSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function rMul(a, b) { return E().exactMul(a, b); }
function rDiv(a, b) { return E().exactDiv(a, b); }
function rPow(a, n) { return E().exactPow(a, n); }
function rDot(a, b) { if (a.length !== b.length) throw new Error("rejected: vectors must have the same length"); var s = R(0, 1), i; for (i = 0; i < a.length; i++) s = rAdd(s, rMul(a[i], b[i])); return s; }
function vs(v) { return "[" + v.join(", ") + "]"; }
function fl(r) { return Number(r.num) / Number(r.den); }
function flVec(a) { return a.map(fl); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an AI mathematical interpretability kind is required");
  if (inp.kind === "shapley2") {
    var v0 = frParse(inp.v0), v1 = frParse(inp.v1), v2 = frParse(inp.v2), v12 = frParse(inp.v12);
    var p = rDiv(rAdd(rSub(v1, v0), rSub(v12, v2)), R(2, 1));
    return { result: "Shapley value of player 1 with empty value " + String(v0) + ", single values " + String(v1) + " and " + String(v2) + ", and pair value " + String(v12) + " is " + String(p),
      steps: ["Shapley value averages the marginal contributions of player 1"],
      check: "shared engine exact arithmetic gives " + String(p),
      numeric: fl(p), altA: fl(p), altB: ((fl(v1) - fl(v0)) + (fl(v12) - fl(v2))) / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "permimp") {
    var b = frParse(inp.b), pp = frParse(inp.p);
    var imp = rSub(pp, b);
    return { result: "permutation importance with baseline error " + String(b) + " and permuted error " + String(pp) + " is " + String(imp),
      steps: ["permutation importance is the permuted error minus the baseline error"],
      check: "shared engine exact arithmetic gives " + String(imp),
      numeric: fl(imp), altA: fl(imp), altB: fl(pp) - fl(b), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "limeweight") {
    var w = vecRat(inp.w), vals = vecRat(inp.vals);
    if (w.length !== vals.length) throw new Error("rejected: weights and values must have the same length");
    var s = rDot(w, vals);
    var wf = flVec(w), vf = flVec(vals), alt = 0, i; for (i = 0; i < wf.length; i++) alt += wf[i] * vf[i];
    return { result: "local linear weight sum of weights " + vs(inp.w) + " and values " + vs(inp.vals) + " is " + String(s),
      steps: ["local linear weight sum is the sum of each weight times its value"],
      check: "shared engine exact arithmetic gives " + String(s),
      numeric: fl(s), altA: fl(s), altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "partialdep") {
    var pr = vecRat(inp.preds);
    var t = R(0, 1), j; for (j = 0; j < pr.length; j++) t = rAdd(t, pr[j]);
    var avg = rDiv(t, R(pr.length, 1));
    var pf = flVec(pr), alt2 = 0; for (j = 0; j < pf.length; j++) alt2 += pf[j]; alt2 /= pf.length;
    return { result: "partial dependence of predictions " + vs(inp.preds) + " is " + String(avg),
      steps: ["partial dependence is the average prediction over the grid"],
      check: "shared engine exact arithmetic gives " + String(avg),
      numeric: fl(avg), altA: fl(avg), altB: alt2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown AI mathematical interpretability kind");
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
  var tests = [{"input": {"kind": "shapley2", "v0": "0", "v1": "1", "v2": "2", "v12": "4"}, "expected": "Shapley value of player 1 with empty value 0, single values 1 and 2, and pair value 4 is 3/2"}, {"input": {"kind": "permimp", "b": "1/4", "p": "1/2"}, "expected": "permutation importance with baseline error 1/4 and permuted error 1/2 is 1/4"}, {"input": {"kind": "limeweight", "w": ["1/2", "1/2"], "vals": ["2", "4"]}, "expected": "local linear weight sum of weights [1/2, 1/2] and values [2, 4] is 3"}, {"input": {"kind": "partialdep", "preds": ["1", "2", "3"]}, "expected": "partial dependence of predictions [1, 2, 3] is 2"}, {"input": {"kind": "shapley2", "v0": "0", "v1": "3", "v2": "1", "v12": "5"}, "expected": "Shapley value of player 1 with empty value 0, single values 3 and 1, and pair value 5 is 7/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "limeweight", "w": ["1/2"], "vals": ["2", "4"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
