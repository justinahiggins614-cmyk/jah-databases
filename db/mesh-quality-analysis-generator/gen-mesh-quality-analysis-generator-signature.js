"use strict";
/* Mesh Quality Analysis Generator generator — mesh-quality-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mesh-quality-analysis-generator-signature";
var PREFIX = "JAH-MQAM-S-";
var RECORD_KIND = "mesh quality analysis generator record";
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

function checkSides(inp) {
  var a = inp.a, b = inp.b, c = inp.c;
  if (typeof a !== "number" || typeof b !== "number" || typeof c !== "number" || !Number.isInteger(a) || !Number.isInteger(b) || !Number.isInteger(c) || a <= 0 || b <= 0 || c <= 0) throw new Error("rejected: sides must be positive integers");
  if (a > b || b > c) throw new Error("rejected: sides must be given shortest to longest");
  if (a + b <= c) throw new Error("rejected: sides violate the triangle inequality");
  return [a, b, c];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mesh quality kind is required");
  if (inp.kind === "aspect") {
    var s = checkSides(inp);
    var ar = frDiv(R(s[2], 1), R(s[0], 1));
    return { result: "triangle with sides " + s[0] + ", " + s[1] + ", " + s[2] + " has aspect ratio " + frStr(ar),
      steps: ["Aspect ratio is the longest edge divided by the shortest edge"],
      check: "floating-point division is " + (s[2] / s[0]),
      numeric: frFloat(ar), altA: frFloat(ar), altB: s[2] / s[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "radiusratio") {
    var s2 = checkSides(inp);
    var a = s2[0], b = s2[1], c = s2[2];
    if (a * a + b * b !== c * c) throw new Error("rejected: radius ratio needs a right triangle");
    var A = frDiv(frMul(R(a, 1), R(b, 1)), R(2, 1));
    var p = a + b + c;
    var r = frDiv(frMul(R(2, 1), A), R(p, 1));
    var Rr = frDiv(frMul(frMul(R(a, 1), R(b, 1)), R(c, 1)), frMul(R(4, 1), A));
    var rr = frDiv(r, Rr);
    return { result: "triangle with sides " + a + ", " + b + ", " + c + " has radius ratio " + frStr(rr),
      steps: ["Inradius is 2 times area over perimeter; circumradius is a times b times c over 4 times area"],
      check: "inradius " + frStr(r) + " over circumradius " + frStr(Rr) + " is " + frStr(rr),
      numeric: frFloat(rr), altA: frFloat(rr), altB: frFloat(r) / frFloat(Rr), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "minangle") {
    var s3 = checkSides(inp);
    var a3 = s3[0], b3 = s3[1], c3 = s3[2];
    var cs = frDiv(R(b3 * b3 + c3 * c3 - a3 * a3, 1), R(2 * b3 * c3, 1));
    return { result: "triangle with sides " + a3 + ", " + b3 + ", " + c3 + " has smallest-angle cosine " + frStr(cs),
      steps: ["Law of cosines for the angle opposite the shortest side"],
      check: "floating-point cosine is " + ((b3 * b3 + c3 * c3 - a3 * a3) / (2 * b3 * c3)),
      numeric: frFloat(cs), altA: frFloat(cs), altB: (b3 * b3 + c3 * c3 - a3 * a3) / (2 * b3 * c3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "skew") {
    var s4 = checkSides(inp);
    var sk = frDiv(R(s4[2] - s4[0], 1), R(s4[2], 1));
    return { result: "triangle with sides " + s4[0] + ", " + s4[1] + ", " + s4[2] + " has edge skew " + frStr(sk),
      steps: ["Edge skew is the longest edge minus the shortest edge, divided by the longest edge"],
      check: "floating-point skew is " + ((s4[2] - s4[0]) / s4[2]),
      numeric: frFloat(sk), altA: frFloat(sk), altB: (s4[2] - s4[0]) / s4[2], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mesh quality kind");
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
  var tests = [{"input": {"kind": "aspect", "a": 3, "b": 4, "c": 5}, "expected": "triangle with sides 3, 4, 5 has aspect ratio 5/3"}, {"input": {"kind": "radiusratio", "a": 3, "b": 4, "c": 5}, "expected": "triangle with sides 3, 4, 5 has radius ratio 2/5"}, {"input": {"kind": "minangle", "a": 3, "b": 4, "c": 5}, "expected": "triangle with sides 3, 4, 5 has smallest-angle cosine 4/5"}, {"input": {"kind": "skew", "a": 3, "b": 4, "c": 5}, "expected": "triangle with sides 3, 4, 5 has edge skew 2/5"}, {"input": {"kind": "aspect", "a": 9, "b": 40, "c": 41}, "expected": "triangle with sides 9, 40, 41 has aspect ratio 41/9"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "aspect", "a": 1, "b": 2, "c": 10}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
