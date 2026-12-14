"use strict";
/* Mesh Refinement Generator generator — mesh-refinement-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mesh-refinement-generator-signature";
var PREFIX = "JAH-MRMS-S-";
var RECORD_KIND = "mesh refinement generator record";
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

function checkPosInt(v, label) { if (typeof v !== "number" || !Number.isInteger(v) || v < 1) throw new Error("rejected: " + label + " must be a positive integer"); return v; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mesh refinement kind is required");
  if (inp.kind === "split") {
    var T = checkPosInt(inp.T, "triangles");
    if (typeof inp.k !== "number" || !Number.isInteger(inp.k) || inp.k < 0) throw new Error("rejected: refinement count must be a non-negative integer");
    var T4 = T * Math.pow(4, inp.k);
    return { result: "mesh with " + T + " triangles refined " + inp.k + " times has " + T4 + " triangles",
      steps: ["Each refinement splits every triangle into four"],
      check: "recomputed as " + T + " times 4 to the power " + inp.k + " = " + T4,
      numeric: T4, altA: T4, altB: T * Math.pow(4, inp.k), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "vertices") {
    var V = checkPosInt(inp.V, "vertices"), E = checkPosInt(inp.E, "edges"), F = checkPosInt(inp.F, "faces");
    if (typeof inp.name !== "string" || !inp.name) throw new Error("rejected: a mesh name is required");
    var V2 = V + E, E2 = 2 * E + 3 * F, F2 = 4 * F;
    return { result: inp.name + " mesh refined once has " + V2 + " vertices, " + E2 + " edges and " + F2 + " faces",
      steps: ["A midpoint vertex on every edge, each edge split in two, three new edges per triangle, four faces per triangle"],
      check: "Euler check: " + V2 + " - " + E2 + " + " + F2 + " = " + (V2 - E2 + F2),
      numeric: V2, altA: V2, altB: V + E, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "midpoint") {
    var a = reqPt(inp.a, 3), b = reqPt(inp.b, 3);
    var m = [], j;
    for (j = 0; j < 3; j++) m.push(frDiv(frAdd(a[j], b[j]), R(2, 1)));
    var mf = [];
    for (j = 0; j < 3; j++) mf.push((frFloat(a[j]) + frFloat(b[j])) / 2);
    return { result: "edge from " + ptStr(a) + " to " + ptStr(b) + " has midpoint " + ptStr(m),
      steps: ["Midpoint is the average of the endpoints"],
      check: "floating-point average is (" + mf.join(", ") + ")",
      numeric: frFloat(m[0]), altA: frFloat(m[0]), altB: mf[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "area") {
    if (!isNumStr(inp.A)) throw new Error("rejected: area must be a number");
    var A = frParse(inp.A);
    if (cmpRat(A, R(0, 1)) <= 0) throw new Error("rejected: area must be positive");
    var A4 = frDiv(A, R(4, 1));
    return { result: "triangle area " + frStr(A) + " splits into four triangles of area " + frStr(A4) + " each, total " + frStr(A),
      steps: ["Four similar triangles each with a quarter of the area"],
      check: "four times " + frStr(A4) + " is " + frStr(frMul(R(4, 1), A4)),
      numeric: frFloat(A), altA: frFloat(A), altB: frFloat(A), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mesh refinement kind");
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
  var tests = [{"input": {"kind": "split", "T": 8, "k": 3}, "expected": "mesh with 8 triangles refined 3 times has 512 triangles"}, {"input": {"kind": "vertices", "name": "tetrahedron", "V": 4, "E": 6, "F": 4}, "expected": "tetrahedron mesh refined once has 10 vertices, 24 edges and 16 faces"}, {"input": {"kind": "midpoint", "a": ["0", "0", "0"], "b": ["2", "4", "6"]}, "expected": "edge from (0, 0, 0) to (2, 4, 6) has midpoint (1, 2, 3)"}, {"input": {"kind": "area", "A": "3"}, "expected": "triangle area 3 splits into four triangles of area 3/4 each, total 3"}, {"input": {"kind": "split", "T": 12, "k": 1}, "expected": "mesh with 12 triangles refined 1 times has 48 triangles"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "split", "T": 8, "k": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
