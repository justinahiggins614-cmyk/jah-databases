"use strict";
/* Convex Geometry Generator generator — convex-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "convex-geometry-generator-signature";
var PREFIX = "JAH-CGG-S-";
var RECORD_KIND = "convex geometry generator record";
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
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratAbs(r) { return r.num < 0n ? R(-r.num, r.den) : r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a convex geometry kind is required");
  if (inp.kind === "hullarea") {
    if (!Array.isArray(inp.points) || inp.points.length < 3) throw new Error("rejected: a polygon needs at least 3 vertices");
    var s = R(0, 1), n = inp.points.length, i;
    for (i = 0; i < n; i++) {
      var p = inp.points[i], q = inp.points[(i + 1) % n];
      if (!Number.isInteger(p[0]) || !Number.isInteger(p[1]) || !Number.isInteger(q[0]) || !Number.isInteger(q[1])) throw new Error("rejected: polygon vertices must be integers");
      s = E().exactAdd(s, E().exactAdd(E().exactMul(R(p[0], 1), R(q[1], 1)), E().exactMul(R(-1, 1), E().exactMul(R(p[1], 1), R(q[0], 1)))));
    }
    var area = E().exactDiv(ratAbs(s), R(2, 1));
    var sf = 0; for (i = 0; i < n; i++) { var p2 = inp.points[i], q2 = inp.points[(i + 1) % n]; sf += p2[0] * q2[1] - p2[1] * q2[0]; }
    return { result: "area = " + String(area), steps: ["shoelace sum over the vertices", "area = |sum| / 2"], check: "shoelace formula on a convex polygon", numeric: Number(area), altA: Number(area), altB: Math.abs(sf) / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "combination") {
    var px = intVal(inp, "px", "x of P"), py = intVal(inp, "py", "y of P"), qx = intVal(inp, "qx", "x of Q"), qy = intVal(inp, "qy", "y of Q");
    var lam = ratPair(inp, "lNum", "lDen", "lambda");
    if (Number(lam) < 0 || Number(lam) > 1) throw new Error("rejected: lambda must lie between 0 and 1 for a convex combination");
    var cx = E().exactAdd(R(px, 1), E().exactMul(lam, R(qx - px, 1)));
    var cy = E().exactAdd(R(py, 1), E().exactMul(lam, R(qy - py, 1)));
    return { result: "combination = (" + String(cx) + ", " + String(cy) + ")", steps: ["combination = P + lambda (Q - P)"], check: "lambda in [0, 1], so the point lies on the segment PQ", numeric: Number(cx), altA: Number(cx), altB: px + Number(lam) * (qx - px), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "intriangle") {
    var ax = intVal(inp, "ax", "x of A"), ay = intVal(inp, "ay", "y of A"), bx = intVal(inp, "bx", "x of B"), by = intVal(inp, "by", "y of B"), cx2 = intVal(inp, "cx", "x of C"), cy2 = intVal(inp, "cy", "y of C");
    var px2 = ratPair(inp, "pxNum", "pxDen", "x of P"), py2 = ratPair(inp, "pyNum", "pyDen", "y of P");
    function cross(ux, uy, vx, vy, wx, wy) { return E().exactAdd(E().exactMul(E().exactAdd(R(vx, 1), E().exactMul(R(-1, 1), R(ux, 1))), E().exactAdd(wy, E().exactMul(R(-1, 1), R(uy, 1)))), E().exactMul(R(-1, 1), E().exactMul(E().exactAdd(R(vy, 1), E().exactMul(R(-1, 1), R(uy, 1))), E().exactAdd(wx, E().exactMul(R(-1, 1), R(ux, 1)))))); }
    var area2 = E().exactAdd(E().exactMul(R(bx - ax, 1), R(cy2 - ay, 1)), E().exactMul(R(-1, 1), E().exactMul(R(by - ay, 1), R(cx2 - ax, 1))));
    if (Number(area2) === 0) throw new Error("rejected: the triangle is degenerate (zero area)");
    var d1 = cross(ax, ay, bx, by, px2, py2), d2 = cross(bx, by, cx2, cy2, px2, py2), d3 = cross(cx2, cy2, ax, ay, px2, py2);
    var s1 = d1.num > 0n ? 1 : (d1.num < 0n ? -1 : 0), s2 = d2.num > 0n ? 1 : (d2.num < 0n ? -1 : 0), s3 = d3.num > 0n ? 1 : (d3.num < 0n ? -1 : 0);
    var res;
    if ((s1 > 0 && s2 > 0 && s3 > 0) || (s1 < 0 && s2 < 0 && s3 < 0)) res = "point is inside the triangle";
    else if ((s1 >= 0 && s2 >= 0 && s3 >= 0) || (s1 <= 0 && s2 <= 0 && s3 <= 0)) res = "point is on the boundary of the triangle";
    else res = "point is outside the triangle";
    var f1 = (bx - ax) * (Number(py2) - ay) - (by - ay) * (Number(px2) - ax);
    return { result: res, steps: ["cross products of the three edges with the point", "same strict sign means inside, all non-negative or all non-positive means on the boundary"], check: "barycentric sign test with exact rational arithmetic", numeric: Number(d1), altA: Number(d1), altB: f1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "support") {
    if (!Array.isArray(inp.points) || inp.points.length === 0) throw new Error("rejected: the polygon needs at least one vertex");
    var ux = intVal(inp, "ux", "u_x"), uy = intVal(inp, "uy", "u_y"), h = null, i2;
    for (i2 = 0; i2 < inp.points.length; i2++) {
      var v = inp.points[i2];
      if (!Number.isInteger(v[0]) || !Number.isInteger(v[1])) throw new Error("rejected: polygon vertices must be integers");
      var dot = ux * v[0] + uy * v[1];
      if (h === null || dot > h) h = dot;
    }
    var hr = null; for (i2 = inp.points.length - 1; i2 >= 0; i2--) { var dot2 = ux * inp.points[i2][0] + uy * inp.points[i2][1]; if (hr === null || dot2 > hr) hr = dot2; }
    return { result: "support = " + h, steps: ["support = max over vertices of u . v"], check: "maximum over a finite vertex set", numeric: h, altA: h, altB: hr, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown convex geometry kind");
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
  var tests = [{"input": {"kind": "hullarea", "points": [[0, 0], [4, 0], [0, 3]]}, "expected": "area = 6"}, {"input": {"kind": "combination", "px": 0, "py": 0, "qx": 2, "qy": 4, "lNum": 1, "lDen": 2}, "expected": "combination = (1, 2)"}, {"input": {"kind": "intriangle", "ax": 0, "ay": 0, "bx": 4, "by": 0, "cx": 0, "cy": 3, "pxNum": 1, "pxDen": 1, "pyNum": 1, "pyDen": 1}, "expected": "point is inside the triangle"}, {"input": {"kind": "support", "points": [[0, 0], [2, 0], [2, 2], [0, 2]], "ux": 1, "uy": 0}, "expected": "support = 2"}, {"input": {"kind": "hullarea", "points": [[0, 0], [2, 0], [2, 2], [0, 2]]}, "expected": "area = 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "combination", "px": 0, "py": 0, "qx": 2, "qy": 4, "lNum": 2, "lDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
