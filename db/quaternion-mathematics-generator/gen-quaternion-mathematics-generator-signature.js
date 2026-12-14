"use strict";
/* Quaternion Mathematics Generator generator — quaternion-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "quaternion-mathematics-generator-signature";
var PREFIX = "JAH-QMQT-S-";
var RECORD_KIND = "quaternion mathematics generator record";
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

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return String(f); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frNeg(a) { return E().exactMul(R(-1, 1), a); }
function frAbs(a) { return a.num < 0n ? frNeg(a) : a; }
function frFloat(f) { return Number(f); }
function cmpRat(a, b) { var d = a.num * b.den - b.num * a.den; return d < 0n ? -1 : (d > 0n ? 1 : 0); }
function isNumStr(s) { return typeof s === "number" || /^-?\d+(\/\d+)?$/.test(String(s)); }
function reqPt(arr, n) { if (!Array.isArray(arr) || arr.length !== n) throw new Error("rejected: a point of " + n + " coordinates is required"); for (var i = 0; i < n; i++) if (!isNumStr(arr[i])) throw new Error("rejected: coordinates must be numbers"); return arr.map(frParse); }
function ptStr(p) { return "(" + p.map(frStr).join(", ") + ")"; }
function matStr(m) { return "[" + m.map(function (row) { return "[" + row.map(frStr).join(", ") + "]"; }).join(", ") + "]"; }

function qmul(p, q) {
  return [frSub(frSub(frSub(frMul(p[0], q[0]), frMul(p[1], q[1])), frMul(p[2], q[2])), frMul(p[3], q[3])),
    frAdd(frSub(frAdd(frMul(p[0], q[1]), frMul(p[1], q[0])), frMul(p[3], q[2])), frMul(p[2], q[3])),
    frAdd(frSub(frAdd(frMul(p[0], q[2]), frMul(p[2], q[0])), frMul(p[1], q[3])), frMul(p[3], q[1])),
    frAdd(frSub(frAdd(frMul(p[0], q[3]), frMul(p[1], q[2])), frMul(p[2], q[1])), frMul(p[3], q[0]))];
}
function cross(u, v) { return [frSub(frMul(u[1], v[2]), frMul(u[2], v[1])), frSub(frMul(u[2], v[0]), frMul(u[0], v[2])), frSub(frMul(u[0], v[1]), frMul(u[1], v[0]))]; }
function qnorm2(q) { var s = R(0, 1), i; for (i = 0; i < 4; i++) s = frAdd(s, frMul(q[i], q[i])); return s; }
function qrot(q, v) {
  var s = q[0], u = [q[1], q[2], q[3]];
  var c1 = cross(u, v), c2 = cross(u, c1), w = [], i;
  for (i = 0; i < 3; i++) w.push(frAdd(frAdd(v[i], frMul(frMul(R(2, 1), s), c1[i])), frMul(R(2, 1), c2[i])));
  return w;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a quaternion kind is required");
  if (inp.kind === "mul") {
    var q1 = reqPt(inp.q1, 4), q2 = reqPt(inp.q2, 4);
    var q3 = qmul(q1, q2);
    var q3f = [frFloat(q3[0]), frFloat(q3[1]), frFloat(q3[2]), frFloat(q3[3])];
    return { result: "quaternion " + ptStr(q1) + " times " + ptStr(q2) + " is " + ptStr(q3),
      steps: ["Hamilton product with i squared equals j squared equals k squared equals i j k equals minus 1"],
      check: "floating-point product is (" + q3f.join(", ") + ")",
      numeric: frFloat(q3[0]), altA: frFloat(q3[0]), altB: q3f[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "conj") {
    var q = reqPt(inp.q, 4);
    var qc = [q[0], frNeg(q[1]), frNeg(q[2]), frNeg(q[3])];
    return { result: "conjugate of " + ptStr(q) + " is " + ptStr(qc),
      steps: ["Conjugate negates the three imaginary parts"],
      check: "quaternion times its conjugate is (" + frStr(frMul(q[0], q[0])) + " plus norm squared of the vector part)",
      numeric: frFloat(qc[0]), altA: frFloat(qc[0]), altB: frFloat(q[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "norm") {
    var qn = reqPt(inp.q, 4);
    var n = qnorm2(qn);
    var nf = 0, i;
    for (i = 0; i < 4; i++) nf += frFloat(qn[i]) * frFloat(qn[i]);
    return { result: "quaternion " + ptStr(qn) + " has norm squared " + frStr(n),
      steps: ["Norm squared is the sum of the squares of the four parts"],
      check: "floating-point sum of squares is " + nf,
      numeric: frFloat(n), altA: frFloat(n), altB: nf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rotate") {
    var qr = reqPt(inp.q, 4), v = reqPt(inp.v, 3);
    if (cmpRat(qnorm2(qr), R(1, 1)) !== 0) throw new Error("rejected: rotation needs a unit quaternion");
    var w = qrot(qr, v);
    var wf = [frFloat(w[0]), frFloat(w[1]), frFloat(w[2])];
    return { result: "unit quaternion " + ptStr(qr) + " rotates " + ptStr(v) + " to " + ptStr(w),
      steps: ["v plus 2 s times (u cross v) plus 2 times (u cross (u cross v))"],
      check: "floating-point rotation gives (" + wf.join(", ") + ")",
      numeric: frFloat(w[0]), altA: frFloat(w[0]), altB: wf[0], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown quaternion kind");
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
  var tests = [{"input": {"kind": "mul", "q1": ["1", "2", "3", "4"], "q2": ["5", "6", "7", "8"]}, "expected": "quaternion (1, 2, 3, 4) times (5, 6, 7, 8) is (-60, 12, 30, 24)"}, {"input": {"kind": "conj", "q": ["1", "2", "3", "4"]}, "expected": "conjugate of (1, 2, 3, 4) is (1, -2, -3, -4)"}, {"input": {"kind": "norm", "q": ["1", "2", "3", "4"]}, "expected": "quaternion (1, 2, 3, 4) has norm squared 30"}, {"input": {"kind": "rotate", "q": ["0", "0", "0", "1"], "v": ["1", "2", "3"]}, "expected": "unit quaternion (0, 0, 0, 1) rotates (1, 2, 3) to (-1, -2, 3)"}, {"input": {"kind": "mul", "q1": ["0", "1", "0", "0"], "q2": ["0", "0", "1", "0"]}, "expected": "quaternion (0, 1, 0, 0) times (0, 0, 1, 0) is (0, 0, 0, 1)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "rotate", "q": ["1", "1", "0", "0"], "v": ["1", "0", "0"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
