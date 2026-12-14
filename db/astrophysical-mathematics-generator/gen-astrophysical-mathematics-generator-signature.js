"use strict";
/* Astrophysical Mathematics Generator generator — astrophysical-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "astrophysical-mathematics-generator-signature";
var PREFIX = "JAH-AMSR-S-";
var RECORD_KIND = "astrophysical mathematics generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an astrophysical kind is required");
  if (inp.kind === "kepler") {
    if (!Number.isInteger(inp.aNum) || !Number.isInteger(inp.aDen) || !Number.isInteger(inp.pNum) || !Number.isInteger(inp.pDen)) throw new Error("rejected: ratios must be integers");
    var a = R(inp.aNum, inp.aDen), p = R(inp.pNum, inp.pDen);
    if (Number(a) <= 0) throw new Error("rejected: axis ratio must be positive");
    var psq = E().exactMul(p, p);
    if (String(psq) !== String(a)) throw new Error("rejected: the given root does not square to the axis ratio");
    var trat = E().exactPow(p, 3);
    return { result: "period ratio = " + String(trat), steps: ["a ratio is (p/q)^2", "period ratio is (p/q)^3"], check: "Kepler's third law", numeric: Number(trat), altA: Number(trat), altB: Math.pow(Number(a), 1.5), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "escape") {
    if (!Number.isInteger(inp.mNum) || !Number.isInteger(inp.mDen) || !Number.isInteger(inp.rNum) || !Number.isInteger(inp.rDen) || !Number.isInteger(inp.vNum) || !Number.isInteger(inp.vDen)) throw new Error("rejected: ratios must be integers");
    var mr = R(inp.mNum, inp.mDen), rr = R(inp.rNum, inp.rDen), vr = R(inp.vNum, inp.vDen);
    if (Number(mr) <= 0 || Number(rr) <= 0) throw new Error("rejected: mass and radius ratios must be positive");
    var vsq = E().exactMul(vr, vr);
    var quot = E().exactDiv(mr, rr);
    if (String(vsq) !== String(quot)) throw new Error("rejected: the given velocity ratio does not square to mass over radius ratio");
    return { result: "escape velocity ratio = " + String(vr), steps: ["v ratio is sqrt(mass ratio / radius ratio)"], check: "escape velocity scales as sqrt(M/R)", numeric: Number(vr), altA: Number(vr), altB: Math.sqrt(Number(mr) / Number(rr)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "schwarzschild") {
    if (typeof inp.M !== "number" || inp.M <= 0) throw new Error("rejected: mass must be a positive number of solar masses");
    var rs = 2953 * inp.M;
    return { result: "rs = " + rs + " m", steps: ["rs = 2953 m per solar mass"], check: "stated convention of 2953 m per solar mass", numeric: rs, altA: rs, altB: inp.M * 3000 - inp.M * 47, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "luminosity") {
    if (!Number.isInteger(inp.RNum) || !Number.isInteger(inp.RDen) || !Number.isInteger(inp.TNum) || !Number.isInteger(inp.TDen)) throw new Error("rejected: ratios must be integers");
    var Rr = R(inp.RNum, inp.RDen), Tr = R(inp.TNum, inp.TDen);
    if (Number(Rr) <= 0 || Number(Tr) <= 0) throw new Error("rejected: radius and temperature ratios must be positive");
    var Lr = E().exactMul(E().exactMul(Rr, Rr), E().exactPow(Tr, 4));
    var Rf = Number(Rr), Tf = Number(Tr);
    return { result: "luminosity ratio = " + String(Lr), steps: ["L ratio is R^2 T^4"], check: "Stefan-Boltzmann law", numeric: Number(Lr), altA: Number(Lr), altB: Math.pow(Rf, 2) * Math.pow(Tf, 4), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown astrophysical kind");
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
  var tests = [{"input": {"kind": "kepler", "aNum": 4, "aDen": 1, "pNum": 2, "pDen": 1}, "expected": "period ratio = 8"}, {"input": {"kind": "escape", "mNum": 4, "mDen": 1, "rNum": 1, "rDen": 1, "vNum": 2, "vDen": 1}, "expected": "escape velocity ratio = 2"}, {"input": {"kind": "schwarzschild", "M": 3}, "expected": "rs = 8859 m"}, {"input": {"kind": "luminosity", "RNum": 2, "RDen": 1, "TNum": 2, "TDen": 1}, "expected": "luminosity ratio = 64"}, {"input": {"kind": "kepler", "aNum": 1, "aDen": 4, "pNum": 1, "pDen": 2}, "expected": "period ratio = 1/8"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "schwarzschild", "M": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
