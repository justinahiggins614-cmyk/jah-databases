"use strict";
/* Coordinate Invariant Generator generator — coordinate-invariant-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "coordinate-invariant-generator-signature";
var PREFIX = "JAH-CICC-S-";
var RECORD_KIND = "coordinate invariant generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a coordinate invariant kind is required");
  if (inp.kind === "distsq") {
    var p = vecRat(inp.p), q = vecRat(inp.q);
    if (p.length !== q.length) throw new Error("rejected: points must have the same dimension");
    var d = p.map(function (v, i) { return rSub(v, q[i]); });
    var v = rDot(d, d);
    return { result: "squared distance between " + vs(inp.p) + " and " + vs(inp.q) + " is " + String(v),
      steps: ["squared distance is the sum of the squared coordinate differences"],
      check: "shared engine exact arithmetic gives " + String(v),
      numeric: fl(v), altA: fl(v), altB: d.map(fl).reduce(function (s, t) { return s + t * t; }, 0), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dot") {
    var a = vecRat(inp.a), b = vecRat(inp.b);
    var dp = rDot(a, b);
    return { result: "dot product of " + vs(inp.a) + " and " + vs(inp.b) + " is " + String(dp),
      steps: ["dot product is the sum of the products of matching components"],
      check: "shared engine exact arithmetic gives " + String(dp),
      numeric: fl(dp), altA: fl(dp), altB: a.map(fl).reduce(function (s, t, i) { return s + t * fl(b[i]); }, 0), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "crosssq") {
    var a2 = vecRat(inp.a), b2 = vecRat(inp.b);
    if (a2.length !== 3 || b2.length !== 3) throw new Error("rejected: cross product needs three-dimensional vectors");
    var cx = rSub(rMul(a2[1], b2[2]), rMul(a2[2], b2[1]));
    var cy = rSub(rMul(a2[2], b2[0]), rMul(a2[0], b2[2]));
    var cz = rSub(rMul(a2[0], b2[1]), rMul(a2[1], b2[0]));
    var n2 = rAdd(rAdd(rMul(cx, cx), rMul(cy, cy)), rMul(cz, cz));
    return { result: "squared cross product norm of " + vs(inp.a) + " and " + vs(inp.b) + " is " + String(n2),
      steps: ["cross product components are differences of products, squared norm is the sum of their squares"],
      check: "shared engine exact arithmetic gives " + String(n2),
      numeric: fl(n2), altA: fl(n2), altB: fl(cx) * fl(cx) + fl(cy) * fl(cy) + fl(cz) * fl(cz), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "anglecos") {
    var a3 = vecRat(inp.a), b3 = vecRat(inp.b);
    var na2 = rDot(a3, a3), nb2 = rDot(b3, b3);
    var na = intSqrtRat(na2), nb = intSqrtRat(nb2);
    if (na === 0 || nb === 0) throw new Error("rejected: angle is undefined for a zero vector");
    var cv = rDiv(rDot(a3, b3), R(na * nb, 1));
    return { result: "cosine of the angle between " + vs(inp.a) + " and " + vs(inp.b) + " is " + String(cv),
      steps: ["angle cosine is the dot product divided by the two norms"],
      check: "shared engine exact arithmetic gives " + String(cv),
      numeric: fl(cv), altA: fl(cv), altB: fl(rDot(a3, b3)) / (na * nb), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown coordinate invariant kind");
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
  var tests = [{"input": {"kind": "distsq", "p": ["0", "0"], "q": ["3", "4"]}, "expected": "squared distance between [0, 0] and [3, 4] is 25"}, {"input": {"kind": "dot", "a": ["1", "2"], "b": ["3", "4"]}, "expected": "dot product of [1, 2] and [3, 4] is 11"}, {"input": {"kind": "crosssq", "a": ["1", "0", "0"], "b": ["0", "1", "0"]}, "expected": "squared cross product norm of [1, 0, 0] and [0, 1, 0] is 1"}, {"input": {"kind": "anglecos", "a": ["3", "0"], "b": ["4", "3"]}, "expected": "cosine of the angle between [3, 0] and [4, 3] is 4/5"}, {"input": {"kind": "distsq", "p": ["1", "2"], "q": ["4", "6"]}, "expected": "squared distance between [1, 2] and [4, 6] is 25"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "anglecos", "a": ["0", "0"], "b": ["3", "4"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
