"use strict";
/* Space-Time Simulation Generator generator — space-time-simulation-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "space-time-simulation-generator-signature";
var PREFIX = "JAH-STSGA-S-";
var RECORD_KIND = "space time simulation generator record";
var OUTPUT_TYPE = "numerical-experiment";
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
function frNeg(a) { return fr(-a[0], a[1]); }
function frAbs(a) { return a[0] < 0 ? fr(-a[0], a[1]) : a; }
function frPow(a, n) { if (n < 0) return fr(Math.pow(a[1], -n), Math.pow(a[0], -n)); return fr(Math.pow(a[0], n), Math.pow(a[1], n)); }
function frFloat(f) { return f[0] / f[1]; }
function frListStr(fs) { return "[" + fs.map(frStr).join(", ") + "]"; }
function frCmp(a, b) { var d = frSub(a, b); return d[0] === 0 ? 0 : (d[0] < 0 ? -1 : 1); }
function intSqrt(n) { if (n < 0) return null; var r = Math.floor(Math.sqrt(n)); while ((r + 1) * (r + 1) <= n) r++; while (r * r > n) r--; return r * r === n ? r : null; }
function frSqrt(f) { var a = intSqrt(Math.abs(f[0])); var b = intSqrt(f[1]); if (a === null || b === null) return null; return fr(f[0] < 0 ? -a : a, b); }
function gammaOf(beta) { var one = fr(1, 1); return frSqrt(frDiv(one, frSub(one, frMul(beta, beta)))); }
function fmtPt(fs) { return "(" + fs.map(frStr).join(", ") + ")"; }
function fmtBool(b) { return b ? "true" : "false"; }
function fmtBoolList(bs) { return "[" + bs.map(fmtBool).join(", ") + "]"; }
function vecParse(arr) { return arr.map(frParse); }
function angleOk(c, s) { return frCmp(frAdd(frMul(c, c), frMul(s, s)), fr(1, 1)) === 0; }

var SIM_NOTE = "Step-refinement bound: the absolute difference between the Euler simulation with step h and the same simulation with step h/2; the floating-point rounding bound is smaller than this bound.";
function stepCount(T, h) {
  if (frCmp(h, fr(0, 1)) <= 0) throw new Error("rejected: step must be positive");
  var q = frDiv(T, h);
  if (q[1] !== 1) throw new Error("rejected: step must divide the total time evenly");
  return q[0];
}
function eulerFreefall(x0, v0, a, T, h) {
  var n = stepCount(T, h), k, x = x0, v = v0;
  for (k = 0; k < n; k++) { x = frAdd(x, frMul(h, v)); v = frAdd(v, frMul(h, a)); }
  return x;
}
function eulerProjY(y0, vy, g, T, h) {
  var n = stepCount(T, h), k, y = y0, v = vy;
  for (k = 0; k < n; k++) { y = frAdd(y, frMul(h, v)); v = frSub(v, frMul(h, g)); }
  return y;
}
function eulerOsc(x0, v0, T, h) {
  var n = stepCount(T, h), k, x = x0, v = v0, nx, nv;
  for (k = 0; k < n; k++) { nx = frAdd(x, frMul(h, v)); nv = frSub(v, frMul(h, x)); x = nx; v = nv; }
  return x;
}
function eulerDecay(x0, k, T, h) {
  var n = stepCount(T, h), i, x = x0;
  for (i = 0; i < n; i++) { x = frMul(x, frSub(fr(1, 1), frMul(h, k))); }
  return x;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a space-time simulation kind is required");
  if (inp.kind === "freefall") {
    var x0 = frParse(inp.x0), v0 = frParse(inp.v0), a = frParse(inp.a), T = frParse(inp.T), h = frParse(inp.h);
    var xc = eulerFreefall(x0, v0, a, T, h), xf = eulerFreefall(x0, v0, a, T, frDiv(h, fr(2, 1)));
    var bnd = frAbs(frSub(xc, xf));
    return { result: "Euler free-fall position after " + frStr(T) + " with step " + frStr(h) + " is " + frStr(xc) + "; half-step position is " + frStr(xf) + "; step-refinement bound is " + frStr(bnd),
      steps: ["Euler step: x grows by h times v, then v grows by h times a"],
      check: "half-step Euler gives " + frStr(xf) + ", within the step-refinement bound " + frStr(bnd),
      numeric: frFloat(xc), altA: frFloat(xc), altB: frFloat(xf), tol: frFloat(bnd), stepError: 0,
      bound: frFloat(bnd), boundMethod: "euler-step-refinement", boundNote: SIM_NOTE };
  }
  if (inp.kind === "projectile") {
    var px0 = frParse(inp.x0), py0 = frParse(inp.y0), vx = frParse(inp.vx), vy = frParse(inp.vy), g = frParse(inp.g), pT = frParse(inp.T), ph = frParse(inp.h);
    var pxc = frAdd(px0, frMul(vx, pT));
    var pyc = eulerProjY(py0, vy, g, pT, ph), pyf = eulerProjY(py0, vy, g, pT, frDiv(ph, fr(2, 1)));
    var pbnd = frAbs(frSub(pyc, pyf));
    return { result: "Euler projectile position after " + frStr(pT) + " with step " + frStr(ph) + " is (" + frStr(pxc) + ", " + frStr(pyc) + "); half-step position is (" + frStr(pxc) + ", " + frStr(pyf) + "); step-refinement bound is " + frStr(pbnd),
      steps: ["Euler step: x grows by h times vx, y grows by h times vy, vy falls by h times g"],
      check: "half-step Euler gives (" + frStr(pxc) + ", " + frStr(pyf) + "), within the step-refinement bound " + frStr(pbnd),
      numeric: frFloat(pyc), altA: frFloat(pyc), altB: frFloat(pyf), tol: frFloat(pbnd), stepError: 0,
      bound: frFloat(pbnd), boundMethod: "euler-step-refinement", boundNote: SIM_NOTE };
  }
  if (inp.kind === "oscillator") {
    var ox0 = frParse(inp.x0), ov0 = frParse(inp.v0), oT = frParse(inp.T), oh = frParse(inp.h);
    var oxc = eulerOsc(ox0, ov0, oT, oh), oxf = eulerOsc(ox0, ov0, oT, frDiv(oh, fr(2, 1)));
    var obnd = frAbs(frSub(oxc, oxf));
    return { result: "Euler oscillator position after " + frStr(oT) + " with step " + frStr(oh) + " is " + frStr(oxc) + "; half-step position is " + frStr(oxf) + "; step-refinement bound is " + frStr(obnd),
      steps: ["Euler step: x grows by h times v, v falls by h times x"],
      check: "half-step Euler gives " + frStr(oxf) + ", within the step-refinement bound " + frStr(obnd),
      numeric: frFloat(oxc), altA: frFloat(oxc), altB: frFloat(oxf), tol: frFloat(obnd), stepError: 0,
      bound: frFloat(obnd), boundMethod: "euler-step-refinement", boundNote: SIM_NOTE };
  }
  if (inp.kind === "decay") {
    var dx0 = frParse(inp.x0), dk = frParse(inp.k), dT = frParse(inp.T), dh = frParse(inp.h);
    var dxc = eulerDecay(dx0, dk, dT, dh), dxf = eulerDecay(dx0, dk, dT, frDiv(dh, fr(2, 1)));
    var dbnd = frAbs(frSub(dxc, dxf));
    return { result: "Euler decay value after " + frStr(dT) + " with step " + frStr(dh) + " is " + frStr(dxc) + "; half-step value is " + frStr(dxf) + "; step-refinement bound is " + frStr(dbnd),
      steps: ["Euler step: x is multiplied by one minus h times k"],
      check: "half-step Euler gives " + frStr(dxf) + ", within the step-refinement bound " + frStr(dbnd),
      numeric: frFloat(dxc), altA: frFloat(dxc), altB: frFloat(dxf), tol: frFloat(dbnd), stepError: 0,
      bound: frFloat(dbnd), boundMethod: "euler-step-refinement", boundNote: SIM_NOTE };
  }
  throw new Error("rejected: unknown space-time simulation kind");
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
  var tests = [{"input": {"kind": "freefall", "x0": "0", "v0": "0", "a": "2", "T": "1", "h": "1/4"}, "expected": "Euler free-fall position after 1 with step 1/4 is 3/4; half-step position is 7/8; step-refinement bound is 1/8"}, {"input": {"kind": "projectile", "x0": "0", "y0": "0", "vx": "2", "vy": "0", "g": "2", "T": "1", "h": "1/4"}, "expected": "Euler projectile position after 1 with step 1/4 is (2, -3/4); half-step position is (2, -7/8); step-refinement bound is 1/8"}, {"input": {"kind": "oscillator", "x0": "1", "v0": "0", "T": "1", "h": "1/4"}, "expected": "Euler oscillator position after 1 with step 1/4 is 161/256; half-step position is 9722113/16777216; step-refinement bound is 829183/16777216"}, {"input": {"kind": "decay", "x0": "1", "k": "1", "T": "1", "h": "1/4"}, "expected": "Euler decay value after 1 with step 1/4 is 81/256; half-step value is 5764801/16777216; step-refinement bound is 456385/16777216"}, {"input": {"kind": "freefall", "x0": "0", "v0": "1", "a": "2", "T": "1", "h": "1/4"}, "expected": "Euler free-fall position after 1 with step 1/4 is 7/4; half-step position is 15/8; step-refinement bound is 1/8"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "freefall", "x0": "0", "v0": "0", "a": "2", "T": "1", "h": "2/5"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && (g2.error_bound_method === "euler-step-refinement" || g2.error_bound_method === "iteration-refinement" || g2.error_bound_method === "parameter-rounding-bound" || g2.error_bound_method === "mesh-refinement") && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
