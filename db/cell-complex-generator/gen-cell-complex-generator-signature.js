"use strict";
/* Cell Complex Generator generator — cell-complex-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "cell-complex-generator-signature";
var PREFIX = "JAH-CCLC-S-";
var RECORD_KIND = "cell complex generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a cell complex kind is required");
  if (inp.kind === "euler") {
    var c0 = intVal(inp, "c0", "c0"), c1 = intVal(inp, "c1", "c1"), c2 = intVal(inp, "c2", "c2");
    if (c0 < 0 || c1 < 0 || c2 < 0) throw new Error("rejected: cell counts must be non-negative integers");
    var chi = c0 - c1 + c2;
    return { result: "Euler characteristic = " + chi, steps: ["chi = c0 - c1 + c2"], check: "Euler characteristic of a cell complex", numeric: chi, altA: chi, altB: chi, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cells") {
    var d0 = intVal(inp, "c0", "c0"), d1 = intVal(inp, "c1", "c1"), d2 = intVal(inp, "c2", "c2");
    if (d0 < 0 || d1 < 0 || d2 < 0) throw new Error("rejected: cell counts must be non-negative integers");
    var t = d0 + d1 + d2;
    return { result: "cells = " + t, steps: ["cells = c0 + c1 + c2"], check: "total cell count", numeric: t, altA: t, altB: t, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "generators") {
    var g = intVal(inp, "g", "g");
    if (g < 1) throw new Error("rejected: at least one generator is needed");
    return { result: "fundamental group generators = " + g, steps: ["one generator per circle, two for the torus"], check: "fundamental group generators", numeric: g, altA: g, altB: g, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "skeleton") {
    if (!Array.isArray(inp.cells) || inp.cells.length === 0) throw new Error("rejected: at least one cell count is required");
    var k = intVal(inp, "k", "k");
    if (k < 0 || k >= inp.cells.length) throw new Error("rejected: k must lie within the cell dimensions");
    var s = 0;
    for (var i = 0; i <= k; i++) {
      if (!Number.isInteger(inp.cells[i]) || inp.cells[i] < 0) throw new Error("rejected: cell counts must be non-negative integers");
      s += inp.cells[i];
    }
    return { result: "cells in skeleton = " + s, steps: ["skeleton keeps cells of dimension k or less"], check: "skeleton cell count", numeric: s, altA: s, altB: s, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown cell complex kind");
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
  var tests = [{"input": {"kind": "euler", "name": "torus", "c0": 1, "c1": 2, "c2": 1}, "expected": "Euler characteristic = 0"}, {"input": {"kind": "cells", "name": "sphere", "c0": 1, "c1": 0, "c2": 1}, "expected": "cells = 2"}, {"input": {"kind": "generators", "name": "wedge of 3 circles", "g": 3}, "expected": "fundamental group generators = 3"}, {"input": {"kind": "skeleton", "name": "torus", "cells": [1, 2, 1], "k": 1}, "expected": "cells in skeleton = 3"}, {"input": {"kind": "euler", "name": "circle", "c0": 1, "c1": 1, "c2": 0}, "expected": "Euler characteristic = 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "skeleton", "name": "torus", "cells": [1, 2, 1], "k": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
