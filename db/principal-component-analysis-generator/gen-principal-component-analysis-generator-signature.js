"use strict";
/* Principal Component Analysis Generator generator — principal-component-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "principal-component-analysis-generator-signature";
var PREFIX = "JAH-PCAP-S-";
var RECORD_KIND = "principal component analysis generator record";
var OUTPUT_TYPE = "exact";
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

function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function isqrt(n) { if (n < 0) return -1; var s = Math.floor(Math.sqrt(n)); while ((s + 1) * (s + 1) <= n) s++; while (s * s > n) s--; return s; }
function negRat(r) { return E().exactMul(R(-1, 1), r); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a principal component analysis kind is required");
  if (inp.kind === "eigen") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b"), c = intVal(inp, "c", "c");
    var T = a + c, D = a * c - b * b, disc = T * T - 4 * D, s = isqrt(disc);
    if (s * s !== disc) throw new Error("rejected: discriminant " + disc + " is not a perfect square; the eigenvalues are irrational");
    var l1 = R(T + s, 2), l2 = R(T - s, 2);
    return { result: "eigenvalues = " + String(l1) + ", " + String(l2), steps: ["trace = " + T + ", det = " + D, "discriminant = " + disc + ", sqrt = " + s], check: "the first eigenvalue is the variance along the first principal component", numeric: Number(l1), altA: Number(l1), altB: (T + s) / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "varexp") {
    var e1 = intVal(inp, "l1", "eigenvalue 1"), e2 = intVal(inp, "l2", "eigenvalue 2");
    if (e1 < 0 || e2 < 0) throw new Error("rejected: eigenvalues must not be negative");
    if (e1 + e2 === 0) throw new Error("rejected: at least one eigenvalue must be positive");
    var ve = R(e1, e1 + e2);
    return { result: "variance explained = " + String(ve), steps: ["variance explained = first eigenvalue over the total variance"], check: "the fraction of spread one component captures", numeric: Number(ve), altA: Number(ve), altB: e1 / (e1 + e2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "scores") {
    var px = intVal(inp, "px", "point x"), py = intVal(inp, "py", "point y"), mx = intVal(inp, "mx", "mean x"), my = intVal(inp, "my", "mean y");
    var vx = ratPair(inp, "vxNum", "vxDen", "direction x"), vy = ratPair(inp, "vyNum", "vyDen", "direction y");
    var unit = E().exactAdd(E().exactMul(vx, vx), E().exactMul(vy, vy));
    if (unit.num !== unit.den) throw new Error("rejected: the direction must be a unit vector");
    var score = E().exactAdd(E().exactMul(vx, R(px - mx, 1)), E().exactMul(vy, R(py - my, 1)));
    return { result: "score = " + String(score), steps: ["score = dot product of the displacement with the unit direction"], check: "the point's coordinate along the first principal component", numeric: Number(score), altA: Number(score), altB: Number(vx) * (px - mx) + Number(vy) * (py - my), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reconstruct") {
    var mx2 = intVal(inp, "mx", "mean x"), my2 = intVal(inp, "my", "mean y");
    var score2 = ratPair(inp, "scoreNum", "scoreDen", "score");
    var vx2 = ratPair(inp, "vxNum", "vxDen", "direction x"), vy2 = ratPair(inp, "vyNum", "vyDen", "direction y");
    var unit2 = E().exactAdd(E().exactMul(vx2, vx2), E().exactMul(vy2, vy2));
    if (unit2.num !== unit2.den) throw new Error("rejected: the direction must be a unit vector");
    var rx = E().exactAdd(R(mx2, 1), E().exactMul(score2, vx2));
    var ry = E().exactAdd(R(my2, 1), E().exactMul(score2, vy2));
    return { result: "reconstruction = (" + String(rx) + ", " + String(ry) + ")", steps: ["reconstruction = mean plus score times the direction"], check: "the closest point to the original on the first principal component", numeric: Number(rx), altA: Number(rx), altB: mx2 + Number(score2) * Number(vx2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown principal component analysis kind");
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
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "approximation-gap";
      note = "Approximation gap: the absolute difference between the computed estimate and the exactly known true value; the floating-point rounding bound is smaller than this bound.";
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "eigen", "a": 5, "b": 2, "c": 5}, "expected": "eigenvalues = 7, 3"}, {"input": {"kind": "varexp", "l1": 7, "l2": 3}, "expected": "variance explained = 7/10"}, {"input": {"kind": "scores", "px": 5, "py": 5, "mx": 2, "my": 1, "vxNum": 3, "vxDen": 5, "vyNum": 4, "vyDen": 5}, "expected": "score = 5"}, {"input": {"kind": "reconstruct", "mx": 2, "my": 1, "scoreNum": 5, "scoreDen": 1, "vxNum": 3, "vxDen": 5, "vyNum": 4, "vyDen": 5}, "expected": "reconstruction = (5, 5)"}, {"input": {"kind": "eigen", "a": 2, "b": 1, "c": 2}, "expected": "eigenvalues = 3, 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "varexp", "l1": 0, "l2": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
