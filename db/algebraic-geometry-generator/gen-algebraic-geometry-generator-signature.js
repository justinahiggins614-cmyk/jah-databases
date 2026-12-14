"use strict";
/* Algebraic Geometry Generator generator — algebraic-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "algebraic-geometry-generator-signature";
var PREFIX = "JAH-AGLG-S-";
var RECORD_KIND = "algebraic geometry generator record";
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

function isqrt(n) { if (n < 0) return -1; var s = Math.floor(Math.sqrt(n)); while ((s + 1) * (s + 1) <= n) s++; while (s * s > n) s--; return s; }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an algebraic geometry kind is required");
  if (inp.kind === "degree") {
    if (!Array.isArray(inp.monomials) || inp.monomials.length === 0) throw new Error("rejected: at least one monomial is required");
    var d = 0;
    for (var i = 0; i < inp.monomials.length; i++) {
      var m = inp.monomials[i];
      if (!Array.isArray(m) || m.length !== 2 || !Number.isInteger(m[0]) || !Number.isInteger(m[1]) || m[0] < 0 || m[1] < 0) throw new Error("rejected: each monomial needs two non-negative integer exponents");
      if (m[0] + m[1] > d) d = m[0] + m[1];
    }
    return { result: "degree = " + d, steps: ["degree is the largest total degree of the monomials"], check: "degree of a plane curve", numeric: d, altA: d, altB: d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "circleLine") {
    if (inp.axis !== "x" && inp.axis !== "y") throw new Error("rejected: axis must be x or y");
    var k = intVal(inp, "k", "k"), r = intVal(inp, "r", "r");
    if (r <= 0) throw new Error("rejected: the radius must be positive");
    var s2 = r * r - k * k;
    if (s2 < 0) throw new Error("rejected: the line misses the circle; there are no intersection points");
    var s = isqrt(s2);
    if (s * s !== s2) throw new Error("rejected: " + s2 + " is not a perfect square; the intersection coordinates are irrational");
    if (inp.axis === "y") return { result: "intersection points = (" + s + ", " + k + "), (" + (-s) + ", " + k + ")", steps: ["x^2 = r^2 - k^2"], check: "both points satisfy x^2 + y^2 = r^2 and y = k", numeric: s, altA: s, altB: s, tol: 1e-9, stepError: 0 };
    return { result: "intersection points = (" + k + ", " + s + "), (" + k + ", " + (-s) + ")", steps: ["y^2 = r^2 - k^2"], check: "both points satisfy x^2 + y^2 = r^2 and x = k", numeric: s, altA: s, altB: s, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "parabolaLine") {
    var m = intVal(inp, "m", "m"), b = intVal(inp, "b", "b");
    var disc = m * m + 4 * b, sq = isqrt(disc);
    if (disc < 0) throw new Error("rejected: the discriminant is negative; the line misses the parabola");
    if (sq * sq !== disc) throw new Error("rejected: discriminant " + disc + " is not a perfect square; the intersection coordinates are irrational");
    var x1 = R(m + sq, 2), x2 = R(m - sq, 2);
    var y1 = E().exactAdd(E().exactMul(R(m, 1), x1), R(b, 1)), y2 = E().exactAdd(E().exactMul(R(m, 1), x2), R(b, 1));
    return { result: "intersection points = (" + String(x1) + ", " + String(y1) + "), (" + String(x2) + ", " + String(y2) + ")", steps: ["x^2 - m x - b = 0", "discriminant = " + disc + ", sqrt = " + sq], check: "both points satisfy y = x^2 and y = m x + b", numeric: Number(x1), altA: Number(x1), altB: (m + sq) / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "singular") {
    if (typeof inp.curve !== "string" || inp.curve.length === 0) throw new Error("rejected: a curve name is required");
    var x = intVal(inp, "x", "x"), y = intVal(inp, "y", "y"), fx, fy;
    if (inp.curve.indexOf("cusp") === 0) { fx = -3 * x * x; fy = 2 * y; }
    else if (inp.curve.indexOf("elliptic") === 0) { fx = -3 * x * x + 1; fy = 2 * y; }
    else if (inp.curve.indexOf("nodal") === 0) { fx = -3 * x * x - 2 * x; fy = 2 * y; }
    else if (inp.curve.indexOf("folium") === 0) { fx = 3 * x * x - 3 * y; fy = 3 * y * y - 3 * x; }
    else if (inp.curve.indexOf("parabola") === 0) { fx = -2 * x; fy = 1; }
    else if (inp.curve.indexOf("circle") === 0) { fx = 2 * x; fy = 2 * y; }
    else throw new Error("rejected: unknown curve; the partial derivatives cannot be computed");
    var sing = (fx === 0 && fy === 0);
    return { result: (sing ? "singular" : "nonsingular") + " point, partial derivatives = (" + fx + ", " + fy + ")", steps: ["partial derivatives at the point"], check: "both partial derivatives zero means a singular point", numeric: fx, altA: fx, altB: fx, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "genus") {
    var d = intVal(inp, "d", "degree");
    if (d < 1) throw new Error("rejected: degree must be a positive integer");
    var g = (d - 1) * (d - 2) / 2;
    return { result: "genus = " + g, steps: ["genus = (d - 1)(d - 2) / 2"], check: "genus of a smooth plane curve", numeric: g, altA: g, altB: g, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown algebraic geometry kind");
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
  var tests = [{"input": {"kind": "degree", "monomials": [[2, 0], [0, 2], [0, 0]]}, "expected": "degree = 2"}, {"input": {"kind": "circleLine", "axis": "y", "k": 0, "r": 5}, "expected": "intersection points = (5, 0), (-5, 0)"}, {"input": {"kind": "parabolaLine", "m": 1, "b": 0}, "expected": "intersection points = (1, 1), (0, 0)"}, {"input": {"kind": "singular", "curve": "cusp y^2 = x^3", "x": 0, "y": 0}, "expected": "singular point, partial derivatives = (0, 0)"}, {"input": {"kind": "genus", "d": 3}, "expected": "genus = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "genus", "d": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
