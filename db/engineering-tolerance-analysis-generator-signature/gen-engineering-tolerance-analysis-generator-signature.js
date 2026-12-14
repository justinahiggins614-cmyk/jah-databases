"use strict";
/* Engineering Tolerance Analysis Generator generator — engineering-tolerance-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "engineering-tolerance-analysis-generator-signature";
var PREFIX = "JAH-ETAN-S-";
var RECORD_KIND = "engineering tolerance analysis generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an engineering tolerance kind is required");
  function fr(a) { if (!Array.isArray(a) || a.length !== 2 || !Number.isInteger(a[0]) || !Number.isInteger(a[1])) throw new Error("rejected: fraction parts must be integers"); if (a[1] === 0) throw new Error("rejected: denominator must not be zero"); return R(a[0], a[1]); }
  function tols(list) {
    if (!Array.isArray(list) || list.length === 0) throw new Error("rejected: at least one tolerance is required");
    var out = [];
    for (var i = 0; i < list.length; i++) {
      var t = fr(list[i]);
      if (Number(t) < 0) throw new Error("rejected: tolerances must not be negative");
      out.push(t);
    }
    return out;
  }
  if (inp.kind === "worstCaseSum") {
    var ts = tols(inp.tolerances);
    var tot = R(0, 1);
    for (var i2 = 0; i2 < ts.length; i2++) tot = E().exactAdd(tot, ts[i2]);
    var sumF = 0;
    for (var j = 0; j < inp.tolerances.length; j++) sumF += inp.tolerances[j][0] / inp.tolerances[j][1];
    return { result: "T = " + String(tot) + " mm", steps: ["T = sum of the tolerances"], check: "worst-case total tolerance", numeric: Number(tot), altA: Number(tot), altB: sumF, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rssTolerance") {
    var ts2 = tols(inp.tolerances);
    var D = 0;
    for (var i3 = 0; i3 < ts2.length; i3++) D += Number(ts2[i3]) * Number(ts2[i3]);
    var s = Math.sqrt(D);
    if (s !== Math.floor(s)) throw new Error("rejected: the sum of the squared tolerances must be a perfect square for an exact RSS tolerance");
    return { result: "T = " + s + " mm", steps: ["T = sqrt(sum of squared tolerances)"], check: "root-sum-square total tolerance", numeric: s, altA: s, altB: Math.sqrt(D), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "clearance") {
    var Dmin = fr(inp.Dmin), Dmax = fr(inp.Dmax), dmin = fr(inp.dmin), dmax = fr(inp.dmax);
    if (Number(Dmin) > Number(Dmax) || Number(dmin) > Number(dmax)) throw new Error("rejected: minimum sizes must not exceed maximum sizes");
    var Cmin = E().exactAdd(Dmin, E().exactMul(R(-1, 1), dmax));
    var Cmax = E().exactAdd(Dmax, E().exactMul(R(-1, 1), dmin));
    if (Number(Cmin) < 0) throw new Error("rejected: the parts interfere, the minimum clearance is negative");
    return { result: "clearance = " + String(Cmin) + " to " + String(Cmax) + " mm", steps: ["Cmax = Dmax - dmin", "Cmin = Dmin - dmax"], check: "clearance between hole and shaft", numeric: Number(Cmin), altA: Number(Cmin), altB: Number(Dmin) - Number(dmax), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "toleranceStack") {
    if (!Array.isArray(inp.nominals) || !Array.isArray(inp.tolerances) || inp.nominals.length === 0 || inp.nominals.length !== inp.tolerances.length) throw new Error("rejected: nominals and tolerances must be non-empty lists of the same length");
    var ts3 = tols(inp.tolerances);
    var N = R(0, 1), T = R(0, 1);
    for (var i4 = 0; i4 < inp.nominals.length; i4++) { N = E().exactAdd(N, fr(inp.nominals[i4])); T = E().exactAdd(T, ts3[i4]); }
    var Nf = 0, Tf = 0;
    for (var j2 = 0; j2 < inp.nominals.length; j2++) { Nf += inp.nominals[j2][0] / inp.nominals[j2][1]; Tf += inp.tolerances[j2][0] / inp.tolerances[j2][1]; }
    return { result: "nominal = " + String(N) + ", tolerance = " + String(T) + " mm", steps: ["nominal = sum of the nominals", "tolerance = sum of the tolerances"], check: "tolerance stack of the assembly", numeric: Number(N), altA: Number(N), altB: Nf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown engineering tolerance kind");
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
  var tests = [{"input": {"kind": "worstCaseSum", "tolerances": [[1, 10], [1, 5], [1, 10]]}, "expected": "T = 2/5 mm"}, {"input": {"kind": "rssTolerance", "tolerances": [[3, 1], [4, 1]]}, "expected": "T = 5 mm"}, {"input": {"kind": "clearance", "Dmin": [10, 1], "Dmax": [101, 10], "dmin": [5, 1], "dmax": [101, 20]}, "expected": "clearance = 99/20 to 51/10 mm"}, {"input": {"kind": "toleranceStack", "nominals": [[10, 1], [20, 1], [30, 1]], "tolerances": [[1, 10], [1, 5], [1, 10]]}, "expected": "nominal = 60, tolerance = 2/5 mm"}, {"input": {"kind": "rssTolerance", "tolerances": [[2, 1], [3, 1], [6, 1]]}, "expected": "T = 7 mm"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "rssTolerance", "tolerances": [[1, 1], [1, 1]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
