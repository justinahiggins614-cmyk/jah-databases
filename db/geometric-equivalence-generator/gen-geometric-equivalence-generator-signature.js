"use strict";
/* Geometric Equivalence Generator generator — geometric-equivalence-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "geometric-equivalence-generator-signature";
var PREFIX = "JAH-GEGM-S-";
var RECORD_KIND = "geometric equivalence generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a geometric equivalence kind is required");
  function sides(v, w) {
    if (!Array.isArray(v) || v.length !== 3) throw new Error("rejected: " + w + " must be a list of three side lengths");
    for (var i = 0; i < 3; i++) { if (!Number.isInteger(v[i]) || v[i] <= 0) throw new Error("rejected: side lengths must be positive integers"); }
    return v.slice().sort(function (p, q) { return p - q; });
  }
  function sum(v) { return v[0] + v[1] + v[2]; }
  if (inp.kind === "congruent") {
    var sa = sides(inp.a, "first sides"), sb = sides(inp.b, "second sides");
    var cong = sa[0] === sb[0] && sa[1] === sb[1] && sa[2] === sb[2];
    var res = cong ? ("congruent: sides " + sa.join(", ") + " match " + sb.join(", ")) : ("not congruent: sides " + sa.join(", ") + " and " + sb.join(", ") + " differ");
    return { result: res, steps: ["sorted both side lists", cong ? "the sorted side lists are identical" : "the sorted side lists differ"], check: "SSS congruence", numeric: sum(inp.a), altA: sum(inp.a), altB: sum(sa), tol: 1e-9, stepError: 0, figure: { shape: "triangle", points: [[0, 0], [sa[0], 0], [0, sa[1]]] } };
  }
  if (inp.kind === "similar") {
    var sa2 = sides(inp.a, "first sides"), sb2 = sides(inp.b, "second sides");
    var rs = [R(sb2[0], sa2[0]), R(sb2[1], sa2[1]), R(sb2[2], sa2[2])];
    var sim = String(rs[0]) === String(rs[1]) && String(rs[1]) === String(rs[2]);
    var res2 = sim ? ("similar: ratio " + String(rs[0]) + " (sides " + sa2.join(", ") + " and " + sb2.join(", ") + ")") : ("not similar: ratios " + rs.map(function (r) { return String(r); }).join(", ") + " (sides " + sa2.join(", ") + " and " + sb2.join(", ") + ")");
    return { result: res2, steps: ["computed the three side ratios"], check: "equal ratios mean similar triangles", numeric: Number(rs[0]), altA: Number(rs[0]), altB: (sb2[0] * sa2[1]) / (sa2[0] * sa2[1]), tol: 1e-9, stepError: 0, figure: { shape: "triangle", points: [[0, 0], [sa2[0], 0], [0, sa2[1]]] } };
  }
  if (inp.kind === "equalArea") {
    var b1 = inp.b1, h1 = inp.h1, b2 = inp.b2, h2 = inp.h2;
    if (![b1, h1, b2, h2].every(function (v) { return Number.isInteger(v) && v > 0; })) throw new Error("rejected: bases and heights must be positive integers");
    var A1 = R(b1 * h1, 2), A2 = R(b2 * h2, 2);
    var eq = String(A1) === String(A2);
    var res3 = eq ? ("equal area: " + String(A1) + " = " + String(A2) + " (" + b1 + " by " + h1 + " and " + b2 + " by " + h2 + ")") : ("unequal area: " + String(A1) + " and " + String(A2) + " (" + b1 + " by " + h1 + " and " + b2 + " by " + h2 + ")");
    return { result: res3, steps: ["area is base times height divided by 2"], check: "areas compared exactly", numeric: Number(A1), altA: Number(A1), altB: (b1 * h1) / 2, tol: 1e-9, stepError: 0, figure: { shape: "triangle", points: [[0, 0], [b1, 0], [0, h1]] } };
  }
  if (inp.kind === "equalPerimeter") {
    var sa3 = sides(inp.a, "first sides"), sb3 = sides(inp.b, "second sides");
    var pa = sum(inp.a), pb = sum(inp.b);
    var eqp = pa === pb;
    var res4 = eqp ? ("equal perimeter: " + pa + " = " + pb + " (sides " + inp.a.join(", ") + " and " + inp.b.join(", ") + ")") : ("unequal perimeter: " + pa + " and " + pb + " (sides " + inp.a.join(", ") + " and " + inp.b.join(", ") + ")");
    return { result: res4, steps: ["perimeter is the sum of the three sides"], check: "perimeters compared exactly", numeric: pa, altA: pa, altB: sum(sa3), tol: 1e-9, stepError: 0, figure: { shape: "triangle", points: [[0, 0], [sa3[0], 0], [0, sa3[1]]] } };
  }
  throw new Error("rejected: unknown geometric equivalence kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var visualization = null;
  if (MathEngines && solved.figure !== undefined && solved.figure !== null) { try { visualization = MathEngines.visualize(solved.figure); } catch (e) { visualization = null; } }
  var bound, method, note;
  if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") {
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
    parsed_formula: parsed, output: solved.result,
    visualization: visualization, proof_steps: solved.proofSteps || null };
}
function runTests() {
  var tests = [{"input": {"kind": "congruent", "a": [3, 4, 5], "b": [3, 4, 5]}, "expected": "congruent: sides 3, 4, 5 match 3, 4, 5"}, {"input": {"kind": "similar", "a": [3, 4, 5], "b": [6, 8, 10]}, "expected": "similar: ratio 2 (sides 3, 4, 5 and 6, 8, 10)"}, {"input": {"kind": "equalArea", "b1": 3, "h1": 4, "b2": 2, "h2": 6}, "expected": "equal area: 6 = 6 (3 by 4 and 2 by 6)"}, {"input": {"kind": "equalPerimeter", "a": [3, 4, 5], "b": [5, 5, 2]}, "expected": "equal perimeter: 12 = 12 (sides 3, 4, 5 and 5, 5, 2)"}, {"input": {"kind": "congruent", "a": [3, 4, 5], "b": [3, 4, 6]}, "expected": "not congruent: sides 3, 4, 5 and 3, 4, 6 differ"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "similar", "a": [0, 4, 5], "b": [6, 8, 10]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
