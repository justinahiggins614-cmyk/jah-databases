"use strict";
/* Spatial Interpolation Generator generator — spatial-interpolation-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "spatial-interpolation-generator-signature";
var PREFIX = "JAH-SISP-S-";
var RECORD_KIND = "spatial interpolation generator record";
var OUTPUT_TYPE = "approximation";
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
function rAbs(x) { return fl(x) < 0 ? rMul(R(-1, 1), x) : x; }
function intSqrtRat(x) { var n = fl(x); if (!Number.isInteger(n) || n < 0) throw new Error("rejected: value is not an exact rational square"); var s = Math.floor(Math.sqrt(n)); if (s * s !== n) throw new Error("rejected: value is not an exact rational square"); return s; }
function vs(v) { return "[" + v.join(", ") + "]"; }
function fl(r) { return Number(r.num) / Number(r.den); }
function flVec(a) { return a.map(fl); }
function intVal(v, name) { var n = Number(v); if (!Number.isInteger(n)) throw new Error("rejected: " + name + " must be an integer"); return n; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a spatial interpolation kind is required");
  function fq2(a, b, c, t) { return rAdd(rAdd(rMul(a, rMul(t, t)), rMul(b, t)), c); }
  if (inp.kind === "linear") {
    var a = frParse(inp.a), b = frParse(inp.b), c = frParse(inp.c);
    var x0 = frParse(inp.x0), x1 = frParse(inp.x1), x = frParse(inp.x);
    if (fl(x) <= fl(x0) || fl(x) >= fl(x1)) throw new Error("rejected: interpolation point lies outside the interval");
    var f0 = fq2(a, b, c, x0), f1 = fq2(a, b, c, x1);
    var L = rAdd(f0, rMul(rDiv(rSub(x, x0), rSub(x1, x0)), rSub(f1, f0)));
    var B = rMul(rAbs(a), rMul(rSub(x, x0), rSub(x1, x)));
    var fx = String(a) + "x^2+" + String(b) + "x+" + String(c);
    return { result: "linear interpolation of " + fx + " at " + String(x) + " between " + String(x0) + " and " + String(x1) + " is " + fl(L).toFixed(6) + " with error bound " + fl(B).toFixed(6),
      steps: ["linear interpolation joins the two endpoint values in proportion to the position"],
      check: "shared engine exact arithmetic gives " + fl(L).toFixed(6),
      numeric: fl(L), altA: fl(L), altB: fl(f0) + (fl(f1) - fl(f0)) * (fl(x) - fl(x0)) / (fl(x1) - fl(x0)), tol: 1e-6, stepError: 0,
      bound: fl(B), boundMethod: "linear-interpolation-bound", boundNote: "Linear interpolation bound: for a quadratic function the interpolation error equals the second derivative term, the absolute value of a times (x minus x0) times (x1 minus x)." };
  }
  if (inp.kind === "bilinear") {
    var ab = frParse(inp.a), bb = frParse(inp.b), db = frParse(inp.d);
    var xb0 = frParse(inp.x0), xb1 = frParse(inp.x1), yb0 = frParse(inp.y0), yb1 = frParse(inp.y1), xb = frParse(inp.x), yb = frParse(inp.y);
    if (fl(xb) <= fl(xb0) || fl(xb) >= fl(xb1) || fl(yb) <= fl(yb0) || fl(yb) >= fl(yb1)) throw new Error("rejected: interpolation point lies outside the rectangle");
    var f00 = rAdd(rAdd(rMul(ab, rMul(xb0, xb0)), rMul(bb, rMul(yb0, yb0))), db);
    var f10 = rAdd(rAdd(rMul(ab, rMul(xb1, xb1)), rMul(bb, rMul(yb0, yb0))), db);
    var f01 = rAdd(rAdd(rMul(ab, rMul(xb0, xb0)), rMul(bb, rMul(yb1, yb1))), db);
    var f11 = rAdd(rAdd(rMul(ab, rMul(xb1, xb1)), rMul(bb, rMul(yb1, yb1))), db);
    var s = rDiv(rSub(xb, xb0), rSub(xb1, xb0)), t = rDiv(rSub(yb, yb0), rSub(yb1, yb0));
    var Lb = rAdd(rAdd(rMul(rMul(rSub(R(1, 1), s), rSub(R(1, 1), t)), f00), rMul(rMul(s, rSub(R(1, 1), t)), f10)), rAdd(rMul(rMul(rSub(R(1, 1), s), t), f01), rMul(rMul(s, t), f11)));
    var Bb = rAdd(rMul(rAbs(ab), rMul(rSub(xb, xb0), rSub(xb1, xb))), rMul(rAbs(bb), rMul(rSub(yb, yb0), rSub(yb1, yb))));
    var fxb = String(ab) + "x^2+" + String(bb) + "y^2+" + String(db);
    return { result: "bilinear interpolation of " + fxb + " at (" + String(xb) + ", " + String(yb) + ") between (" + String(xb0) + ", " + String(yb0) + ") and (" + String(xb1) + ", " + String(yb1) + ") is " + fl(Lb).toFixed(6) + " with error bound " + fl(Bb).toFixed(6),
      steps: ["bilinear interpolation weights the four corner values by the position in the rectangle"],
      check: "shared engine exact arithmetic gives " + fl(Lb).toFixed(6),
      numeric: fl(Lb), altA: fl(Lb), altB: (1 - fl(s)) * (1 - fl(t)) * fl(f00) + fl(s) * (1 - fl(t)) * fl(f10) + (1 - fl(s)) * fl(t) * fl(f01) + fl(s) * fl(t) * fl(f11), tol: 1e-6, stepError: 0,
      bound: fl(Bb), boundMethod: "bilinear-interpolation-bound", boundNote: "Bilinear interpolation bound: for a sum of separate quadratics the interpolation error equals the sum of the one-variable second derivative terms." };
  }
  if (inp.kind === "trilinear") {
    var at = frParse(inp.a), bt = frParse(inp.b), ct = frParse(inp.c), dt = frParse(inp.d);
    var xt0 = frParse(inp.x0), xt1 = frParse(inp.x1), yt0 = frParse(inp.y0), yt1 = frParse(inp.y1), zt0 = frParse(inp.z0), zt1 = frParse(inp.z1), xt = frParse(inp.x), yt = frParse(inp.y), zt = frParse(inp.z);
    if (fl(xt) <= fl(xt0) || fl(xt) >= fl(xt1) || fl(yt) <= fl(yt0) || fl(yt) >= fl(yt1) || fl(zt) <= fl(zt0) || fl(zt) >= fl(zt1)) throw new Error("rejected: interpolation point lies outside the box");
    function f3(px, py, pz) { return rAdd(rAdd(rAdd(rMul(at, rMul(px, px)), rMul(bt, rMul(py, py))), rMul(ct, rMul(pz, pz))), dt); }
    var st = rDiv(rSub(xt, xt0), rSub(xt1, xt0)), tt = rDiv(rSub(yt, yt0), rSub(yt1, yt0)), ut = rDiv(rSub(zt, zt0), rSub(zt1, zt0));
    var xs = [xt0, xt1], ys = [yt0, yt1], zs = [zt0, zt1], ws = [rSub(R(1, 1), st), st], wt = [rSub(R(1, 1), tt), tt], wu = [rSub(R(1, 1), ut), ut];
    var Lt = R(0, 1), i, j, k;
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) for (k = 0; k < 2; k++) Lt = rAdd(Lt, rMul(rMul(rMul(ws[i], wt[j]), wu[k]), f3(xs[i], ys[j], zs[k])));
    var Bt = rAdd(rAdd(rMul(rAbs(at), rMul(rSub(xt, xt0), rSub(xt1, xt))), rMul(rAbs(bt), rMul(rSub(yt, yt0), rSub(yt1, yt)))), rMul(rAbs(ct), rMul(rSub(zt, zt0), rSub(zt1, zt))));
    var fxt = String(at) + "x^2+" + String(bt) + "y^2+" + String(ct) + "z^2+" + String(dt);
    return { result: "trilinear interpolation of " + fxt + " at (" + String(xt) + ", " + String(yt) + ", " + String(zt) + ") between (" + String(xt0) + ", " + String(yt0) + ", " + String(zt0) + ") and (" + String(xt1) + ", " + String(yt1) + ", " + String(zt1) + ") is " + fl(Lt).toFixed(6) + " with error bound " + fl(Bt).toFixed(6),
      steps: ["trilinear interpolation weights the eight corner values by the position in the box"],
      check: "shared engine exact arithmetic gives " + fl(Lt).toFixed(6),
      numeric: fl(Lt), altA: fl(Lt), altB: (1 - fl(st)) * (1 - fl(tt)) * (1 - fl(ut)) * fl(f3(xt0, yt0, zt0)) + fl(st) * (1 - fl(tt)) * (1 - fl(ut)) * fl(f3(xt1, yt0, zt0)) + (1 - fl(st)) * fl(tt) * (1 - fl(ut)) * fl(f3(xt0, yt1, zt0)) + (1 - fl(st)) * (1 - fl(tt)) * fl(ut) * fl(f3(xt0, yt0, zt1)) + fl(st) * fl(tt) * (1 - fl(ut)) * fl(f3(xt1, yt1, zt0)) + fl(st) * (1 - fl(tt)) * fl(ut) * fl(f3(xt1, yt0, zt1)) + (1 - fl(st)) * fl(tt) * fl(ut) * fl(f3(xt0, yt1, zt1)) + fl(st) * fl(tt) * fl(ut) * fl(f3(xt1, yt1, zt1)), tol: 1e-6, stepError: 0,
      bound: fl(Bt), boundMethod: "trilinear-interpolation-bound", boundNote: "Trilinear interpolation bound: for a sum of separate quadratics the interpolation error equals the sum of the one-variable second derivative terms." };
  }
  if (inp.kind === "nearest") {
    var an = frParse(inp.a), bn = frParse(inp.b), cn = frParse(inp.c);
    var xn0 = frParse(inp.x0), xn1 = frParse(inp.x1), xn = frParse(inp.x);
    if (fl(xn) < fl(xn0) || fl(xn) > fl(xn1)) throw new Error("rejected: interpolation point lies outside the interval");
    var near = (fl(xn) - fl(xn0) <= fl(xn1) - fl(xn)) ? xn0 : xn1;
    var vn = fq2(an, bn, cn, near);
    var Bn = rAbs(rSub(fq2(an, bn, cn, xn), vn));
    var fxn = String(an) + "x^2+" + String(bn) + "x+" + String(cn);
    return { result: "nearest neighbour value of " + fxn + " at " + String(xn) + " from node " + String(near) + " is " + fl(vn).toFixed(6) + " with error bound " + fl(Bn).toFixed(6),
      steps: ["nearest neighbour takes the value at the closest node"],
      check: "shared engine exact arithmetic gives " + fl(vn).toFixed(6),
      numeric: fl(vn), altA: fl(vn), altB: fl(an) * fl(near) * fl(near) + fl(bn) * fl(near) + fl(cn), tol: 1e-6, stepError: 0,
      bound: fl(Bn), boundMethod: "nearest-neighbour-bound", boundNote: "Nearest neighbour bound: the bound is the exact difference between the function value at the target and the value at the nearest node." };
  }
  throw new Error("rejected: unknown spatial interpolation kind");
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
  var tests = [{"input": {"kind": "linear", "a": "2", "b": "3", "c": "1", "x0": "1", "x1": "2", "x": "3/2"}, "expected": "linear interpolation of 2x^2+3x+1 at 3/2 between 1 and 2 is 10.500000 with error bound 0.500000"}, {"input": {"kind": "bilinear", "a": "2", "b": "1", "d": "1", "x0": "0", "x1": "2", "y0": "0", "y1": "2", "x": "1", "y": "1"}, "expected": "bilinear interpolation of 2x^2+1y^2+1 at (1, 1) between (0, 0) and (2, 2) is 7.000000 with error bound 3.000000"}, {"input": {"kind": "trilinear", "a": "1", "b": "2", "c": "1", "d": "0", "x0": "0", "x1": "2", "y0": "0", "y1": "2", "z0": "0", "z1": "2", "x": "1", "y": "1", "z": "1"}, "expected": "trilinear interpolation of 1x^2+2y^2+1z^2+0 at (1, 1, 1) between (0, 0, 0) and (2, 2, 2) is 8.000000 with error bound 4.000000"}, {"input": {"kind": "nearest", "a": "2", "b": "3", "c": "1", "x0": "1", "x1": "2", "x": "5/4"}, "expected": "nearest neighbour value of 2x^2+3x+1 at 5/4 from node 1 is 6.000000 with error bound 1.875000"}, {"input": {"kind": "linear", "a": "1", "b": "0", "c": "0", "x0": "0", "x1": "2", "x": "1/2"}, "expected": "linear interpolation of 1x^2+0x+0 at 1/2 between 0 and 2 is 1.000000 with error bound 0.750000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "linear", "a": "2", "b": "3", "c": "1", "x0": "1", "x1": "2", "x": "3"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && ["linear-interpolation-bound", "bilinear-interpolation-bound", "trilinear-interpolation-bound", "nearest-neighbour-bound", "quadratic-interpolation-bound", "hold-bound", "midpoint-average-bound"].indexOf(g2.error_bound_method) >= 0 && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
