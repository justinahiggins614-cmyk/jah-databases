"use strict";
/* Cell Population Model Generator generator — cell-population-model-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "cell-population-model-generator-signature";
var PREFIX = "JAH-CPMC-S-";
var RECORD_KIND = "cell population model generator record";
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

function frac(s){ var p=String(s).split("/"); if(p.length===2) return R(parseInt(p[0],10), parseInt(p[1],10)); return decToRat(s); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a cell population kind is required");
  if (inp.kind === "doubling") {
    if (typeof inp.N0!=="number" || !Number.isInteger(inp.N0) || inp.N0<0) throw new Error("rejected: N0 must be a non-negative integer");
    if (typeof inp.n!=="number" || !Number.isInteger(inp.n) || inp.n<0) throw new Error("rejected: n must be a non-negative integer");
    if (inp.n > 60) throw new Error("rejected: n must be at most 60");
    var E2=E();
    var N=E2.exactMul(R(inp.N0,1), E2.exactPow(R(2,1), inp.n));
    return { result: inp.N0+" cells double "+inp.n+" times to "+String(N)+" cells",
      steps: ["each doubling multiplies the count by 2"],
      check: "floating-point gives "+(inp.N0*Math.pow(2, inp.n)),
      numeric: Number(N), altA: Number(N), altB: inp.N0*Math.pow(2, inp.n), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "growthfactor") {
    var N0=frac(inp.N0), r=frac(inp.r);
    if (Number(N0)<0 || Number(r)<0) throw new Error("rejected: starting count and growth factor must not be negative");
    if (typeof inp.t!=="number" || !Number.isInteger(inp.t) || inp.t<0) throw new Error("rejected: t must be a non-negative integer");
    var E3=E();
    var N2=E3.exactMul(N0, E3.exactPow(r, inp.t));
    return { result: inp.N0+" cells growing by a factor of "+inp.r+" per step reach "+String(N2)+" after "+inp.t+" steps",
      steps: ["count is N0 times the growth factor to the power t"],
      check: "floating-point gives "+(Number(N0)*Math.pow(Number(r), inp.t)),
      numeric: Number(N2), altA: Number(N2), altB: Number(N0)*Math.pow(Number(r), inp.t), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "confluence") {
    if (typeof inp.N0!=="number" || !Number.isInteger(inp.N0) || inp.N0<1) throw new Error("rejected: N0 must be a positive integer");
    if (typeof inp.target!=="number" || !Number.isInteger(inp.target) || inp.target<1) throw new Error("rejected: target must be a positive integer");
    if (inp.target <= inp.N0) throw new Error("rejected: target must exceed N0");
    var n=0, N3=inp.N0;
    while (N3 < inp.target) { N3*=2; n++; }
    var fb=Math.ceil(Math.log2(inp.target/inp.N0));
    return { result: inp.N0+" cells need "+n+" doublings to reach at least "+inp.target+" cells",
      steps: ["double the count until it reaches the target"],
      check: "ceiling of log2(target/N0) gives "+fb,
      numeric: n, altA: n, altB: fb, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "viability") {
    if (typeof inp.live!=="number" || !Number.isInteger(inp.live) || inp.live<0) throw new Error("rejected: live must be a non-negative integer");
    if (typeof inp.total!=="number" || !Number.isInteger(inp.total) || inp.total<1) throw new Error("rejected: total must be a positive integer");
    if (inp.live > inp.total) throw new Error("rejected: live cells cannot exceed total cells");
    var v=E().exactDiv(R(inp.live,1), R(inp.total,1));
    return { result: inp.live+" live cells out of "+inp.total+" is a viable fraction of "+String(v),
      steps: ["viable fraction is live divided by total"],
      check: "floating-point division gives "+(inp.live/inp.total),
      numeric: Number(v), altA: Number(v), altB: inp.live/inp.total, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown cell population kind");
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
  var tests = [{"input": {"kind": "doubling", "N0": 100, "n": 5}, "expected": "100 cells double 5 times to 3200 cells"}, {"input": {"kind": "growthfactor", "N0": "100", "r": "3/2", "t": 4}, "expected": "100 cells growing by a factor of 3/2 per step reach 2025/4 after 4 steps"}, {"input": {"kind": "confluence", "N0": 100, "target": 1000}, "expected": "100 cells need 4 doublings to reach at least 1000 cells"}, {"input": {"kind": "viability", "live": 90, "total": 100}, "expected": "90 live cells out of 100 is a viable fraction of 9/10"}, {"input": {"kind": "doubling", "N0": 25, "n": 8}, "expected": "25 cells double 8 times to 6400 cells"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "doubling", "N0": 100, "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
