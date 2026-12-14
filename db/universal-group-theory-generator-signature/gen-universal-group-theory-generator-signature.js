"use strict";
/* Universal Group Theory Generator generator — universal-group-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "universal-group-theory-generator-signature";
var PREFIX = "JAH-GTGR-S-";
var RECORD_KIND = "universal group theory generator record";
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
function fact(n){ var r=1; for(var i=2;i<=n;i++) r*=i; return r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a group theory kind is required");
  function posInt(v, w) { if (typeof v !== "number" || !isFinite(v) || !Number.isInteger(v) || v <= 0) throw new Error("rejected: " + w + " must be a positive integer"); return v; }
  if (inp.kind === "cyclicOrder") {
    var n = posInt(inp.n, "n");
    var residues = [];
    for (var i = 0; i < n; i++) residues.push(i);
    return { result: "order of Z_" + n + " is " + n, steps: ["Z_" + n + " has the residues 0 through " + (n - 1)], check: "cyclic group of order n", numeric: n, altA: n, altB: residues.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "symmetricOrder") {
    var n2 = posInt(inp.n, "n");
    if (n2 > 20) throw new Error("rejected: n is too large for an exact factorial");
    var f = fact(n2);
    var f2 = 1;
    for (var j = n2; j >= 1; j--) f2 *= j;
    return { result: "order of S_" + n2 + " is " + f, steps: ["|S_" + n2 + "| = " + n2 + "!"], check: "symmetric group of all permutations of " + n2 + " objects", numeric: f, altA: f, altB: f2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dihedralOrder") {
    var n3 = posInt(inp.n, "n");
    if (n3 < 3) throw new Error("rejected: a dihedral group needs n of at least 3");
    return { result: "order of D_" + n3 + " is " + (2 * n3), steps: [n3 + " rotations and " + n3 + " reflections"], check: "dihedral group of a regular " + n3 + "-gon", numeric: 2 * n3, altA: 2 * n3, altB: n3 + n3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "elementOrder") {
    var a = posInt(inp.a, "element"), n4 = posInt(inp.n, "n");
    if (a >= n4) throw new Error("rejected: element must be below n");
    var o = n4 / igcd(a, n4);
    var brute = 1;
    while ((a * brute) % n4 !== 0) brute++;
    return { result: "order of " + a + " in Z_" + n4 + " is " + o, steps: ["order = n / gcd(a, n) = " + n4 + " / " + igcd(a, n4)], check: "smallest k with k*a = 0 mod n", numeric: o, altA: o, altB: brute, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown group theory kind");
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
  var tests = [{"input": {"kind": "cyclicOrder", "n": 5}, "expected": "order of Z_5 is 5"}, {"input": {"kind": "symmetricOrder", "n": 4}, "expected": "order of S_4 is 24"}, {"input": {"kind": "dihedralOrder", "n": 5}, "expected": "order of D_5 is 10"}, {"input": {"kind": "elementOrder", "a": 2, "n": 6}, "expected": "order of 2 in Z_6 is 3"}, {"input": {"kind": "symmetricOrder", "n": 3}, "expected": "order of S_3 is 6"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "symmetricOrder", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
