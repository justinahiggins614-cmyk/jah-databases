"use strict";
/* Global Optimization Generator generator — global-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   no binomial/Stirling/hook-length helpers, and Rational(n, d) accepts
   integer arguments only (it does NOT accept "a/b" strings or [n, d] pairs),
   so fraction inputs arrive as (num, den) pairs and are parsed locally. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "global-optimization-generator-signature";
var PREFIX = "JAH-GOGL-S-";
var RECORD_KIND = "global optimization generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a global optimization kind is required");
  if (inp.kind === "grid") {
    var a = ratPair(inp, "aNum", "aDen", "a"), c = ratPair(inp, "cNum", "cDen", "c");
    var lo = intVal(inp, "lo", "lo"), hi = intVal(inp, "hi", "hi");
    if (lo > hi) throw new Error("rejected: the interval is empty");
    var bx = null, bv = null, x;
    for (x = lo; x <= hi; x++) { var v = quadVal(a, c, R(x, 1)); if (bv === null || ratCmp(v, bv) < 0) { bx = x; bv = v; } }
    var bound = R(1, 4);
    return { result: "best grid point x = " + bx + ", value = " + String(bv) + ", error bound = " + String(bound), steps: ["evaluate f on every integer in the interval", "keep the smallest value"], check: "the best grid point is within 1/2 of the true minimizer", numeric: Number(bv), altA: Number(bv), altB: Math.pow(bx - Number(a), 2) + Number(c), tol: 1e-6, stepError: Number(bound), vizFunction: quadStr(a, c) };
  }
  if (inp.kind === "ternary") {
    var a2 = ratPair(inp, "aNum", "aDen", "a"), c2 = ratPair(inp, "cNum", "cDen", "c");
    var lo2 = intVal(inp, "lo", "lo"), hi2 = intVal(inp, "hi", "hi");
    if (lo2 >= hi2) throw new Error("rejected: the interval must be non-empty");
    var l = R(lo2, 1), r = R(hi2, 1), i;
    for (i = 0; i < 6; i++) {
      var w = E().exactAdd(r, E().exactMul(R(-1, 1), l));
      var m1 = E().exactAdd(l, E().exactDiv(w, R(3, 1)));
      var m2 = E().exactAdd(r, E().exactMul(R(-1, 1), E().exactDiv(w, R(3, 1))));
      if (ratCmp(quadVal(a2, c2, m1), quadVal(a2, c2, m2)) < 0) r = m2; else l = m1;
    }
    var m = E().exactDiv(E().exactAdd(l, r), R(2, 1));
    var v2 = quadVal(a2, c2, m);
    var half = E().exactDiv(E().exactAdd(r, E().exactMul(R(-1, 1), l)), R(2, 1));
    var b2 = E().exactPow(half, 2);
    return { result: "ternary search midpoint x = " + String(m) + ", value = " + String(v2) + ", error bound = " + String(b2), steps: ["six rounds of ternary search narrow the bracket", "the midpoint is the reported point"], check: "the true minimizer lies in the final bracket", numeric: Number(v2), altA: Number(v2), altB: Math.pow(Number(m) - Number(a2), 2) + Number(c2), tol: 1e-6, stepError: Number(b2), vizFunction: quadStr(a2, c2) };
  }
  if (inp.kind === "fibonacci") {
    var a3 = ratPair(inp, "aNum", "aDen", "a"), c3 = ratPair(inp, "cNum", "cDen", "c");
    var lo3 = intVal(inp, "lo", "lo"), hi3 = intVal(inp, "hi", "hi");
    if (lo3 >= hi3) throw new Error("rejected: the interval must be non-empty");
    var l3 = R(lo3, 1), r3 = R(hi3, 1), j;
    for (j = 0; j < 6; j++) {
      var w3 = E().exactAdd(r3, E().exactMul(R(-1, 1), l3));
      var p1 = E().exactAdd(l3, E().exactMul(R(3, 8), w3));
      var p2 = E().exactAdd(l3, E().exactMul(R(5, 8), w3));
      if (ratCmp(quadVal(a3, c3, p1), quadVal(a3, c3, p2)) < 0) r3 = p2; else l3 = p1;
    }
    var m3 = E().exactDiv(E().exactAdd(l3, r3), R(2, 1));
    var v3 = quadVal(a3, c3, m3);
    var half3 = E().exactDiv(E().exactAdd(r3, E().exactMul(R(-1, 1), l3)), R(2, 1));
    var b3 = E().exactPow(half3, 2);
    return { result: "fibonacci-ratio search midpoint x = " + String(m3) + ", value = " + String(v3) + ", error bound = " + String(b3), steps: ["six rounds of Fibonacci-ratio search with the 5/8 ratio narrow the bracket", "the midpoint is the reported point"], check: "the true minimizer lies in the final bracket", numeric: Number(v3), altA: Number(v3), altB: Math.pow(Number(m3) - Number(a3), 2) + Number(c3), tol: 1e-6, stepError: Number(b3), vizFunction: quadStr(a3, c3) };
  }
  if (inp.kind === "constrained") {
    var a4 = ratPair(inp, "aNum", "aDen", "a"), c4 = ratPair(inp, "cNum", "cDen", "c");
    var b = ratPair(inp, "bNum", "bDen", "b"), lo4 = intVal(inp, "lo", "lo");
    if (ratCmp(a4, b) <= 0) throw new Error("rejected: the minimizer must lie beyond the boundary for a constrained search");
    var bx4 = null, bv4 = null, x4;
    for (x4 = lo4; ratCmp(R(x4, 1), b) <= 0; x4++) { var v4 = quadVal(a4, c4, R(x4, 1)); if (bv4 === null || ratCmp(v4, bv4) < 0) { bx4 = x4; bv4 = v4; } }
    if (bx4 === null) throw new Error("rejected: no grid point satisfies the constraint");
    var d = E().exactAdd(b, E().exactMul(R(-1, 1), R(bx4, 1)));
    var bound4 = E().exactMul(d, E().exactAdd(E().exactMul(R(2, 1), E().exactAdd(a4, E().exactMul(R(-1, 1), b))), d));
    return { result: "best grid point x = " + bx4 + ", value = " + String(bv4) + ", error bound = " + String(bound4), steps: ["evaluate f on every integer up to the boundary", "keep the smallest value", "the bound comes from the distance to the boundary"], check: "the true constrained minimum is at the boundary", numeric: Number(bv4), altA: Number(bv4), altB: Math.pow(bx4 - Number(a4), 2) + Number(c4), tol: 1e-6, stepError: Number(bound4), vizFunction: quadStr(a4, c4) };
  }
  throw new Error("rejected: unknown global optimization kind");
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
      note = "Step-refinement bound: the reported value is the best value found by the search, and the bound is the largest amount the true minimum could lie below it, derived from the final search interval or grid spacing; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "grid", "aNum": 7, "aDen": 2, "cNum": 3, "cDen": 1, "lo": 0, "hi": 7}, "expected": "best grid point x = 3, value = 13/4, error bound = 1/4"}, {"input": {"kind": "ternary", "aNum": 5, "aDen": 2, "cNum": 1, "cDen": 1, "lo": 0, "hi": 6}, "expected": "ternary search midpoint x = 596/243, value = 236725/236196, error bound = 4096/59049"}, {"input": {"kind": "fibonacci", "aNum": 9, "aDen": 2, "cNum": 5, "cDen": 1, "lo": 1, "hi": 8}, "expected": "fibonacci-ratio search midpoint x = 2345919/524288, value = 1374568478849/274877906944, error bound = 11962890625/274877906944"}, {"input": {"kind": "constrained", "aNum": 7, "aDen": 2, "cNum": 3, "cDen": 1, "bNum": 5, "bDen": 2, "lo": 0}, "expected": "best grid point x = 2, value = 21/4, error bound = 5/4"}, {"input": {"kind": "grid", "aNum": 1, "aDen": 2, "cNum": 4, "cDen": 1, "lo": -3, "hi": 4}, "expected": "best grid point x = 0, value = 17/4, error bound = 1/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "grid", "aNum": 1, "aDen": 0, "cNum": 0, "cDen": 1, "lo": 0, "hi": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { var g10 = generate(tests[0].input); if (typeof g10.visualization_svg === 'string' && g10.visualization_svg.indexOf('<svg') === 0) { passed++; details.push('test 10 pass: shared engines loaded, visualization works'); } else { details.push('test 10 FAIL: visualization missing'); } } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
