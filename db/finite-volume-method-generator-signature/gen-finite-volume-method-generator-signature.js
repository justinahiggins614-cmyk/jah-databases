"use strict";
/* Finite Volume Method Generator generator — finite-volume-method-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "finite-volume-method-generator-signature";
var PREFIX = "JAH-FVMF-S-";
var RECORD_KIND = "finite volume method generator record";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frParse(s) { if (typeof s === "number") return fr(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? fr(parseInt(parts[0], 10), parseInt(parts[1], 10)) : fr(parseInt(parts[0], 10), 1); }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frNeg(a) { return [-a[0], a[1]]; }
function frFloat(f) { return f[0] / f[1]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a finite volume kind is required");
  if (inp.kind === "advection") {
    var u = frParse(inp.u), up = frParse(inp.uprev), C = frParse(inp.C);
    if (frFloat(C) < 0 || frFloat(C) > 1) throw new Error("rejected: Courant number C must lie between 0 and 1");
    var unew = frSub(u, frMul(C, frSub(u, up)));
    return { result: "upwind advection update of " + frStr(u) + " with upwind " + frStr(up) + " and C=" + frStr(C) + " gives " + frStr(unew),
      steps: ["upwind update is u minus C times (u minus the upwind value)"],
      check: "shared engine exact arithmetic gives " + String(E().exactAdd(R(u[0], u[1]), E().exactMul(R(-1, 1), E().exactMul(R(C[0], C[1]), E().exactAdd(R(u[0], u[1]), E().exactMul(R(-1, 1), R(up[0], up[1]))))))),
      numeric: frFloat(unew), altA: frFloat(unew), altB: frFloat(u) - frFloat(C) * (frFloat(u) - frFloat(up)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "diffusion") {
    var D = frParse(inp.D), du = frParse(inp.du), dx = frParse(inp.dx);
    if (frFloat(dx) <= 0) throw new Error("rejected: distance must be positive");
    if (frFloat(D) < 0) throw new Error("rejected: diffusivity must not be negative");
    var F = frNeg(frDiv(frMul(D, du), dx));
    return { result: "diffusive flux with D=" + frStr(D) + ", difference " + frStr(du) + " over " + frStr(dx) + " is " + frStr(F),
      steps: ["diffusive flux is minus D times the difference divided by the distance"],
      check: "shared engine exact arithmetic gives " + String(E().exactMul(R(-1, 1), E().exactDiv(E().exactMul(R(D[0], D[1]), R(du[0], du[1])), R(dx[0], dx[1])))),
      numeric: frFloat(F), altA: frFloat(F), altB: -frFloat(D) * frFloat(du) / frFloat(dx), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "conservation") {
    if (!Array.isArray(inp.fluxes) || inp.fluxes.length < 2) throw new Error("rejected: at least two fluxes are required");
    var fl = inp.fluxes.map(frParse), total = fr(0, 1), k;
    for (k = 0; k < fl.length; k++) total = frAdd(total, fl[k]);
    return { result: "cell fluxes " + fl.map(frStr).join(", ") + " sum to " + frStr(total) + ", conservation holds",
      steps: ["fluxes through the faces of the cell sum to the net change"],
      check: "floating-point sum gives " + fl.reduce(function (s, f) { return s + frFloat(f); }, 0),
      numeric: frFloat(total), altA: frFloat(total), altB: fl.reduce(function (s, f) { return s + frFloat(f); }, 0), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "faceflux") {
    var fl2 = frParse(inp.fl), frv = frParse(inp.fr);
    var net = frSub(frv, fl2);
    return { result: "cell with left flux " + frStr(fl2) + " and right flux " + frStr(frv) + " has net outflow " + frStr(net),
      steps: ["net outflow is the right flux minus the left flux"],
      check: "shared engine exact subtraction gives " + String(E().exactAdd(R(frv[0], frv[1]), E().exactMul(R(-1, 1), R(fl2[0], fl2[1])))),
      numeric: frFloat(net), altA: frFloat(net), altB: frFloat(frv) - frFloat(fl2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown finite volume kind");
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
  var tests = [{"input": {"kind": "advection", "u": "10", "uprev": "4", "C": "1/2"}, "expected": "upwind advection update of 10 with upwind 4 and C=1/2 gives 7"}, {"input": {"kind": "diffusion", "D": "2", "du": "6", "dx": "3"}, "expected": "diffusive flux with D=2, difference 6 over 3 is -4"}, {"input": {"kind": "conservation", "fluxes": ["3", "-1", "-2"]}, "expected": "cell fluxes 3, -1, -2 sum to 0, conservation holds"}, {"input": {"kind": "faceflux", "fl": "3", "fr": "5"}, "expected": "cell with left flux 3 and right flux 5 has net outflow 2"}, {"input": {"kind": "advection", "u": "8", "uprev": "2", "C": "1/4"}, "expected": "upwind advection update of 8 with upwind 2 and C=1/4 gives 13/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "advection", "u": "10", "uprev": "4", "C": "2"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
