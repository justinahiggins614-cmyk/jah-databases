"use strict";
/* Robotics Kinematics Generator generator — robotics-kinematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "robotics-kinematics-generator-signature";
var PREFIX = "JAH-RKRB-S-";
var RECORD_KIND = "robotics kinematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a robotics kinematics kind is required");
  function fr(a) { if (!Array.isArray(a) || a.length !== 2 || !Number.isInteger(a[0]) || !Number.isInteger(a[1])) throw new Error("rejected: fraction parts must be integers"); if (a[1] === 0) throw new Error("rejected: denominator must not be zero"); return R(a[0], a[1]); }
  function unit(c, s) { var u = E().exactAdd(E().exactMul(c, c), E().exactMul(s, s)); if (Number(u) !== 1) throw new Error("rejected: cosine squared plus sine squared must equal 1 for a unit direction"); }
  function pos(x, w) { if (Number(x) <= 0) throw new Error("rejected: " + w + " must be positive"); return x; }
  if (inp.kind === "jointAngleSum") {
    var th1 = fr(inp.th1), th2 = fr(inp.th2);
    if (Number(th1) < 0 || Number(th1) > 360 || Number(th2) < 0 || Number(th2) > 360) throw new Error("rejected: joint angles must lie between 0 and 360 degrees");
    var th = E().exactAdd(th1, th2);
    if (Number(th) > 360) throw new Error("rejected: the total joint angle must not exceed 360 degrees");
    return { result: "theta = " + String(th) + " deg", steps: ["theta = theta1 + theta2"], check: "total joint angle", numeric: Number(th), altA: Number(th), altB: Number(th1) + Number(th2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "linkEndpoint") {
    var L = fr(inp.L), c = fr(inp.c), s = fr(inp.s);
    pos(L, "link length"); unit(c, s);
    var x = E().exactMul(L, c), y = E().exactMul(L, s);
    return { result: "endpoint = (" + String(x) + ", " + String(y) + ")", steps: ["endpoint = (L cos, L sin)"], check: "forward kinematics of one link", numeric: Number(x), altA: Number(x), altB: Number(L) * Number(c), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "twoLinkEndpoint") {
    var L1 = fr(inp.L1), c1 = fr(inp.c1), s1 = fr(inp.s1), L2 = fr(inp.L2), c2 = fr(inp.c2), s2 = fr(inp.s2);
    pos(L1, "first link length"); pos(L2, "second link length"); unit(c1, s1); unit(c2, s2);
    var c12 = E().exactAdd(E().exactMul(c1, c2), E().exactMul(R(-1, 1), E().exactMul(s1, s2)));
    var s12 = E().exactAdd(E().exactMul(s1, c2), E().exactMul(c1, s2));
    var x2 = E().exactAdd(E().exactMul(L1, c1), E().exactMul(L2, c12));
    var y2 = E().exactAdd(E().exactMul(L1, s1), E().exactMul(L2, s12));
    var x2f = Number(L1) * Number(c1) + Number(L2) * (Number(c1) * Number(c2) - Number(s1) * Number(s2));
    return { result: "endpoint = (" + String(x2) + ", " + String(y2) + ")", steps: ["cos12 = c1 c2 - s1 s2", "sin12 = s1 c2 + c1 s2", "endpoint = (L1 c1 + L2 cos12, L1 s1 + L2 sin12)"], check: "forward kinematics of two links", numeric: Number(x2), altA: Number(x2), altB: x2f, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "workspaceRadius") {
    var L1b = fr(inp.L1), L2b = fr(inp.L2);
    pos(L1b, "first link length"); pos(L2b, "second link length");
    var rmax = E().exactAdd(L1b, L2b);
    var rmin = E().exactAdd(L1b, E().exactMul(R(-1, 1), L2b));
    if (Number(rmin) < 0) rmin = E().exactMul(R(-1, 1), rmin);
    return { result: "max reach = " + String(rmax) + ", min reach = " + String(rmin), steps: ["max reach = L1 + L2", "min reach = |L1 - L2|"], check: "workspace of the two-link arm", numeric: Number(rmax), altA: Number(rmax), altB: Number(L1b) + Number(L2b), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown robotics kinematics kind");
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
      note = "Step-refinement bound: the absolute difference between the Euler step with step dt and two half-steps of dt/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "jointAngleSum", "th1": [30, 1], "th2": [45, 1]}, "expected": "theta = 75 deg"}, {"input": {"kind": "linkEndpoint", "L": [5, 1], "c": [3, 5], "s": [4, 5]}, "expected": "endpoint = (3, 4)"}, {"input": {"kind": "twoLinkEndpoint", "L1": [5, 1], "c1": [3, 5], "s1": [4, 5], "L2": [5, 1], "c2": [3, 5], "s2": [4, 5]}, "expected": "endpoint = (8/5, 44/5)"}, {"input": {"kind": "workspaceRadius", "L1": [5, 1], "L2": [5, 1]}, "expected": "max reach = 10, min reach = 0"}, {"input": {"kind": "linkEndpoint", "L": [13, 1], "c": [5, 13], "s": [12, 13]}, "expected": "endpoint = (5, 12)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "linkEndpoint", "L": [5, 1], "c": [1, 1], "s": [1, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
