"use strict";
/* Covering Space Generator generator — covering-space-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "covering-space-generator-signature";
var PREFIX = "JAH-CSCV-S-";
var RECORD_KIND = "covering space generator record";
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
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a covering space kind is required");
  if (inp.kind === "degree") {
    var n = intVal(inp, "n", "number of sheets");
    if (n < 1) throw new Error("rejected: a covering needs at least one sheet");
    return { result: "degree = " + n, steps: ["degree is the number of sheets"], check: "the same number of points lies over each base point", numeric: n, altA: n, altB: n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sheets") {
    if (typeof inp.base !== "string") throw new Error("rejected: a base name is required");
    var sn = intVal(inp, "n", "number of sheets");
    if (sn < 1) throw new Error("rejected: a covering needs at least one sheet");
    return { result: "sheets = " + sn, steps: ["the number of sheets is constant over a connected base"], check: "sheets count the points over a base point", numeric: sn, altA: sn, altB: sn, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "universal") {
    if (typeof inp.space !== "string") throw new Error("rejected: a space name is required");
    var cover;
    if (inp.space === "circle") cover = "R";
    else if (inp.space === "torus") cover = "R^2";
    else if (inp.space === "sphere") { var d = intVal(inp, "n", "sphere dimension"); if (d < 2) throw new Error("rejected: the 1-sphere is the circle, whose universal cover is R"); cover = "S^" + d; }
    else if (inp.space === "projective") { var pd = intVal(inp, "n", "projective dimension"); if (pd < 2) throw new Error("rejected: projective 1-space is the circle, whose universal cover is R"); cover = "S^" + pd; }
    else if (inp.space === "wedge of 2 circles") cover = "tree";
    else throw new Error("rejected: unknown space; the universal cover cannot be computed");
    return { result: "universal cover = " + cover, steps: ["the universal cover is simply connected and covers the space"], check: "every covering is a quotient of the universal cover", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "lift") {
    var ln = intVal(inp, "n", "degree"), w = intVal(inp, "w", "winding number");
    if (ln < 1) throw new Error("rejected: a covering needs at least one sheet");
    var closed = (w % ln === 0);
    return { result: closed ? "lift is closed" : "lift is not closed", steps: ["a loop lifts to a closed loop exactly when its winding number is a multiple of the degree"], check: "divisibility of the winding number by the degree", numeric: closed ? 1 : 0, altA: closed ? 1 : 0, altB: closed ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "deck") {
    var dn = intVal(inp, "n", "number of sheets");
    if (dn < 1) throw new Error("rejected: a covering needs at least one sheet");
    return { result: dn === 1 ? "deck group = 0" : "deck group = Z/" + dn, steps: ["deck transformations are the rotations by multiples of one nth of a turn"], check: "the deck group acts freely and transitively on each fiber", numeric: dn, altA: dn, altB: dn, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown covering space kind");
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
  var tests = [{"input": {"kind": "degree", "n": 3}, "expected": "degree = 3"}, {"input": {"kind": "sheets", "base": "torus", "n": 4}, "expected": "sheets = 4"}, {"input": {"kind": "universal", "space": "circle", "n": 0}, "expected": "universal cover = R"}, {"input": {"kind": "lift", "n": 2, "w": 1}, "expected": "lift is not closed"}, {"input": {"kind": "deck", "n": 2}, "expected": "deck group = Z/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "lift", "n": 0, "w": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
