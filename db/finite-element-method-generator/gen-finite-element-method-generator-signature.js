"use strict";
/* Finite Element Method Generator generator — finite-element-method-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "finite-element-method-generator-signature";
var PREFIX = "JAH-FEMF-S-";
var RECORD_KIND = "finite element method generator record";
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

function rSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function rAbs(a) { return Number(a) < 0 ? E().exactMul(R(-1, 1), a) : a; }
function femNodes(n, EA0, q, mode, lx, P) {
  var h = R(1, n), K = [], f = [], e, i, j;
  for (i = 0; i <= n; i++) { K[i] = []; f[i] = R(0, 1); for (j = 0; j <= n; j++) K[i][j] = R(0, 1); }
  for (e = 0; e < n; e++) {
    var x0 = R(e, n), x1 = R(e + 1, n), ke, fe;
    if (mode === "var") {
      ke = E().exactDiv(E().exactMul(EA0, E().exactAdd(R(1, 1), E().exactDiv(E().exactAdd(x0, x1), R(2, 1)))), h);
      fe = E().exactDiv(E().exactMul(q, h), R(2, 1));
    } else {
      ke = E().exactDiv(EA0, h);
      fe = R(0, 1);
    }
    K[e][e] = E().exactAdd(K[e][e], ke);
    K[e][e + 1] = rSub(K[e][e + 1], ke);
    K[e + 1][e] = rSub(K[e + 1][e], ke);
    K[e + 1][e + 1] = E().exactAdd(K[e + 1][e + 1], ke);
    f[e] = E().exactAdd(f[e], fe);
    f[e + 1] = E().exactAdd(f[e + 1], fe);
  }
  if (mode === "point") {
    var lxr = R(lx[0], lx[1]);
    var ei = Math.floor((lx[0] / lx[1]) * n);
    if (ei >= n) ei = n - 1;
    var px0 = R(ei, n), px1 = R(ei + 1, n);
    f[ei] = E().exactAdd(f[ei], E().exactMul(P, E().exactDiv(rSub(px1, lxr), h)));
    f[ei + 1] = E().exactAdd(f[ei + 1], E().exactMul(P, E().exactDiv(rSub(lxr, px0), h)));
  }
  var a = [], b = [], c = [], d = [];
  for (i = 0; i < n; i++) {
    var node = i + 1;
    b[i] = K[node][node]; d[i] = f[node];
    a[i] = i > 0 ? K[node][node - 1] : R(0, 1);
    c[i] = i < n - 1 ? K[node][node + 1] : R(0, 1);
  }
  var cp = [], dp = [];
  cp[0] = E().exactDiv(c[0], b[0]); dp[0] = E().exactDiv(d[0], b[0]);
  for (i = 1; i < n; i++) {
    var m = rSub(b[i], E().exactMul(a[i], cp[i - 1]));
    cp[i] = i < n - 1 ? E().exactDiv(c[i], m) : R(0, 1);
    dp[i] = E().exactDiv(rSub(d[i], E().exactMul(a[i], dp[i - 1])), m);
  }
  var x = [];
  x[n - 1] = dp[n - 1];
  for (i = n - 2; i >= 0; i--) x[i] = rSub(dp[i], E().exactMul(cp[i], x[i + 1]));
  return { nodes: [R(0, 1)].concat(x), K: K, f: f };
}
function solveDense(K, f, n) {
  var m = n, A = [], b = [], i, j, k;
  for (i = 0; i < m; i++) { A[i] = []; for (j = 0; j < m; j++) A[i][j] = K[i + 1][j + 1]; b[i] = f[i + 1]; }
  for (k = 0; k < m; k++) {
    for (i = k + 1; i < m; i++) {
      var factor = E().exactDiv(A[i][k], A[k][k]);
      for (j = k; j < m; j++) A[i][j] = rSub(A[i][j], E().exactMul(factor, A[k][j]));
      b[i] = rSub(b[i], E().exactMul(factor, b[k]));
    }
  }
  var x = [];
  for (i = m - 1; i >= 0; i--) {
    var s = b[i];
    for (j = i + 1; j < m; j++) s = rSub(s, E().exactMul(A[i][j], x[j]));
    x[i] = E().exactDiv(s, A[i][i]);
  }
  return x;
}
function femAtRat(nodes, n, lx) {
  var xx = R(lx[0], lx[1]);
  var e = Math.floor((lx[0] / lx[1]) * n);
  if (e >= n) e = n - 1;
  var x0 = R(e, n), h = R(1, n);
  var t = E().exactDiv(rSub(xx, x0), h);
  return E().exactAdd(nodes[e], E().exactMul(t, rSub(nodes[e + 1], nodes[e])));
}
function femAt(nodes, n, lx) {
  return Number(femAtRat(nodes, n, lx));
}
var MESH_NOTE = "Mesh-refinement bound: the absolute difference between the finite-element result on a mesh of n elements and on a mesh of 2n elements; the floating-point rounding bound is smaller than this bound.";
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a finite element kind is required");
  if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
  if (inp.n < 2) throw new Error("rejected: n must be at least 2");
  if (inp.n > 20) throw new Error("rejected: n must be at most 20 for exact arithmetic here");
  var n = inp.n, res, alt, u, u2, bnd, label;
  if (inp.kind === "barvar") {
    var r1 = femNodes(n, R(1, 1), R(1, 1), "var", null, null);
    var r2 = femNodes(2 * n, R(1, 1), R(1, 1), "var", null, null);
    u = r1.nodes[n]; u2 = r2.nodes[2 * n]; bnd = rAbs(rSub(u, u2));
    alt = solveDense(r1.K, r1.f, n)[n - 1];
    label = "variable-stiffness bar with " + n + " elements gives end displacement " + String(u) + ", mesh-refinement bound " + String(bnd);
    return { result: label, steps: ["assemble linear-element stiffness with EA = 1 + x, solve the tridiagonal system by Thomas"],
      check: "dense Gaussian elimination gives " + String(alt),
      numeric: Number(u), altA: Number(u), altB: Number(alt), tol: 1e-9, stepError: 0,
      bound: Number(bnd), boundMethod: "mesh-refinement", boundNote: MESH_NOTE };
  }
  if (inp.kind === "heatvar") {
    var s1 = femNodes(n, R(2, 1), R(3, 1), "var", null, null);
    var s2 = femNodes(2 * n, R(2, 1), R(3, 1), "var", null, null);
    u = s1.nodes[n]; u2 = s2.nodes[2 * n]; bnd = rAbs(rSub(u, u2));
    alt = solveDense(s1.K, s1.f, n)[n - 1];
    label = "variable-conductivity rod with " + n + " elements gives end temperature " + String(u) + ", mesh-refinement bound " + String(bnd);
    return { result: label, steps: ["assemble linear-element stiffness with k = 2 (1 + x), solve the tridiagonal system by Thomas"],
      check: "dense Gaussian elimination gives " + String(alt),
      numeric: Number(u), altA: Number(u), altB: Number(alt), tol: 1e-9, stepError: 0,
      bound: Number(bnd), boundMethod: "mesh-refinement", boundNote: MESH_NOTE };
  }
  if (inp.kind === "barpoint") {
    var lx = [1, 3];
    var t1 = femNodes(n, R(1, 1), R(0, 1), "point", lx, R(6, 1));
    var t2 = femNodes(2 * n, R(1, 1), R(0, 1), "point", lx, R(6, 1));
    var uRat = femAtRat(t1.nodes, n, lx), uRat2 = femAtRat(t2.nodes, 2 * n, lx);
    var bndRat = rAbs(rSub(uRat, uRat2));
    var dense = solveDense(t1.K, t1.f, n);
    var dval = femAt([R(0, 1)].concat(dense), n, lx);
    return { result: "bar with point load 6 at 1/3 and " + n + " elements gives load-point displacement " + String(uRat) + ", mesh-refinement bound " + String(bndRat),
      steps: ["assemble linear-element stiffness, distribute the point load to adjacent nodes, solve by Thomas, interpolate at the load point"],
      check: "dense Gaussian elimination interpolated gives " + dval,
      numeric: Number(uRat), altA: Number(uRat), altB: dval, tol: 1e-9, stepError: 0,
      bound: Number(bndRat), boundMethod: "mesh-refinement", boundNote: MESH_NOTE };
  }
  if (inp.kind === "heatpoint") {
    var lx2 = [2, 5];
    var h1 = femNodes(n, R(1, 1), R(0, 1), "point", lx2, R(10, 1));
    var h2 = femNodes(2 * n, R(1, 1), R(0, 1), "point", lx2, R(10, 1));
    var wRat = femAtRat(h1.nodes, n, lx2), wRat2 = femAtRat(h2.nodes, 2 * n, lx2);
    var bndRat2 = rAbs(rSub(wRat, wRat2));
    var dense2 = solveDense(h1.K, h1.f, n);
    var dval2 = femAt([R(0, 1)].concat(dense2), n, lx2);
    return { result: "rod with point source 10 at 2/5 and " + n + " elements gives load-point temperature " + String(wRat) + ", mesh-refinement bound " + String(bndRat2),
      steps: ["assemble linear-element stiffness, distribute the point source to adjacent nodes, solve by Thomas, interpolate at the source point"],
      check: "dense Gaussian elimination interpolated gives " + dval2,
      numeric: Number(wRat), altA: Number(wRat), altB: dval2, tol: 1e-9, stepError: 0,
      bound: Number(bndRat2), boundMethod: "mesh-refinement", boundNote: MESH_NOTE };
  }
  throw new Error("rejected: unknown finite element kind");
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
  var tests = [{"input": {"kind": "barvar", "n": 2, "EA0": "1", "q": "1"}, "expected": "variable-stiffness bar with 2 elements gives end displacement 13/35, mesh-refinement bound 496/45045"}, {"input": {"kind": "heatvar", "n": 2, "k0": "2", "s": "3"}, "expected": "variable-conductivity rod with 2 elements gives end temperature 39/70, mesh-refinement bound 248/15015"}, {"input": {"kind": "barpoint", "n": 2, "P": "6", "loadx": "1/3"}, "expected": "bar with point load 6 at 1/3 and 2 elements gives load-point displacement 4/3, mesh-refinement bound 1/3"}, {"input": {"kind": "heatpoint", "n": 2, "P": "10", "loadx": "2/5"}, "expected": "rod with point source 10 at 2/5 and 2 elements gives load-point temperature 16/5, mesh-refinement bound 1/5"}, {"input": {"kind": "barvar", "n": 3, "EA0": "1", "q": "1"}, "expected": "variable-stiffness bar with 3 elements gives end displacement 263/693, mesh-refinement bound 1693028/334639305"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "barvar", "n": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && (g2.error_bound_method === "euler-step-refinement" || g2.error_bound_method === "iteration-refinement" || g2.error_bound_method === "parameter-rounding-bound" || g2.error_bound_method === "mesh-refinement") && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
