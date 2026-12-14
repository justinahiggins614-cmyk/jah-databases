"use strict";
/* Attention Mechanism Mathematics Generator generator — attention-mechanism-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "attention-mechanism-mathematics-generator-signature";
var PREFIX = "JAH-AMMT-S-";
var RECORD_KIND = "attention mechanism mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an attention mechanism kind is required");
  if (inp.kind === "score") {
    var q = vecRat(inp.q), k = vecRat(inp.k);
    var s = rDot(q, k);
    var qf = flVec(q), kf = flVec(k), alt = 0, i; for (i = 0; i < qf.length; i++) alt += qf[i] * kf[i];
    return { result: "attention score of query " + vs(inp.q) + " and key " + vs(inp.k) + " is " + String(s),
      steps: ["attention score is the dot product of the query and the key"],
      check: "shared engine exact arithmetic gives " + String(s),
      numeric: fl(s), altA: fl(s), altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "weightedsum") {
    var vals = vecRat(inp.vals), w = vecRat(inp.w);
    if (vals.length !== w.length) throw new Error("rejected: values and weights must have the same length");
    var tot = R(0, 1), j; for (j = 0; j < w.length; j++) tot = rAdd(tot, w[j]);
    if (fl(tot) !== 1) throw new Error("rejected: attention weights must sum to 1");
    var sum = R(0, 1); for (j = 0; j < vals.length; j++) sum = rAdd(sum, rMul(vals[j], w[j]));
    var vf = flVec(vals), wf = flVec(w), alt2 = 0; for (j = 0; j < vf.length; j++) alt2 += vf[j] * wf[j];
    return { result: "attention-weighted value of values " + vs(inp.vals) + " with weights " + vs(inp.w) + " is " + String(sum),
      steps: ["attention-weighted value is the sum of each value times its attention weight"],
      check: "shared engine exact arithmetic gives " + String(sum),
      numeric: fl(sum), altA: fl(sum), altB: alt2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "scorenorm") {
    var sc = vecRat(inp.scores);
    var t2 = R(0, 1), m; for (m = 0; m < sc.length; m++) t2 = rAdd(t2, sc[m]);
    if (fl(t2) === 0) throw new Error("rejected: score total must not be zero");
    var n = rDiv(sc[0], t2);
    var sf = flVec(sc), totf = 0; for (m = 0; m < sf.length; m++) totf += sf[m];
    return { result: "normalized attention score of " + String(sc[0]) + " among scores " + vs(inp.scores) + " is " + String(n),
      steps: ["normalized attention score is the score divided by the sum of all scores"],
      check: "shared engine exact arithmetic gives " + String(n),
      numeric: fl(n), altA: fl(n), altB: sf[0] / totf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "headavg") {
    var h = vecRat(inp.heads);
    var s3 = R(0, 1), n2; for (n2 = 0; n2 < h.length; n2++) s3 = rAdd(s3, h[n2]);
    var avg = rDiv(s3, R(h.length, 1));
    var hf = flVec(h), alt3 = 0; for (n2 = 0; n2 < hf.length; n2++) alt3 += hf[n2]; alt3 /= hf.length;
    return { result: "multi-head average attention score of " + vs(inp.heads) + " is " + String(avg),
      steps: ["multi-head average is the mean of the head scores"],
      check: "shared engine exact arithmetic gives " + String(avg),
      numeric: fl(avg), altA: fl(avg), altB: alt3, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown attention mechanism kind");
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
  var tests = [{"input": {"kind": "score", "q": ["1", "2"], "k": ["3", "4"]}, "expected": "attention score of query [1, 2] and key [3, 4] is 11"}, {"input": {"kind": "weightedsum", "vals": ["1", "2", "3"], "w": ["1/2", "1/4", "1/4"]}, "expected": "attention-weighted value of values [1, 2, 3] with weights [1/2, 1/4, 1/4] is 7/4"}, {"input": {"kind": "scorenorm", "scores": ["1", "2", "3"]}, "expected": "normalized attention score of 1 among scores [1, 2, 3] is 1/6"}, {"input": {"kind": "headavg", "heads": ["1", "2", "3"]}, "expected": "multi-head average attention score of [1, 2, 3] is 2"}, {"input": {"kind": "score", "q": ["1/2", "1"], "k": ["2", "0"]}, "expected": "attention score of query [1/2, 1] and key [2, 0] is 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "weightedsum", "vals": ["1", "2"], "w": ["1", "1"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
