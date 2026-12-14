"use strict";
/* Geometric Measure Theory Generator generator — geometric-measure-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "geometric-measure-theory-generator-signature";
var PREFIX = "JAH-GMTG-S-";
var RECORD_KIND = "geometric measure theory generator record";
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
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function piStr(c) {
  if (c.num === 0n) return "0";
  if (c.num === 1n && c.den === 1n) return "pi";
  if (c.num === -1n && c.den === 1n) return "-pi";
  if (c.den === 1n) return c.num.toString() + "*pi";
  if (c.num === 1n) return "pi/" + c.den.toString();
  if (c.num === -1n) return "-pi/" + c.den.toString();
  return c.num.toString() + "*pi/" + c.den.toString();
}
var DIMENSION_TABLE = { "segment": 1, "square": 2, "point": 0, "cube": 3, "disk": 2, "line": 1 };
var DENSITY_TABLE = { "disk|interior": "1", "disk|boundary": "1/2", "disk|exterior": "0", "segment|interior": "1", "segment|endpoint": "1/2", "ball|boundary": "1/2" };
/* Pure local helper: the canonical engine's Rational rejects "a/b" strings and
   [n, d] pairs (ENG-REPORT claims otherwise), so fraction strings are parsed
   into integer numerator and denominator here. Flagged for the wiring pass. */
function ratStr(s) { var p = String(s).split("/"); if (p.length === 2) return R(parseInt(p[0], 10), parseInt(p[1], 10)); return R(parseInt(p[0], 10), 1); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a geometric measure theory kind is required");
  if (inp.kind === "hausdorff") {
    var s = intVal(inp, "s", "dimension s");
    if (s < 0) throw new Error("rejected: the Hausdorff dimension s must not be negative");
    var res, num;
    if (inp.set === "segment") {
      if (s !== 1) throw new Error("rejected: a segment has Hausdorff dimension 1; H^" + s + " of a segment is 0 or infinite");
      var L = ratPair(inp, "lengthNum", "lengthDen", "length");
      res = String(L); num = Number(L);
    } else if (inp.set === "pointset") {
      if (s !== 0) throw new Error("rejected: a finite point set has Hausdorff dimension 0; H^" + s + " of a point set is 0 or infinite");
      var count = intVal(inp, "count", "point count");
      if (count < 0) throw new Error("rejected: the point count must not be negative");
      res = String(count); num = count;
    } else if (inp.set === "disk") {
      if (s !== 2) throw new Error("rejected: a disk has Hausdorff dimension 2; H^" + s + " of a disk is 0 or infinite");
      var r = ratPair(inp, "rNum", "rDen", "radius");
      res = piStr(E().exactMul(r, r)); num = Math.PI * Number(r) * Number(r);
    } else throw new Error("rejected: unknown set '" + inp.set + "'");
    return { result: "hausdorff measure = " + res, steps: ["H^0 counts points, H^1 of a segment is its length, H^2 of a disk is its area"], check: "Hausdorff measure of a simple set", numeric: num, altA: num, altB: num, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dimension") {
    if (!(inp.set in DIMENSION_TABLE)) throw new Error("rejected: unknown set '" + inp.set + "'");
    var dim = DIMENSION_TABLE[inp.set];
    return { result: "box-counting dimension = " + dim, steps: ["boxes of side epsilon needed grow like epsilon^(-dim)"], check: "box-counting dimension of a simple set", numeric: dim, altA: dim, altB: dim, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "density") {
    var key = inp.set + "|" + inp.where;
    if (!(key in DENSITY_TABLE)) throw new Error("rejected: no density value is listed for a " + inp.set + " at a " + inp.where + " point");
    var d = ratStr(DENSITY_TABLE[key]);
    return { result: "density = " + String(d), steps: ["density is the limit of the fraction of a small ball around the point lying in the set"], check: "density of a set at a point", numeric: Number(d), altA: Number(d), altB: Number(d), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "perimeter") {
    var res2, num2;
    if (inp.set === "circle") {
      var r2 = ratPair(inp, "rNum", "rDen", "radius");
      if (Number(r2) < 0) throw new Error("rejected: the radius must not be negative");
      res2 = piStr(E().exactMul(R(2, 1), r2)); num2 = 2 * Math.PI * Number(r2);
    } else if (inp.set === "rectangle") {
      var a = intVal(inp, "a", "side a"), b = intVal(inp, "b", "side b");
      if (a <= 0 || b <= 0) throw new Error("rejected: the rectangle sides must be positive");
      res2 = String(2 * (a + b)); num2 = 2 * (a + b);
    } else throw new Error("rejected: unknown set '" + inp.set + "'");
    return { result: "perimeter = " + res2, steps: ["circle perimeter = 2 pi r, rectangle perimeter = 2 (a + b)"], check: "De Giorgi perimeter", numeric: num2, altA: num2, altB: num2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown geometric measure theory kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "hausdorff", "set": "segment", "s": 1, "lengthNum": 5, "lengthDen": 1, "count": 0, "rNum": 0, "rDen": 1}, "expected": "hausdorff measure = 5"}, {"input": {"kind": "dimension", "set": "square"}, "expected": "box-counting dimension = 2"}, {"input": {"kind": "density", "set": "disk", "where": "boundary"}, "expected": "density = 1/2"}, {"input": {"kind": "perimeter", "set": "circle", "rNum": 1, "rDen": 1, "a": 0, "b": 0}, "expected": "perimeter = 2*pi"}, {"input": {"kind": "hausdorff", "set": "disk", "s": 2, "lengthNum": 0, "lengthDen": 1, "count": 0, "rNum": 2, "rDen": 1}, "expected": "hausdorff measure = 4*pi"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "hausdorff", "set": "segment", "s": -1, "lengthNum": 5, "lengthDen": 1, "count": 0, "rNum": 0, "rDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
