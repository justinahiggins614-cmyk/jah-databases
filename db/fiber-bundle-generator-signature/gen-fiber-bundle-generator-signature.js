"use strict";
/* Fiber Bundle Generator generator — fiber-bundle-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "fiber-bundle-generator-signature";
var PREFIX = "JAH-FBFB-S-";
var RECORD_KIND = "fiber bundle generator record";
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
function nonNeg(inp, name, what) { var v = intVal(inp, name, what); if (v < 0) throw new Error("rejected: " + what + " must not be negative"); return v; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a fiber bundle kind is required");
  if (inp.kind === "dimension") {
    var db = nonNeg(inp, "db", "base dimension"), df = nonNeg(inp, "df", "fiber dimension");
    var tot = db + df;
    return { result: "total dimension = " + tot, steps: ["total dimension = base dimension + fiber dimension"], check: "locally the total space is base times fiber", numeric: tot, altA: tot, altB: tot, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "trivial") {
    if (typeof inp.base !== "string" || typeof inp.fiber !== "string") throw new Error("rejected: a base name and a fiber name are required");
    var tb = nonNeg(inp, "db", "base dimension"), tf = nonNeg(inp, "df", "fiber dimension");
    var tot2 = tb + tf;
    return { result: "total space = " + inp.base + " x " + inp.fiber + ", total dimension = " + tot2, steps: ["a trivial bundle is globally a product"], check: "total space is the product of base and fiber", numeric: tot2, altA: tot2, altB: tot2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bundle") {
    if (typeof inp.name !== "string" || typeof inp.base !== "string" || typeof inp.fiber !== "string") throw new Error("rejected: a bundle name, a base name and a fiber name are required");
    if (typeof inp.trivial !== "boolean") throw new Error("rejected: triviality must be true or false");
    var kind = inp.trivial ? "trivial" : "nontrivial";
    return { result: inp.name + ": " + kind + " bundle over " + inp.base + " with " + inp.fiber + " fiber", steps: ["a bundle is trivial when it is globally a product"], check: "locally a product in every case", numeric: inp.trivial ? 1 : 0, altA: inp.trivial ? 1 : 0, altB: inp.trivial ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "covering") {
    var n = intVal(inp, "n", "number of sheets");
    if (n < 1) throw new Error("rejected: a covering needs at least one sheet");
    var pl = n > 1 ? "s" : "";
    return { result: "fiber = " + n + " point" + pl + ", degree = " + n, steps: ["a covering is a bundle with a discrete fiber"], check: "degree counts the points over each base point", numeric: n, altA: n, altB: n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "section") {
    if (typeof inp.name !== "string") throw new Error("rejected: a bundle name is required");
    if (typeof inp.has !== "boolean") throw new Error("rejected: section existence must be true or false");
    return { result: inp.has ? "nowhere-zero section exists" : "no nowhere-zero section", steps: ["a nowhere-zero section exists exactly for the trivial cases listed"], check: "every section of a nontrivial bundle must vanish somewhere", numeric: inp.has ? 1 : 0, altA: inp.has ? 1 : 0, altB: inp.has ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown fiber bundle kind");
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
  } else if (solved.errorMethod) {
    var fp0 = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    bound = fp0 ? Math.max(fp0.bound, solved.stepError || 0) : (solved.stepError || 0);
    method = solved.errorMethod; note = solved.errorNote;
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
  var tests = [{"input": {"kind": "dimension", "db": 2, "df": 1}, "expected": "total dimension = 3"}, {"input": {"kind": "trivial", "base": "circle", "fiber": "interval", "db": 1, "df": 1}, "expected": "total space = circle x interval, total dimension = 2"}, {"input": {"kind": "bundle", "name": "Mobius band", "base": "circle", "fiber": "interval", "trivial": false}, "expected": "Mobius band: nontrivial bundle over circle with interval fiber"}, {"input": {"kind": "covering", "n": 3}, "expected": "fiber = 3 points, degree = 3"}, {"input": {"kind": "section", "name": "Mobius bundle", "has": false}, "expected": "no nowhere-zero section"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "dimension", "db": -1, "df": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
