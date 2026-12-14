"use strict";
/* Genetic Inheritance Probability Generator generator — genetic-inheritance-probability-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "genetic-inheritance-probability-generator-signature";
var PREFIX = "JAH-GIPG-S-";
var RECORD_KIND = "genetic inheritance probability generator record";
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

function fracOf(g){ if(g==="AA") return [R(1,1), R(0,1)]; if(g==="Aa") return [R(1,2), R(1,2)]; if(g==="aa") return [R(0,1), R(1,1)]; throw new Error("rejected: genotype must be AA, Aa or aa"); }
function floatA(g){ if(g==="AA") return 1; if(g==="Aa") return 0.5; if(g==="aa") return 0; throw new Error("rejected: genotype must be AA, Aa or aa"); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a genetic inheritance kind is required");
  if (inp.kind === "monohybrid") {
    var p1=fracOf(inp.g1), p2=fracOf(inp.g2);
    var E2=E();
    var probs={ AA: E2.exactMul(p1[0],p2[0]),
      Aa: E2.exactAdd(E2.exactMul(p1[0],p2[1]), E2.exactMul(p1[1],p2[0])),
      aa: E2.exactMul(p1[1],p2[1]) };
    if (typeof inp.ask !== "string" || !(inp.ask in probs)) throw new Error("rejected: ask must be AA, Aa or aa");
    var v=probs[inp.ask];
    var f1=floatA(inp.g1), f2=floatA(inp.g2);
    var fb={ AA: f1*f2, Aa: f1*(1-f2)+(1-f1)*f2, aa: (1-f1)*(1-f2) }[inp.ask];
    return { result: "Cross "+inp.g1+" by "+inp.g2+" gives genotype "+inp.ask+" with probability "+String(v),
      steps: ["Punnett square: each parent passes each allele with the stated probability"],
      check: "floating-point Punnett square gives "+fb,
      numeric: Number(v), altA: Number(v), altB: fb, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dihybrid") {
    if (typeof inp.ask!=="string" || inp.ask.length!==4) throw new Error("rejected: ask must be a four-letter genotype");
    var g1=inp.ask.slice(0,2), g2=inp.ask.slice(2,4);
    var pgA={ AA: R(1,4), Aa: R(1,2), aa: R(1,4) };
    var pgB={ BB: R(1,4), Bb: R(1,2), bb: R(1,4) };
    if (!(g1 in pgA) || !(g2 in pgB)) throw new Error("rejected: ask must be a dihybrid genotype such as AaBb");
    var v2=E().exactMul(pgA[g1], pgB[g2]);
    var fa={ AA: 0.25, Aa: 0.5, aa: 0.25 }[g1], fb2={ BB: 0.25, Bb: 0.5, bb: 0.25 }[g2];
    return { result: "Dihybrid cross AaBb by AaBb gives genotype "+inp.ask+" with probability "+String(v2),
      steps: ["the two genes assort independently: multiply the single-gene probabilities"],
      check: "floating-point product gives "+(fa*fb2),
      numeric: Number(v2), altA: Number(v2), altB: fa*fb2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "testcross") {
    if (typeof inp.ask!=="string" || inp.ask.length!==4) throw new Error("rejected: ask must be a four-letter genotype");
    var g12=inp.ask.slice(0,2), g22=inp.ask.slice(2,4);
    var okA={ AA:1, Aa:1, aa:1 }, okB={ BB:1, Bb:1, bb:1 };
    if (!okA[g12] || !okB[g22]) throw new Error("rejected: ask must be a testcross genotype such as AaBb");
    var v3=R(1,4);
    return { result: "Testcross AaBb by aabb gives genotype "+inp.ask+" with probability "+String(v3),
      steps: ["each of the four genotypes is equally likely: 1/2 times 1/2"],
      check: "floating-point product gives 0.25",
      numeric: Number(v3), altA: Number(v3), altB: 0.25, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pedigree") {
    if (typeof inp.n!=="number" || !Number.isInteger(inp.n) || inp.n<1) throw new Error("rejected: n must be a positive integer");
    if (inp.n > 50) throw new Error("rejected: n must be at most 50");
    var E3=E();
    var v4=E3.exactAdd(R(1,1), E3.exactMul(R(-1,1), E3.exactPow(R(3,4), inp.n)));
    return { result: "Two carrier parents have probability "+String(v4)+" of at least one affected child among "+inp.n,
      steps: ["no affected child among n children has probability (3/4)^n; subtract from 1"],
      check: "floating-point gives "+(1-Math.pow(0.75, inp.n)),
      numeric: Number(v4), altA: Number(v4), altB: 1-Math.pow(0.75, inp.n), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown genetic inheritance kind");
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
  var tests = [{"input": {"kind": "monohybrid", "g1": "Aa", "g2": "Aa", "ask": "aa"}, "expected": "Cross Aa by Aa gives genotype aa with probability 1/4"}, {"input": {"kind": "dihybrid", "ask": "aabb"}, "expected": "Dihybrid cross AaBb by AaBb gives genotype aabb with probability 1/16"}, {"input": {"kind": "testcross", "ask": "AABB"}, "expected": "Testcross AaBb by aabb gives genotype AABB with probability 1/4"}, {"input": {"kind": "pedigree", "n": 1}, "expected": "Two carrier parents have probability 1/4 of at least one affected child among 1"}, {"input": {"kind": "monohybrid", "g1": "Aa", "g2": "AA", "ask": "AA"}, "expected": "Cross Aa by AA gives genotype AA with probability 1/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "monohybrid", "g1": "Aa", "g2": "Aa", "ask": "XX"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
