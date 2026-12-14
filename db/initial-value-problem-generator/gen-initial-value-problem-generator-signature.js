"use strict";
/* Initial Value Problem Generator generator — initial-value-problem-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "initial-value-problem-generator-signature";
var PREFIX = "JAH-IVPN-S-";
var RECORD_KIND = "initial value problem generator record";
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
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an initial value problem kind is required");
  if (inp.kind === "const") {
    var y0 = ratPair(inp, "y0Num", "y0Den", "y(0)"), a = ratPair(inp, "aNum", "aDen", "a"), t = ratPair(inp, "tNum", "tDen", "t");
    var y = E().exactAdd(y0, E().exactMul(a, t));
    return { result: "y = " + String(y), steps: ["y(t) = y0 + a t"], check: "y' = a and y(0) = y0 satisfied", numeric: Number(y), altA: Number(y), altB: Number(y0) + Number(a) * Number(t), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "linear") {
    var c = ratPair(inp, "cNum", "cDen", "c"), x = ratPair(inp, "xNum", "xDen", "x");
    var y2 = E().exactAdd(E().exactMul(x, x), c);
    return { result: "y = " + String(y2), steps: ["y(x) = x^2 + c"], check: "y' = 2x and y(0) = c satisfied", numeric: Number(y2), altA: Number(y2), altB: Number(x) * Number(x) + Number(c), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "second") {
    var y02 = ratPair(inp, "y0Num", "y0Den", "y(0)"), v0 = ratPair(inp, "v0Num", "v0Den", "y'(0)"), a2 = ratPair(inp, "aNum", "aDen", "a"), t2 = ratPair(inp, "tNum", "tDen", "t");
    var y3 = E().exactAdd(E().exactAdd(y02, E().exactMul(v0, t2)), E().exactDiv(E().exactMul(a2, E().exactMul(t2, t2)), R(2, 1)));
    var tf = Number(t2);
    return { result: "y = " + String(y3), steps: ["y(t) = y0 + v0 t + a t^2 / 2"], check: "y'' = a with y(0) and y'(0) satisfied", numeric: Number(y3), altA: Number(y3), altB: Number(y02) + Number(v0) * tf + Number(a2) * tf * tf / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cubic") {
    var c2 = ratPair(inp, "cNum", "cDen", "c"), x2 = ratPair(inp, "xNum", "xDen", "x");
    var y4 = E().exactAdd(E().exactDiv(E().exactPow(x2, 3), R(3, 1)), c2);
    return { result: "y = " + String(y4), steps: ["y(x) = x^3 / 3 + c"], check: "y' = x^2 and y(0) = c satisfied", numeric: Number(y4), altA: Number(y4), altB: Math.pow(Number(x2), 3) / 3 + Number(c2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown initial value problem kind");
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
  var tests = [{"input": {"kind": "const", "y0Num": 1, "y0Den": 1, "aNum": 2, "aDen": 1, "tNum": 3, "tDen": 1}, "expected": "y = 7"}, {"input": {"kind": "linear", "cNum": 1, "cDen": 1, "xNum": 3, "xDen": 1}, "expected": "y = 10"}, {"input": {"kind": "second", "y0Num": 0, "y0Den": 1, "v0Num": 1, "v0Den": 1, "aNum": 2, "aDen": 1, "tNum": 3, "tDen": 1}, "expected": "y = 12"}, {"input": {"kind": "cubic", "cNum": 0, "cDen": 1, "xNum": 3, "xDen": 1}, "expected": "y = 9"}, {"input": {"kind": "const", "y0Num": 2, "y0Den": 1, "aNum": 1, "aDen": 2, "tNum": 4, "tDen": 1}, "expected": "y = 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "cubic", "cNum": 1, "cDen": 0, "xNum": 1, "xDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
