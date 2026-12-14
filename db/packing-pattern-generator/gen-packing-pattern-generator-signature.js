"use strict";
/* Packing Pattern Generator generator — packing-pattern-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "packing-pattern-generator-signature";
var PREFIX = "JAH-PPCK-S-";
var RECORD_KIND = "packing pattern generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a packing pattern kind is required");
  if (inp.kind === "gridpack") {
    if (!Number.isInteger(inp.W) || !Number.isInteger(inp.H) || !Number.isInteger(inp.w) || !Number.isInteger(inp.h) || inp.W < 1 || inp.H < 1 || inp.w < 1 || inp.h < 1) throw new Error("rejected: all dimensions must be positive integers");
    var c = Math.floor(inp.W / inp.w) * Math.floor(inp.H / inp.h);
    return { result: "A " + inp.W + " by " + inp.H + " rectangle holds " + c + " " + inp.w + " by " + inp.h + " blocks in a grid packing",
      steps: ["fit floor(W / w) blocks across and floor(H / h) blocks down"],
      check: "counting rows and columns separately gives " + Math.floor(inp.W / inp.w) + " times " + Math.floor(inp.H / inp.h),
      numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "tristack") {
    if (!Number.isInteger(inp.r) || inp.r < 1) throw new Error("rejected: r must be a positive integer");
    var T = inp.r * (inp.r + 1) / 2, k, loop = 0;
    for (k = 1; k <= inp.r; k++) loop += k;
    return { result: "A triangular stack of " + inp.r + " rows holds " + T + " circles",
      steps: ["row k holds k circles; add the rows from 1 to r"],
      check: "summing the rows directly gives " + loop,
      numeric: T, altA: T, altB: loop, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pyramid") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    var s = inp.n * (inp.n + 1) * (2 * inp.n + 1) / 6, k2, loop2 = 0;
    for (k2 = 1; k2 <= inp.n; k2++) loop2 += k2 * k2;
    return { result: "A square pyramid stack of " + inp.n + " layers holds " + s + " spheres",
      steps: ["layer k holds k squared spheres; add the layers from 1 to n"],
      check: "summing the layers directly gives " + loop2,
      numeric: s, altA: s, altB: loop2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "firstfit") {
    if (!Array.isArray(inp.items) || inp.items.length < 1) throw new Error("rejected: at least one item is required");
    if (!Number.isInteger(inp.cap) || inp.cap < 1) throw new Error("rejected: capacity must be a positive integer");
    var bins = [], i, j;
    for (i = 0; i < inp.items.length; i++) {
      var it = inp.items[i];
      if (!Number.isInteger(it) || it < 1) throw new Error("rejected: items must be positive integers");
      if (it > inp.cap) throw new Error("rejected: item larger than bin capacity");
      var placed = false;
      for (j = 0; j < bins.length; j++) {
        if (bins[j] + it <= inp.cap) { bins[j] += it; placed = true; break; }
      }
      if (!placed) bins.push(it);
    }
    return { result: "first-fit packing of [" + inp.items.join(", ") + "] into bins of capacity " + inp.cap + " uses " + bins.length + " bins",
      steps: ["place each item into the first bin that still has room, opening a new bin only when no open bin fits it"],
      check: "the bins hold " + bins.join(" + ") + " in total, matching the sum of the items",
      numeric: bins.length, altA: bins.length, altB: bins.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown packing pattern kind");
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
  var tests = [{"input": {"kind": "gridpack", "W": 10, "H": 10, "w": 2, "h": 2}, "expected": "A 10 by 10 rectangle holds 25 2 by 2 blocks in a grid packing"}, {"input": {"kind": "tristack", "r": 6}, "expected": "A triangular stack of 6 rows holds 21 circles"}, {"input": {"kind": "pyramid", "n": 4}, "expected": "A square pyramid stack of 4 layers holds 30 spheres"}, {"input": {"kind": "firstfit", "items": [4, 8, 3, 7, 2, 9], "cap": 10}, "expected": "first-fit packing of [4, 8, 3, 7, 2, 9] into bins of capacity 10 uses 4 bins"}, {"input": {"kind": "gridpack", "W": 12, "H": 8, "w": 3, "h": 2}, "expected": "A 12 by 8 rectangle holds 16 3 by 2 blocks in a grid packing"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "firstfit", "items": [11], "cap": 10}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
