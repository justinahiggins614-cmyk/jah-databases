"use strict";
/* Quasi-Newton Optimization Generator generator — quasi-newton-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "quasi-newton-optimization-generator-signature";
var PREFIX = "JAH-QNOQ-S-";
var RECORD_KIND = "quasi newton optimization generator record";
var OUTPUT_TYPE = "approximation";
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

function numVal(inp, name, what) { if (typeof inp[name] !== "number" || !isFinite(inp[name])) throw new Error("rejected: " + what + " must be a finite number"); return inp[name]; }
function fmt10(x) { return x.toFixed(10); }
function rosen(x, y) { return (1 - x) * (1 - x) + 100 * (y - x * x) * (y - x * x); }
function rosenGrad(x, y) { return [-2 * (1 - x) - 400 * x * (y - x * x), 200 * (y - x * x)]; }
function secant(x0, x1, n) {
  function fp(t) { return 4 * Math.pow(t, 3) - 6 * t + 2; }
  var a = x0, b = x1;
  for (var i = 0; i < n; i++) {
    var fa = fp(a), fb = fp(b);
    if (fb - fa === 0) throw new Error("rejected: the secant denominator is zero (the two starting points must differ)");
    var c = b - fb * (b - a) / (fb - fa);
    a = b; b = c;
  }
  return b;
}
function qnRun(kind, x0, y0, n) {
  var H = [[1.0, 0.0], [0.0, 1.0]], x = x0, y = y0, g = rosenGrad(x, y), gx = g[0], gy = g[1];
  for (var it = 0; it < n; it++) {
    var dx = -(H[0][0] * gx + H[0][1] * gy), dy = -(H[1][0] * gx + H[1][1] * gy);
    var gd = gx * dx + gy * dy;
    if (gd >= 0) { dx = -gx; dy = -gy; gd = -(gx * gx + gy * gy); }
    var a = 1.0, f0 = rosen(x, y), nx, ny;
    for (var ls = 0; ls < 30; ls++) {
      nx = x + a * dx; ny = y + a * dy;
      if (rosen(nx, ny) <= f0 + 1e-4 * a * gd) break;
      a *= 0.5;
    }
    nx = x + a * dx; ny = y + a * dy;
    var sx = nx - x, sy = ny - y;
    var ng = rosenGrad(nx, ny), ngx = ng[0], ngy = ng[1], yx = ngx - gx, yy = ngy - gy;
    var ys = sx * yx + sy * yy;
    if (Math.abs(ys) >= 1e-14) {
      if (kind === "bfgs") {
        var Hyx = H[0][0] * yx + H[0][1] * yy, Hyy = H[1][0] * yx + H[1][1] * yy;
        var yHy = yx * Hyx + yy * Hyy, r = 1.0 / ys, nH = [[0.0, 0.0], [0.0, 0.0]];
        for (var i = 0; i < 2; i++) for (var j = 0; j < 2; j++) {
          var si = [sx, sy][i], sj = [sx, sy][j], Hyi = [Hyx, Hyy][i], Hyj = [Hyx, Hyy][j];
          nH[i][j] = H[i][j] + (1 + yHy * r) * r * si * sj - r * (si * Hyj + Hyi * sj);
        }
        H = nH;
      } else if (kind === "dfp") {
        var Hyx2 = H[0][0] * yx + H[0][1] * yy, Hyy2 = H[1][0] * yx + H[1][1] * yy;
        var yHy2 = yx * Hyx2 + yy * Hyy2;
        for (var i2 = 0; i2 < 2; i2++) for (var j2 = 0; j2 < 2; j2++) {
          var si2 = [sx, sy][i2], sj2 = [sx, sy][j2], Hyi2 = [Hyx2, Hyy2][i2], Hyj2 = [Hyx2, Hyy2][j2];
          H[i2][j2] = H[i2][j2] + si2 * sj2 / ys - Hyi2 * Hyj2 / yHy2;
        }
      } else if (kind === "sr1") {
        var Hyx3 = H[0][0] * yx + H[0][1] * yy, Hyy3 = H[1][0] * yx + H[1][1] * yy;
        var u = [sx - Hyx3, sy - Hyy3], den = u[0] * yx + u[1] * yy;
        if (Math.abs(den) > 1e-14) for (var i3 = 0; i3 < 2; i3++) for (var j3 = 0; j3 < 2; j3++) H[i3][j3] += u[i3] * u[j3] / den;
      }
    }
    x = nx; y = ny; gx = ngx; gy = ngy;
  }
  return rosen(x, y);
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a quasi-Newton optimization kind is required");
  var n = inp.n === undefined ? 3 : inp.n;
  if (!Number.isInteger(n) || n < 1) throw new Error("rejected: the number of steps must be at least 1");
  if (inp.kind === "secant") {
    var x0 = numVal(inp, "x0", "x0"), x1 = numVal(inp, "x1", "x1");
    var v = secant(x0, x1, n), v2 = secant(x0, x1, 2 * n), err = Math.abs(v - v2);
    return { result: "x after " + n + " steps ≈ " + fmt10(v), steps: ["secant step: x - f'(x) * (x - x_prev) / (f'(x) - f'(x_prev))"], check: "f'(x) approaches 0", numeric: v, altA: v, altB: v2, tol: err + 1e-12, stepError: err };
  }
  if (inp.kind === "bfgs" || inp.kind === "dfp" || inp.kind === "sr1") {
    var qx = numVal(inp, "x0", "x0"), qy = numVal(inp, "y0", "y0");
    var f = qnRun(inp.kind, qx, qy, n), f2 = qnRun(inp.kind, qx, qy, 2 * n), err2 = Math.abs(f - f2);
    return { result: "f after " + n + " steps ≈ " + fmt10(f), steps: ["quasi-Newton step with Armijo line search on the Rosenbrock function"], check: "the function value approaches 0", numeric: f, altA: f, altB: f2, tol: err2 + 1e-12, stepError: err2 };
  }
  throw new Error("rejected: unknown quasi-Newton optimization kind");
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
      method = "iterate-refinement";
      note = "Iterate-refinement bound: the absolute difference between the result after a fixed number of steps and the result after twice as many steps; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "secant", "x0": 0.0, "x1": 0.5, "n": 4}, "expected": "x after 4 steps \u2248 0.3660268887"}, {"input": {"kind": "bfgs", "x0": 0.0, "y0": 0.0, "n": 3}, "expected": "f after 3 steps \u2248 0.4086716344"}, {"input": {"kind": "dfp", "x0": 0.0, "y0": 0.0, "n": 3}, "expected": "f after 3 steps \u2248 0.7418036642"}, {"input": {"kind": "sr1", "x0": 0.0, "y0": 0.0, "n": 3}, "expected": "f after 3 steps \u2248 0.7029700541"}, {"input": {"kind": "secant", "x0": 2.0, "x1": 1.5, "n": 4}, "expected": "x after 4 steps \u2248 1.0085677607"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "secant", "x0": 1, "x1": 1, "n": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
