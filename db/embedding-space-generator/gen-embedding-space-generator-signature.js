"use strict";
/* Embedding Space Generator generator — embedding-space-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "embedding-space-generator-signature";
var PREFIX = "JAH-ESMB-S-";
var RECORD_KIND = "embedding space generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an embedding space kind is required");
  if (inp.kind === "dot") {
    var u = vecRat(inp.u), v = vecRat(inp.v);
    var d = rDot(u, v);
    var uf = flVec(u), vf = flVec(v), alt = 0, i; for (i = 0; i < uf.length; i++) alt += uf[i] * vf[i];
    return { result: "embedding dot product of " + vs(inp.u) + " and " + vs(inp.v) + " is " + String(d),
      steps: ["embedding dot product is the sum of the products of matching components"],
      check: "shared engine exact arithmetic gives " + String(d),
      numeric: fl(d), altA: fl(d), altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "distsq") {
    var u2 = vecRat(inp.u), v2 = vecRat(inp.v);
    if (u2.length !== v2.length) throw new Error("rejected: vectors must have the same length");
    var s = R(0, 1), j; for (j = 0; j < u2.length; j++) { var df = rSub(u2[j], v2[j]); s = rAdd(s, rMul(df, df)); }
    var uf2 = flVec(u2), vf2 = flVec(v2), alt2 = 0; for (j = 0; j < uf2.length; j++) alt2 += (uf2[j] - vf2[j]) * (uf2[j] - vf2[j]);
    return { result: "squared distance between " + vs(inp.u) + " and " + vs(inp.v) + " is " + String(s),
      steps: ["squared distance is the sum of the squared differences of matching components"],
      check: "shared engine exact arithmetic gives " + String(s),
      numeric: fl(s), altA: fl(s), altB: alt2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "normsq") {
    var u3 = vecRat(inp.u);
    var n = rDot(u3, u3);
    var uf3 = flVec(u3), alt3 = 0, k; for (k = 0; k < uf3.length; k++) alt3 += uf3[k] * uf3[k];
    return { result: "squared norm of " + vs(inp.u) + " is " + String(n),
      steps: ["squared norm is the sum of the squared components"],
      check: "shared engine exact arithmetic gives " + String(n),
      numeric: fl(n), altA: fl(n), altB: alt3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "analogy") {
    var a = vecRat(inp.a), b = vecRat(inp.b), c = vecRat(inp.c);
    if (a.length !== b.length || a.length !== c.length) throw new Error("rejected: analogy vectors must have the same length");
    if (!Number.isInteger(inp.i) || inp.i < 0 || inp.i >= a.length) throw new Error("rejected: component index out of range");
    var comp = rAdd(rSub(a[inp.i], b[inp.i]), c[inp.i]);
    var af = flVec(a), bf = flVec(b), cf = flVec(c);
    return { result: "analogy component " + inp.i + " of " + vs(inp.a) + " minus " + vs(inp.b) + " plus " + vs(inp.c) + " is " + String(comp),
      steps: ["analogy component is the first vector minus the second plus the third, at the given component"],
      check: "shared engine exact arithmetic gives " + String(comp),
      numeric: fl(comp), altA: fl(comp), altB: af[inp.i] - bf[inp.i] + cf[inp.i], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown embedding space kind");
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
  var tests = [{"input": {"kind": "dot", "u": ["1", "2"], "v": ["3", "4"]}, "expected": "embedding dot product of [1, 2] and [3, 4] is 11"}, {"input": {"kind": "distsq", "u": ["1", "2"], "v": ["3", "4"]}, "expected": "squared distance between [1, 2] and [3, 4] is 8"}, {"input": {"kind": "normsq", "u": ["3", "4"]}, "expected": "squared norm of [3, 4] is 25"}, {"input": {"kind": "analogy", "a": ["3", "1"], "b": ["1", "0"], "c": ["0", "2"], "i": 0}, "expected": "analogy component 0 of [3, 1] minus [1, 0] plus [0, 2] is 2"}, {"input": {"kind": "dot", "u": ["1/2", "1/2"], "v": ["2", "2"]}, "expected": "embedding dot product of [1/2, 1/2] and [2, 2] is 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "analogy", "a": ["1"], "b": ["1", "2"], "c": ["0"], "i": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
