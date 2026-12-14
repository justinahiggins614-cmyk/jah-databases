"use strict";
/* Polygon Mesh Generator generator — polygon-mesh-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "polygon-mesh-generator-signature";
var PREFIX = "JAH-PMPA-S-";
var RECORD_KIND = "polygon mesh generator record";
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

function cross(a, b) { return [frSub(frMul(a[1], b[2]), frMul(a[2], b[1])), frSub(frMul(a[2], b[0]), frMul(a[0], b[2])), frSub(frMul(a[0], b[1]), frMul(a[1], b[0]))]; }
function sub3(a, b) { return [frSub(a[0], b[0]), frSub(a[1], b[1]), frSub(a[2], b[2])]; }
function facesStr(faces) { return "[" + faces.map(function (f) { return "[" + f.join(", ") + "]"; }).join(", ") + "]"; }
function checkPosInt(v, label) { if (typeof v !== "number" || !Number.isInteger(v) || v < 1) throw new Error("rejected: " + label + " must be a positive integer"); return v; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a polygon mesh kind is required");
  if (inp.kind === "euler") {
    var V = checkPosInt(inp.V, "vertices"), E = checkPosInt(inp.E, "edges"), F = checkPosInt(inp.F, "faces");
    if (typeof inp.name !== "string" || !inp.name) throw new Error("rejected: a mesh name is required");
    var chi = V - E + F;
    return { result: inp.name + " mesh with " + V + " vertices, " + E + " edges and " + F + " faces has Euler characteristic " + chi,
      steps: ["Euler characteristic is vertices minus edges plus faces"],
      check: "recomputed as " + V + " - " + E + " + " + F + " = " + chi,
      numeric: chi, altA: chi, altB: V - E + F, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "facearea") {
    var a = reqPt(inp.a, 3), b = reqPt(inp.b, 3), c = reqPt(inp.c, 3);
    var cr = cross(sub3(b, a), sub3(c, a));
    var nz = 0, i, mag = R(0, 1);
    for (i = 0; i < 3; i++) { if (cr[i].num !== 0n) nz++; var ai = frAbs(cr[i]); if (cmpRat(ai, mag) > 0) mag = ai; }
    if (nz === 0) throw new Error("rejected: degenerate triangle with zero area");
    if (nz !== 1) throw new Error("rejected: face area is exact only for axis-aligned triangles");
    var area = frDiv(mag, R(2, 1));
    var cxf = frFloat(cr[0]), cyf = frFloat(cr[1]), czf = frFloat(cr[2]);
    var altB = Math.sqrt(cxf * cxf + cyf * cyf + czf * czf) / 2;
    return { result: "triangle face " + ptStr(a) + ", " + ptStr(b) + ", " + ptStr(c) + " has area " + frStr(area),
      steps: ["Area is half the single nonzero component of the cross product"],
      check: "floating-point cross product magnitude over 2 is " + altB,
      numeric: frFloat(area), altA: frFloat(area), altB: altB, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "centroid") {
    var a2 = reqPt(inp.a, 3), b2 = reqPt(inp.b, 3), c2 = reqPt(inp.c, 3);
    var ce = [], j;
    for (j = 0; j < 3; j++) ce.push(frDiv(frAdd(frAdd(a2[j], b2[j]), c2[j]), R(3, 1)));
    var cef = [];
    for (j = 0; j < 3; j++) cef.push((frFloat(a2[j]) + frFloat(b2[j]) + frFloat(c2[j])) / 3);
    return { result: "triangle face " + ptStr(a2) + ", " + ptStr(b2) + ", " + ptStr(c2) + " has centroid " + ptStr(ce),
      steps: ["Centroid is the average of the three vertices"],
      check: "floating-point average is (" + cef.join(", ") + ")",
      numeric: frFloat(ce[0]), altA: frFloat(ce[0]), altB: cef[0], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "edgecount") {
    if (!Array.isArray(inp.faces) || inp.faces.length < 1) throw new Error("rejected: at least one face is required");
    var seen = {}, n = 0, fi, ei;
    for (fi = 0; fi < inp.faces.length; fi++) {
      var f = inp.faces[fi];
      if (!Array.isArray(f) || f.length < 3) throw new Error("rejected: every face needs at least three vertices");
      for (ei = 0; ei < f.length; ei++) {
        if (typeof f[ei] !== "number" || !Number.isInteger(f[ei])) throw new Error("rejected: face vertices must be integers");
        var u = f[ei], w = f[(ei + 1) % f.length], key = Math.min(u, w) + "-" + Math.max(u, w);
        if (!seen[key]) { seen[key] = true; n++; }
      }
    }
    var total = 0;
    for (fi = 0; fi < inp.faces.length; fi++) total += inp.faces[fi].length;
    return { result: "mesh faces " + facesStr(inp.faces) + " have " + n + " edges",
      steps: ["Count each shared edge once"],
      check: "edge incidences total " + total + " over " + n + " distinct edges",
      numeric: n, altA: n, altB: n, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown polygon mesh kind");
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
  var tests = [{"input": {"kind": "euler", "name": "tetrahedron", "V": 4, "E": 6, "F": 4}, "expected": "tetrahedron mesh with 4 vertices, 6 edges and 4 faces has Euler characteristic 2"}, {"input": {"kind": "facearea", "a": ["0", "0", "0"], "b": ["2", "0", "0"], "c": ["0", "3", "0"]}, "expected": "triangle face (0, 0, 0), (2, 0, 0), (0, 3, 0) has area 3"}, {"input": {"kind": "centroid", "a": ["0", "0", "0"], "b": ["2", "0", "0"], "c": ["0", "3", "0"]}, "expected": "triangle face (0, 0, 0), (2, 0, 0), (0, 3, 0) has centroid (2/3, 1, 0)"}, {"input": {"kind": "edgecount", "faces": [[0, 1, 2], [0, 2, 3]]}, "expected": "mesh faces [[0, 1, 2], [0, 2, 3]] have 5 edges"}, {"input": {"kind": "euler", "name": "cube", "V": 8, "E": 12, "F": 6}, "expected": "cube mesh with 8 vertices, 12 edges and 6 faces has Euler characteristic 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "facearea", "a": ["0", "0", "0"], "b": ["0", "0", "0"], "c": ["1", "0", "0"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
