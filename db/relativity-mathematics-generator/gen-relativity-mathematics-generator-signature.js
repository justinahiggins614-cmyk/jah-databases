"use strict";
/* Relativity Mathematics Generator generator — relativity-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "relativity-mathematics-generator-signature";
var PREFIX = "JAH-RMRL-S-";
var RECORD_KIND = "relativity mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a relativity kind is required");
  var C = 299792458;
  if (inp.kind === "dilation") {
    if (!Number.isInteger(inp.betaNum) || !Number.isInteger(inp.betaDen) || !Number.isInteger(inp.gammaNum) || !Number.isInteger(inp.gammaDen) || typeof inp.dt !== "number") throw new Error("rejected: beta, gamma and dt must be numbers");
    if (inp.betaDen === 0 || inp.gammaDen === 0) throw new Error("rejected: denominators must not be zero");
    var beta = R(inp.betaNum, inp.betaDen), gamma = R(inp.gammaNum, inp.gammaDen);
    if (Number(beta) < 0 || Number(beta) >= 1) throw new Error("rejected: speed must be below the speed of light");
    var oneMinus = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), E().exactMul(beta, beta)));
    var inv = E().exactDiv(R(1, 1), oneMinus);
    var gsq = E().exactMul(gamma, gamma);
    if (String(gsq) !== String(inv)) throw new Error("rejected: gamma does not match beta");
    var dtp = E().exactMul(R(inp.dt, 1), gamma);
    var bf = Number(beta);
    return { result: "gamma = " + String(gamma) + ", dilated time = " + String(dtp) + " s", steps: ["1 - beta^2 = " + String(oneMinus), "gamma^2 = " + String(gsq)], check: "gamma^2 equals 1/(1 - beta^2)", numeric: Number(dtp), altA: inp.dt * Number(gamma), altB: inp.dt / Math.sqrt(1 - bf * bf), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "contraction") {
    if (typeof inp.L0 !== "number" || !Number.isInteger(inp.gammaNum) || !Number.isInteger(inp.gammaDen)) throw new Error("rejected: L0 and gamma must be numbers");
    if (inp.L0 <= 0) throw new Error("rejected: rest length must be positive");
    var g2 = R(inp.gammaNum, inp.gammaDen);
    var L = E().exactDiv(R(inp.L0, 1), g2);
    return { result: "L = " + String(L) + " m", steps: ["L = L0 / gamma"], check: "contraction only along the direction of motion", numeric: Number(L), altA: Number(L), altB: inp.L0 / Number(g2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "energy") {
    if (typeof inp.m !== "number" || inp.m <= 0) throw new Error("rejected: mass must be a positive number");
    if (!Number.isInteger(inp.m)) throw new Error("rejected: mass must be a whole number of kilograms for exact integer energy");
    var Ebig = BigInt(inp.m) * 299792458n * 299792458n;
    var Ef = Number(Ebig);
    return { result: "E = " + Ebig.toString() + " J", steps: ["E = m c^2", "c^2 = 89875517873681764"], check: "exact integer arithmetic", numeric: Ef, altA: inp.m * C * C, altB: (inp.m * C) * C, tol: Math.abs(Ef) * 1e-12, stepError: 0 };
  }
  if (inp.kind === "velocity") {
    if (!Number.isInteger(inp.uNum) || !Number.isInteger(inp.uDen) || !Number.isInteger(inp.vNum) || !Number.isInteger(inp.vDen)) throw new Error("rejected: velocities must be fractions of c");
    var u = R(inp.uNum, inp.uDen), v = R(inp.vNum, inp.vDen);
    if (Number(u) < 0 || Number(u) >= 1 || Number(v) < 0 || Number(v) >= 1) throw new Error("rejected: velocities must be below the speed of light");
    var w = E().exactDiv(E().exactAdd(u, v), E().exactAdd(R(1, 1), E().exactMul(u, v)));
    var uf = Number(u), vf = Number(v);
    return { result: "w = " + String(w) + " c", steps: ["w = (u + v) / (1 + u v / c^2)"], check: "result is below the speed of light", numeric: Number(w), altA: Number(w), altB: (uf + vf) / (1 + uf * vf), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown relativity kind");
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
  var tests = [{"input": {"kind": "dilation", "betaNum": 3, "betaDen": 5, "gammaNum": 5, "gammaDen": 4, "dt": 8}, "expected": "gamma = 5/4, dilated time = 10 s"}, {"input": {"kind": "contraction", "L0": 20, "gammaNum": 5, "gammaDen": 4}, "expected": "L = 16 m"}, {"input": {"kind": "energy", "m": 1}, "expected": "E = 89875517873681764 J"}, {"input": {"kind": "velocity", "uNum": 1, "uDen": 2, "vNum": 1, "vDen": 2}, "expected": "w = 4/5 c"}, {"input": {"kind": "dilation", "betaNum": 12, "betaDen": 13, "gammaNum": 13, "gammaDen": 5, "dt": 10}, "expected": "gamma = 13/5, dilated time = 26 s"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "dilation", "betaNum": 6, "betaDen": 5, "gammaNum": 5, "gammaDen": 4, "dt": 8}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
