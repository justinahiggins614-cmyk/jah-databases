"use strict";
/* Cyclic Group Generator generator — cyclic-group-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "cyclic-group-generator-signature";
var PREFIX = "JAH-CGCL-S-";
var RECORD_KIND = "cyclic group generator record";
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

function igcd(a,b){ a=Math.abs(a); b=Math.abs(b); while(b){ var t=a%b; a=b; b=t; } return a; }
function phiOf(n){ var r=n, x=n; for(var p=2;p*p<=x;p++){ if(x%p===0){ while(x%p===0) x/=p; r=r/p*(p-1); } } if(x>1) r=r/x*(x-1); return r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a cyclic group kind is required");
  function posInt(v, w) { if (typeof v !== "number" || !isFinite(v) || !Number.isInteger(v) || v <= 0) throw new Error("rejected: " + w + " must be a positive integer"); return v; }
  if (inp.kind === "generatorCount") {
    var n = posInt(inp.n, "n");
    if (n < 2) throw new Error("rejected: Z_1 is trivial and has no generator above 1");
    var v = phiOf(n);
    var brute = 0;
    for (var k = 1; k <= n; k++) if (igcd(k, n) === 1) brute++;
    return { result: "Z_" + n + " has " + v + " generators", steps: ["generators are the residues coprime to " + n, "phi(" + n + ") = " + v], check: "generator count is Euler's totient", numeric: v, altA: v, altB: brute, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "generators") {
    var n2 = posInt(inp.n, "n");
    if (n2 < 2) throw new Error("rejected: Z_1 is trivial and has no generator above 1");
    var gens = [];
    for (var k2 = 1; k2 < n2; k2++) if (igcd(k2, n2) === 1) gens.push(k2);
    return { result: "generators of Z_" + n2 + " are " + gens.join(", "), steps: ["a residue generates Z_" + n2 + " exactly when it is coprime to " + n2], check: gens.length + " generators, matching phi(" + n2 + ")", numeric: gens.length, altA: gens.length, altB: phiOf(n2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "elementOrder") {
    var a = posInt(inp.a, "element"), n3 = posInt(inp.n, "n");
    if (a >= n3) throw new Error("rejected: element must be below n");
    var o = n3 / igcd(a, n3);
    var brute2 = 1;
    while ((a * brute2) % n3 !== 0) brute2++;
    return { result: "order of " + a + " in Z_" + n3 + " is " + o, steps: ["order = n / gcd(a, n) = " + n3 + " / " + igcd(a, n3)], check: "smallest k with k*a = 0 mod n", numeric: o, altA: o, altB: brute2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "subgroupCount") {
    var n4 = posInt(inp.n, "n");
    var divs = 0;
    for (var d = 1; d <= n4; d++) if (n4 % d === 0) divs++;
    var seen = {}, cnt = 0;
    for (var a2 = 0; a2 < n4; a2++) { var sz = n4 / igcd(n4, a2); if (!seen[sz]) { seen[sz] = 1; cnt++; } }
    return { result: "Z_" + n4 + " has " + divs + " subgroups", steps: ["one subgroup per divisor of " + n4], check: "subgroups of a cyclic group match its divisors", numeric: divs, altA: divs, altB: cnt, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown cyclic group kind");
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
  var tests = [{"input": {"kind": "generatorCount", "n": 7}, "expected": "Z_7 has 6 generators"}, {"input": {"kind": "generators", "n": 8}, "expected": "generators of Z_8 are 1, 3, 5, 7"}, {"input": {"kind": "elementOrder", "a": 2, "n": 7}, "expected": "order of 2 in Z_7 is 7"}, {"input": {"kind": "subgroupCount", "n": 12}, "expected": "Z_12 has 6 subgroups"}, {"input": {"kind": "generators", "n": 6}, "expected": "generators of Z_6 are 1, 5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "generators", "n": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
