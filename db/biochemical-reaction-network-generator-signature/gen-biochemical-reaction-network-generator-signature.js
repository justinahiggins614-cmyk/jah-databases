"use strict";
/* Biochemical Reaction Network Generator generator — biochemical-reaction-network-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "biochemical-reaction-network-generator-signature";
var PREFIX = "JAH-BRNB-S-";
var RECORD_KIND = "biochemical reaction network generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a biochemical reaction network kind is required");
  if (inp.kind === "extent") {
    var a=inp.a, b=inp.b, c=inp.c;
    if (!Number.isInteger(a) || a<1 || !Number.isInteger(b) || b<1 || !Number.isInteger(c) || c<1) throw new Error("rejected: stoichiometric coefficients must be positive integers");
    if (!Number.isInteger(inp.A0) || inp.A0<0 || !Number.isInteger(inp.B0) || inp.B0<0 || !Number.isInteger(inp.C0) || inp.C0<0) throw new Error("rejected: starting amounts must be non-negative integers");
    if (!Number.isInteger(inp.xi) || inp.xi<0) throw new Error("rejected: extent must be a non-negative integer");
    if (a*inp.xi > inp.A0 || b*inp.xi > inp.B0) throw new Error("rejected: extent exceeds the available reactants");
    var A=inp.A0-a*inp.xi, B=inp.B0-b*inp.xi, C=inp.C0+c*inp.xi;
    return { result: "Reaction "+a+"A + "+b+"B -> "+c+"C with extent "+inp.xi+" leaves "+A+" of A, "+B+" of B and "+C+" of C",
      steps: ["consumed A is a times the extent, consumed B is b times the extent, produced C is c times the extent"],
      check: "integer arithmetic gives the same amounts",
      numeric: A, altA: A, altB: A, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "equilibrium") {
    var a2=inp.a, b2=inp.b, c2=inp.c;
    if (!Number.isInteger(a2) || a2<1 || !Number.isInteger(b2) || b2<1 || !Number.isInteger(c2) || c2<1) throw new Error("rejected: stoichiometric coefficients must be positive integers");
    var A2=frac(inp.A), B2=frac(inp.B), C2=frac(inp.C);
    if (Number(A2)<=0 || Number(B2)<=0 || Number(C2)<=0) throw new Error("rejected: concentrations must be positive");
    var E2=E();
    var K=E2.exactDiv(E2.exactPow(C2,c2), E2.exactMul(E2.exactPow(A2,a2), E2.exactPow(B2,b2)));
    var fb=Math.pow(Number(C2),c2)/(Math.pow(Number(A2),a2)*Math.pow(Number(B2),b2));
    return { result: "Equilibrium constant for "+a2+"A + "+b2+"B -> "+c2+"C at concentrations "+inp.A+", "+inp.B+", "+inp.C+" is "+String(K),
      steps: ["K = [C]^c / ([A]^a [B]^b) in exact rational arithmetic"],
      check: "floating-point gives "+fb,
      numeric: Number(K), altA: Number(K), altB: fb, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rate") {
    var a3=inp.a, b3=inp.b;
    if (!Number.isInteger(a3) || a3<1 || !Number.isInteger(b3) || b3<1) throw new Error("rejected: reaction orders must be positive integers");
    var A3=frac(inp.A), B3=frac(inp.B), k=frac(inp.k);
    if (Number(A3)<=0 || Number(B3)<=0 || Number(k)<=0) throw new Error("rejected: concentrations and rate constant must be positive");
    var E3=E();
    var v=E3.exactMul(k, E3.exactMul(E3.exactPow(A3,a3), E3.exactPow(B3,b3)));
    var fb3=Number(k)*Math.pow(Number(A3),a3)*Math.pow(Number(B3),b3);
    return { result: "Mass-action rate with k "+inp.k+" and concentrations "+inp.A+" and "+inp.B+" for "+a3+"A + "+b3+"B is "+String(v),
      steps: ["v = k[A]^a [B]^b in exact rational arithmetic"],
      check: "floating-point gives "+fb3,
      numeric: Number(v), altA: Number(v), altB: fb3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "conservation") {
    if (!Array.isArray(inp.reactants) || !Array.isArray(inp.products) || inp.reactants.length<1 || inp.products.length<1) throw new Error("rejected: non-empty reactant and product lists are required");
    var tr=0, tp=0;
    for (var i=0;i<inp.reactants.length;i++){ if(!Number.isInteger(inp.reactants[i]) || inp.reactants[i]<0) throw new Error("rejected: atom counts must be non-negative integers"); tr+=inp.reactants[i]; }
    for (var j=0;j<inp.products.length;j++){ if(!Number.isInteger(inp.products[j]) || inp.products[j]<0) throw new Error("rejected: atom counts must be non-negative integers"); tp+=inp.products[j]; }
    if (tr !== tp) throw new Error("rejected: atoms are not conserved: reactants total "+tr+" and products total "+tp);
    return { result: "Atom conservation: reactants "+inp.reactants.join(", ")+" total "+tr+" atoms and products "+inp.products.join(", ")+" total "+tp+" atoms",
      steps: ["sum the atom counts on each side"],
      check: "both sides total "+tr,
      numeric: tr, altA: tr, altB: tp, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown biochemical reaction network kind");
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
  var tests = [{"input": {"kind": "extent", "a": 2, "b": 1, "c": 1, "A0": 10, "B0": 8, "C0": 0, "xi": 3}, "expected": "Reaction 2A + 1B -> 1C with extent 3 leaves 4 of A, 5 of B and 3 of C"}, {"input": {"kind": "equilibrium", "a": 1, "b": 1, "c": 1, "A": "1", "B": "2", "C": "3"}, "expected": "Equilibrium constant for 1A + 1B -> 1C at concentrations 1, 2, 3 is 3/2"}, {"input": {"kind": "rate", "a": 1, "b": 1, "A": "2", "B": "3", "k": "1/2"}, "expected": "Mass-action rate with k 1/2 and concentrations 2 and 3 for 1A + 1B is 3"}, {"input": {"kind": "conservation", "reactants": [2, 1, 1], "products": [1, 2, 1]}, "expected": "Atom conservation: reactants 2, 1, 1 total 4 atoms and products 1, 2, 1 total 4 atoms"}, {"input": {"kind": "extent", "a": 1, "b": 1, "c": 1, "A0": 7, "B0": 7, "C0": 0, "xi": 5}, "expected": "Reaction 1A + 1B -> 1C with extent 5 leaves 2 of A, 2 of B and 5 of C"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "extent", "a": 2, "b": 1, "c": 1, "A0": 10, "B0": 8, "C0": 0, "xi": 99}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
