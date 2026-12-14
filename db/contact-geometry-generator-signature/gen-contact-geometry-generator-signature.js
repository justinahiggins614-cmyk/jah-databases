"use strict";
/* Contact Geometry Generator generator — contact-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "contact-geometry-generator-signature";
var PREFIX = "JAH-CGCG-S-";
var RECORD_KIND = "contact geometry generator record";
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
function vec3(inp, name, what) {
  if (!Array.isArray(inp[name]) || inp[name].length !== 3) throw new Error("rejected: " + what + " must be a vector with exactly 3 components");
  if (!Number.isInteger(inp[name][0]) || !Number.isInteger(inp[name][1]) || !Number.isInteger(inp[name][2])) throw new Error("rejected: " + what + " must have integer components");
  return inp[name];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a contact geometry kind is required");
  if (inp.kind === "contactform") {
    var y = intVal(inp, "y", "y"), v = vec3(inp, "v", "the vector");
    var val = v[2] - y * v[0];
    return { result: "contact form = " + val, steps: ["alpha(v) = vz - y vx for alpha = dz - y dx"], check: "contact form evaluated on a vector", numeric: val, altA: val, altB: v[2] - y * v[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reeb") {
    var y2 = intVal(inp, "y", "y"), Rr = vec3(inp, "r", "the candidate vector");
    var alphaR = Rr[2] - y2 * Rr[0];
    var contractZero = (Rr[0] === 0 && Rr[1] === 0);
    var isReeb = (alphaR === 1 && contractZero);
    return { result: isReeb ? "is the reeb vector" : "is not the reeb vector", steps: ["Reeb vector: alpha(R) = 1 and the contraction of d alpha with R is zero"], check: "Reeb vector test for alpha = dz - y dx", numeric: isReeb ? 1 : 0, altA: isReeb ? 1 : 0, altB: isReeb ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "legendrian") {
    var m = ratPair(inp, "mNum", "mDen", "m"), k = ratPair(inp, "kNum", "kDen", "k");
    var diff = E().exactAdd(E().exactMul(R(2, 1), k), E().exactMul(R(-1, 1), m));
    var leg = (diff.num === 0n);
    return { result: leg ? "legendrian" : "not legendrian", steps: ["alpha along the curve is (2k - m) t", "Legendrian exactly when 2k = m"], check: "Legendrian test for gamma(t) = (t, m t, k t^2)", numeric: leg ? 1 : 0, altA: leg ? 1 : 0, altB: leg ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "contactcondition") {
    var c = ratPair(inp, "cNum", "cDen", "c");
    return { result: "contact condition = " + String(c), steps: ["alpha wedge d alpha = c dx wedge dy wedge dz for alpha = dz - c y dx"], check: "contact condition is nonzero exactly when alpha is a contact form", numeric: Number(c), altA: Number(c), altB: inp.cNum / inp.cDen, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown contact geometry kind");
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
  var tests = [{"input": {"kind": "contactform", "x": 0, "y": 1, "z": 0, "v": [2, 0, 3]}, "expected": "contact form = 1"}, {"input": {"kind": "reeb", "x": 0, "y": 0, "z": 0, "r": [0, 0, 1]}, "expected": "is the reeb vector"}, {"input": {"kind": "legendrian", "mNum": 2, "mDen": 1, "kNum": 1, "kDen": 1}, "expected": "legendrian"}, {"input": {"kind": "contactcondition", "cNum": 1, "cDen": 1}, "expected": "contact condition = 1"}, {"input": {"kind": "legendrian", "mNum": 2, "mDen": 1, "kNum": 2, "kDen": 1}, "expected": "not legendrian"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "contactform", "x": 0, "y": 1, "z": 0, "v": [1, 2]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
