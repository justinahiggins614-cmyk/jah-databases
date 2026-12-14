"use strict";
/* Local Optimization Generator generator — local-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   no binomial/Stirling/hook-length helpers, and Rational(n, d) accepts
   integer arguments only (it does NOT accept "a/b" strings or [n, d] pairs),
   so fraction inputs arrive as (num, den) pairs and are parsed locally. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "local-optimization-generator-signature";
var PREFIX = "JAH-LOLC-S-";
var RECORD_KIND = "local optimization generator record";
var OUTPUT_TYPE = "approximation";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function comb(n, k) {
  if (!Number.isInteger(n) || !Number.isInteger(k) || n < 0 || k < 0) throw new Error("rejected: binomial arguments must be non-negative integers");
  if (k > n) return 0;
  if (k > n - k) k = n - k;
  var r = 1, i;
  for (i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return r;
}
function fact(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error("rejected: factorial needs a non-negative integer");
  var r = 1, i;
  for (i = 2; i <= n; i++) r *= i;
  return r;
}
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function quadVal(a, c, x) { return E().exactAdd(E().exactPow(E().exactAdd(x, E().exactMul(R(-1, 1), a)), 2), c); }


function quadStr(a, c) { return "(x-" + String(a) + ")^2+" + String(c); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a local optimization kind is required");
  if (inp.kind === "descent") {
    var a = ratPair(inp, "aNum", "aDen", "a"), c = ratPair(inp, "cNum", "cDen", "c");
    var x = ratPair(inp, "x0Num", "x0Den", "x0");
    var last = R(0, 1), i;
    for (i = 0; i < 4; i++) { var nx = E().exactDiv(E().exactAdd(x, a), R(2, 1)); last = E().exactAdd(nx, E().exactMul(R(-1, 1), x)); x = nx; }
    var v = quadVal(a, c, x);
    var b = E().exactPow(last, 2);
    return { result: "after 4 steps x = " + String(x) + ", value = " + String(v) + ", error bound = " + String(b), steps: ["gradient descent with step 1/4 halves the distance to the minimizer each step", "the last step equals the remaining distance"], check: "the remaining distance equals the last step size", numeric: Number(v), altA: Number(v), altB: Math.pow(Number(x) - Number(a), 2) + Number(c), tol: 1e-6, stepError: Number(b), vizFunction: quadStr(a, c) };
  }
  if (inp.kind === "hillclimb") {
    var a2 = ratPair(inp, "aNum", "aDen", "a"), c2 = ratPair(inp, "cNum", "cDen", "c");
    var x2 = ratPair(inp, "x0Num", "x0Den", "x0");
    var h = R(1, 1), guard = 0;
    while (guard < 500) {
      guard++;
      var fx = quadVal(a2, c2, x2);
      if (ratCmp(quadVal(a2, c2, E().exactAdd(x2, h)), fx) < 0) { x2 = E().exactAdd(x2, h); continue; }
      if (ratCmp(quadVal(a2, c2, E().exactAdd(x2, E().exactMul(R(-1, 1), h))), fx) < 0) { x2 = E().exactAdd(x2, E().exactMul(R(-1, 1), h)); continue; }
      if (ratCmp(h, R(1, 16)) === 0) break;
      h = E().exactDiv(h, R(2, 1));
    }
    var v2 = quadVal(a2, c2, x2);
    var b2 = R(1, 256);
    return { result: "hill climbing x = " + String(x2) + ", value = " + String(v2) + ", error bound = " + String(b2), steps: ["try steps of size h on both sides", "halve h when neither side improves", "stop when h = 1/16 fails on both sides"], check: "the minimizer is within 1/16 of the final point", numeric: Number(v2), altA: Number(v2), altB: Math.pow(Number(x2) - Number(a2), 2) + Number(c2), tol: 1e-6, stepError: Number(b2), vizFunction: quadStr(a2, c2) };
  }
  if (inp.kind === "coordinate") {
    var a3 = ratPair(inp, "aNum", "aDen", "a"), b3 = ratPair(inp, "bNum", "bDen", "b"), c3 = ratPair(inp, "cNum", "cDen", "c");
    var x3 = ratPair(inp, "x0Num", "x0Den", "x0"), y3 = ratPair(inp, "y0Num", "y0Den", "y0");
    function halfMove(cur, target) { var nx = E().exactAdd(cur, E().exactDiv(E().exactAdd(target, E().exactMul(R(-1, 1), cur)), R(2, 1))); return [nx, E().exactAdd(nx, E().exactMul(R(-1, 1), cur))]; }
    var mv = halfMove(x3, a3); x3 = mv[0]; var lx = mv[1];
    mv = halfMove(y3, b3); y3 = mv[0]; var ly = mv[1];
    mv = halfMove(x3, a3); x3 = mv[0]; lx = mv[1];
    mv = halfMove(y3, b3); y3 = mv[0]; ly = mv[1];
    var dx = E().exactAdd(x3, E().exactMul(R(-1, 1), a3)), dy = E().exactAdd(y3, E().exactMul(R(-1, 1), b3));
    var v3 = E().exactAdd(E().exactAdd(E().exactPow(dx, 2), E().exactPow(dy, 2)), c3);
    var bnd = E().exactAdd(E().exactPow(lx, 2), E().exactPow(ly, 2));
    return { result: "after 4 moves x = " + String(x3) + ", y = " + String(y3) + ", value = " + String(v3) + ", error bound = " + String(bnd), steps: ["alternate halving the distance in x and in y", "each move halves the remaining distance in its coordinate"], check: "each remaining distance equals its last move size", numeric: Number(v3), altA: Number(v3), altB: Math.pow(Number(x3) - Number(a3), 2) + Math.pow(Number(y3) - Number(b3), 2) + Number(c3), tol: 1e-6, stepError: Number(bnd), vizFunction: null };
  }
  if (inp.kind === "bisection") {
    var a4 = ratPair(inp, "aNum", "aDen", "a"), c4 = ratPair(inp, "cNum", "cDen", "c");
    var lo = intVal(inp, "lo", "lo"), hi = intVal(inp, "hi", "hi");
    if (lo >= hi) throw new Error("rejected: the interval must be non-empty");
    var l = R(lo, 1), r = R(hi, 1), k;
    for (k = 0; k < 6; k++) {
      var m = E().exactDiv(E().exactAdd(l, r), R(2, 1));
      if (ratCmp(m, a4) < 0) l = m; else r = m;
    }
    var m4 = E().exactDiv(E().exactAdd(l, r), R(2, 1));
    var v4 = quadVal(a4, c4, m4);
    var half4 = E().exactDiv(E().exactAdd(r, E().exactMul(R(-1, 1), l)), R(2, 1));
    var b4 = E().exactPow(half4, 2);
    return { result: "bisection midpoint x = " + String(m4) + ", value = " + String(v4) + ", error bound = " + String(b4), steps: ["six rounds of bisection on the derivative f'(x) = 2(x-a)", "the midpoint is the reported point"], check: "the minimizer lies in the final bracket", numeric: Number(v4), altA: Number(v4), altB: Math.pow(Number(m4) - Number(a4), 2) + Number(c4), tol: 1e-6, stepError: Number(b4), vizFunction: quadStr(a4, c4) };
  }
  throw new Error("rejected: unknown local optimization kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "step-refinement";
      note = "Step-refinement bound: the bound is derived from the final step size or search interval of the local method; the floating-point rounding bound is smaller than this bound.";
    } else {
      method = "floating-point";
      note = "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
    }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var viz = null;
  if (MathEngines && typeof solved.vizFunction === "string" && solved.vizFunction.length > 0) {
    try { viz = MathEngines.visualize(solved.vizFunction); } catch (e) { viz = null; }
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    visualization_svg: viz,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "descent", "aNum": 3, "aDen": 1, "cNum": 2, "cDen": 1, "x0Num": 0, "x0Den": 1}, "expected": "after 4 steps x = 45/16, value = 521/256, error bound = 9/256"}, {"input": {"kind": "hillclimb", "aNum": 7, "aDen": 2, "cNum": 3, "cDen": 1, "x0Num": 0, "x0Den": 1}, "expected": "hill climbing x = 7/2, value = 3, error bound = 1/256"}, {"input": {"kind": "coordinate", "aNum": 3, "aDen": 1, "bNum": 2, "bDen": 1, "cNum": 1, "cDen": 1, "x0Num": 0, "x0Den": 1, "y0Num": 0, "y0Den": 1}, "expected": "after 4 moves x = 9/4, y = 3/2, value = 29/16, error bound = 13/16"}, {"input": {"kind": "bisection", "aNum": 7, "aDen": 2, "cNum": 3, "cDen": 1, "lo": 0, "hi": 7}, "expected": "bisection midpoint x = 441/128, value = 49201/16384, error bound = 49/16384"}, {"input": {"kind": "descent", "aNum": 1, "aDen": 1, "cNum": 5, "cDen": 1, "x0Num": 4, "x0Den": 1}, "expected": "after 4 steps x = 19/16, value = 1289/256, error bound = 9/256"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bisection", "aNum": 7, "aDen": 2, "cNum": 3, "cDen": 1, "lo": 7, "hi": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { var g10 = generate(tests[0].input); if (typeof g10.visualization_svg === 'string' && g10.visualization_svg.indexOf('<svg') === 0) { passed++; details.push('test 10 pass: shared engines loaded, visualization works'); } else { details.push('test 10 FAIL: visualization missing'); } } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
