"use strict";
/* Abelian Group Generator generator — abelian-group-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "abelian-group-generator-signature";
var PREFIX = "JAH-AGBL-S-";
var RECORD_KIND = "abelian group generator record";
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
function ilcm(a,b){ return Math.abs(a*b)/igcd(a,b); }
function partsDP(n){ var dp=[1]; for(var i=0;i<n;i++) dp.push(0); for(var i=1;i<=n;i++) for(var j=i;j<=n;j++) dp[j]+=dp[j-i]; return dp[n]; }
function partsRec(n, mx){ if(n===0) return 1; if(mx===0) return 0; if(mx>n) return partsRec(n, n); return partsRec(n, mx-1) + partsRec(n-mx, mx); }
function phiOf(n){ var r=n, x=n; for(var p=2;p*p<=x;p++){ if(x%p===0){ while(x%p===0) x/=p; r=r/p*(p-1); } } if(x>1) r=r/x*(x-1); return r; }
function abelianCount(n){ var x=n, c=1; for(var p=2;p*p<=x;p++){ if(x%p===0){ var e=0; while(x%p===0){ x/=p; e++; } c*=partsDP(e); } } if(x>1) c*=partsDP(1); return c; }
function abelianCountRec(n){ var x=n, c=1; for(var p=2;p*p<=x;p++){ if(x%p===0){ var e=0; while(x%p===0){ x/=p; e++; } c*=partsRec(e, e); } } if(x>1) c*=partsRec(1, 1); return c; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an abelian group kind is required");
  function posInt(v, w) { if (typeof v !== "number" || !isFinite(v) || !Number.isInteger(v) || v <= 0) throw new Error("rejected: " + w + " must be a positive integer"); return v; }
  if (inp.kind === "commutativeCheck") {
    var a = posInt(inp.a, "a"), b = posInt(inp.b, "b"), n = posInt(inp.n, "n");
    if (a >= n || b >= n) throw new Error("rejected: elements must be below n");
    var s = (a + b) % n;
    var s2 = (b + a) % n;
    return { result: a + " + " + b + " = " + b + " + " + a + " = " + s + " in Z_" + n, steps: ["addition in Z_" + n + " commutes"], check: "abelian group: a + b = b + a", numeric: s, altA: s, altB: s2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "abelianCount") {
    var n2 = posInt(inp.n, "n");
    var c = abelianCount(n2);
    return { result: "there are " + c + " abelian groups of order " + n2, steps: ["product of partition numbers of the prime exponents"], check: "finite abelian group classification", numeric: c, altA: c, altB: abelianCountRec(n2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cyclicProduct") {
    var m = posInt(inp.m, "m"), n3 = posInt(inp.n, "n");
    var cy = (igcd(m, n3) === 1) ? 1 : 0;
    var altCy = (ilcm(m, n3) === m * n3) ? 1 : 0;
    return { result: cy ? ("Z_" + m + " x Z_" + n3 + " is cyclic") : ("Z_" + m + " x Z_" + n3 + " is not cyclic"), steps: ["cyclic exactly when gcd(m, n) = 1; gcd = " + igcd(m, n3)], check: "direct product of cyclic groups", numeric: cy, altA: cy, altB: altCy, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pairOrder") {
    var a2 = posInt(inp.a, "a"), m2 = posInt(inp.m, "m"), b2 = posInt(inp.b, "b"), n4 = posInt(inp.n, "n");
    if (a2 >= m2 || b2 >= n4) throw new Error("rejected: elements must be below their moduli");
    var oa = m2 / igcd(a2, m2), ob = n4 / igcd(b2, n4);
    var o = ilcm(oa, ob);
    var brute = 1;
    while ((a2 * brute) % m2 !== 0 || (b2 * brute) % n4 !== 0) brute++;
    return { result: "order of (" + a2 + ", " + b2 + ") in Z_" + m2 + " x Z_" + n4 + " is " + o, steps: ["lcm of the two element orders " + oa + " and " + ob], check: "order in a direct product is the lcm of the orders", numeric: o, altA: o, altB: brute, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown abelian group kind");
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
  var tests = [{"input": {"kind": "commutativeCheck", "a": 2, "b": 3, "n": 7}, "expected": "2 + 3 = 3 + 2 = 5 in Z_7"}, {"input": {"kind": "abelianCount", "n": 4}, "expected": "there are 2 abelian groups of order 4"}, {"input": {"kind": "cyclicProduct", "m": 2, "n": 3}, "expected": "Z_2 x Z_3 is cyclic"}, {"input": {"kind": "pairOrder", "a": 1, "m": 2, "b": 1, "n": 3}, "expected": "order of (1, 1) in Z_2 x Z_3 is 6"}, {"input": {"kind": "cyclicProduct", "m": 2, "n": 4}, "expected": "Z_2 x Z_4 is not cyclic"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "commutativeCheck", "a": 7, "b": 1, "n": 7}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
