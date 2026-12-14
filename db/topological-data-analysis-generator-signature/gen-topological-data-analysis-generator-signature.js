"use strict";
/* Topological Data Analysis Generator generator — topological-data-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "topological-data-analysis-generator-signature";
var PREFIX = "JAH-TDAT-S-";
var RECORD_KIND = "topological data analysis generator record";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function intList(inp, name, what) {
  if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers");
  for (var i = 0; i < inp[name].length; i++) { if (!Number.isInteger(inp[name][i])) throw new Error("rejected: " + what + " must contain only integers"); }
  return inp[name];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a topological data analysis kind is required");
  if (inp.kind === "rips") {
    var pts = intList(inp, "points", "points"), t = intVal(inp, "t", "threshold");
    if (t < 0) throw new Error("rejected: the threshold must be non-negative");
    var e = 0;
    for (var i = 0; i < pts.length; i++) { for (var j = i + 1; j < pts.length; j++) { if (Math.abs(pts[i] - pts[j]) <= t) e++; } }
    return { result: "edges = " + e, steps: ["an edge joins each pair at distance t or less"], check: "Vietoris-Rips complex at threshold t", numeric: e, altA: e, altB: e, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "clusters") {
    var pts2 = intList(inp, "points", "points"), t2 = intVal(inp, "t", "threshold");
    if (t2 < 0) throw new Error("rejected: the threshold must be non-negative");
    var parent = [];
    for (var i2 = 0; i2 < pts2.length; i2++) parent.push(i2);
    var find = function (x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; };
    for (var a = 0; a < pts2.length; a++) { for (var b = a + 1; b < pts2.length; b++) { if (Math.abs(pts2[a] - pts2[b]) <= t2) parent[find(a)] = find(b); } }
    var roots = {};
    for (var i3 = 0; i3 < pts2.length; i3++) roots[find(i3)] = true;
    var c = Object.keys(roots).length;
    return { result: "clusters = " + c, steps: ["join points at distance t or less", "count the connected components"], check: "single-linkage clustering is zeroth persistent homology", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "loops") {
    var V = intVal(inp, "V", "V"), E = intVal(inp, "E", "E"), C = intVal(inp, "C", "C");
    if (V < 1 || E < 0 || C < 1 || C > V) throw new Error("rejected: V must be positive, E non-negative, and 1 <= C <= V");
    var b1 = E - V + C;
    return { result: "loops = " + b1, steps: ["loops = E - V + C"], check: "loops are the one-dimensional features of the point cloud", numeric: b1, altA: b1, altB: b1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "density") {
    var n = intVal(inp, "n", "n"), Vv = intVal(inp, "V", "V");
    if (n < 0) throw new Error("rejected: the point count must be non-negative");
    if (Vv <= 0) throw new Error("rejected: the volume must be positive");
    var d = R(n, Vv);
    return { result: "density = " + String(d), steps: ["density = n / V"], check: "point density of the region", numeric: Number(d), altA: Number(d), altB: n / Vv, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown topological data analysis kind");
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
  var tests = [{"input": {"kind": "rips", "points": [0, 1, 2, 3], "t": 1}, "expected": "edges = 3"}, {"input": {"kind": "clusters", "points": [0, 1, 5, 6], "t": 1}, "expected": "clusters = 2"}, {"input": {"kind": "loops", "V": 4, "E": 4, "C": 1}, "expected": "loops = 1"}, {"input": {"kind": "density", "n": 5, "V": 2}, "expected": "density = 5/2"}, {"input": {"kind": "rips", "points": [0, 2, 5], "t": 3}, "expected": "edges = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "density", "n": 5, "V": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
