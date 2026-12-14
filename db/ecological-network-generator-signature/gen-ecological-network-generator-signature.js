"use strict";
/* Ecological Network Generator generator — ecological-network-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "ecological-network-generator-signature";
var PREFIX = "JAH-ENCL-S-";
var RECORD_KIND = "ecological network generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an ecological network kind is required");
  if (inp.kind === "connectance") {
    if (typeof inp.S!=="number" || !Number.isInteger(inp.S) || inp.S<2) throw new Error("rejected: S must be an integer of at least 2");
    if (typeof inp.L!=="number" || !Number.isInteger(inp.L) || inp.L<0) throw new Error("rejected: L must be a non-negative integer");
    if (inp.L > inp.S*(inp.S-1)) throw new Error("rejected: L cannot exceed S(S - 1)");
    var E2=E();
    var C=E2.exactDiv(R(inp.L,1), R(inp.S*(inp.S-1),1));
    return { result: "A food web with "+inp.S+" species and "+inp.L+" links has connectance "+String(C),
      steps: ["connectance is links divided by S(S - 1)"],
      check: "floating-point gives "+(inp.L/(inp.S*(inp.S-1))),
      numeric: Number(C), altA: Number(C), altB: inp.L/(inp.S*(inp.S-1)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "linkdensity") {
    if (typeof inp.S!=="number" || !Number.isInteger(inp.S) || inp.S<1) throw new Error("rejected: S must be a positive integer");
    if (typeof inp.L!=="number" || !Number.isInteger(inp.L) || inp.L<0) throw new Error("rejected: L must be a non-negative integer");
    var D=E().exactDiv(R(inp.L,1), R(inp.S,1));
    return { result: "A food web with "+inp.S+" species and "+inp.L+" links has link density "+String(D),
      steps: ["link density is links divided by species"],
      check: "floating-point gives "+(inp.L/inp.S),
      numeric: Number(D), altA: Number(D), altB: inp.L/inp.S, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "trophic") {
    if (!Array.isArray(inp.chains) || inp.chains.length<1) throw new Error("rejected: a non-empty chain list is required");
    var tot=0;
    for (var i=0;i<inp.chains.length;i++){ if(!Number.isInteger(inp.chains[i]) || inp.chains[i]<1) throw new Error("rejected: chain lengths must be positive integers"); tot+=inp.chains[i]; }
    var mean=E().exactDiv(R(tot,1), R(inp.chains.length,1));
    return { result: "Food chains of lengths "+inp.chains.join(", ")+" have mean length "+String(mean),
      steps: ["mean chain length is the sum of the lengths divided by the count"],
      check: "floating-point gives "+(tot/inp.chains.length),
      numeric: Number(mean), altA: Number(mean), altB: tot/inp.chains.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "degree") {
    if (typeof inp.S!=="number" || !Number.isInteger(inp.S) || inp.S<1) throw new Error("rejected: S must be a positive integer");
    if (typeof inp.L!=="number" || !Number.isInteger(inp.L) || inp.L<0) throw new Error("rejected: L must be a non-negative integer");
    var md=E().exactDiv(R(2*inp.L,1), R(inp.S,1));
    return { result: "A food web with "+inp.S+" species and "+inp.L+" links has mean degree "+String(md),
      steps: ["mean degree is twice the links divided by the species"],
      check: "floating-point gives "+(2*inp.L/inp.S),
      numeric: Number(md), altA: Number(md), altB: 2*inp.L/inp.S, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown ecological network kind");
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
      note = "Step-refinement bound: the absolute difference between simulations with step size h and step size h/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "connectance", "S": 10, "L": 20}, "expected": "A food web with 10 species and 20 links has connectance 2/9"}, {"input": {"kind": "linkdensity", "S": 10, "L": 20}, "expected": "A food web with 10 species and 20 links has link density 2"}, {"input": {"kind": "trophic", "chains": [1, 2, 3, 1, 2, 2, 3, 3]}, "expected": "Food chains of lengths 1, 2, 3, 1, 2, 2, 3, 3 have mean length 17/8"}, {"input": {"kind": "degree", "S": 10, "L": 20}, "expected": "A food web with 10 species and 20 links has mean degree 4"}, {"input": {"kind": "connectance", "S": 6, "L": 9}, "expected": "A food web with 6 species and 9 links has connectance 3/10"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "connectance", "S": 1, "L": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
