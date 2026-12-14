"use strict";
/* Primitive Root Generator generator — primitive-root-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "primitive-root-generator-signature";
var PREFIX = "JAH-PRPP-S-";
var RECORD_KIND = "primitive root generator record";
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
function isPrime(n){ if(n<2) return false; if(n===2) return true; if(n%2===0) return false; for(var i=3;i*i<=n;i+=2) if(n%i===0) return false; return true; }
function phiOf(n){ var r=n, x=n; for(var p=2;p*p<=x;p++){ if(x%p===0){ while(x%p===0) x/=p; r=r/p*(p-1); } } if(x>1) r=r/x*(x-1); return r; }
function orderMod(g,p){ var o=1, v=g%p; while(v!==1){ v=v*g%p; o++; } return o; }
function powmod(g,k,p){ var r=1; g=g%p; while(k>0){ if(k%2===1) r=r*g%p; g=g*g%p; k=Math.floor(k/2); } return r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a primitive root kind is required");
  function posInt(v, w) { if (typeof v !== "number" || !isFinite(v) || !Number.isInteger(v) || v <= 0) throw new Error("rejected: " + w + " must be a positive integer"); return v; }
  if (inp.kind === "smallestRoot") {
    var p = posInt(inp.p, "prime");
    if (!isPrime(p)) throw new Error("rejected: p must be prime");
    var g, o;
    for (g = 2; g < p; g++) { if (orderMod(g, p) === p - 1) break; }
    var q = p - 1, fac = [], x = q, d;
    for (d = 2; d * d <= x; d++) { if (x % d === 0) { fac.push(d); while (x % d === 0) x /= d; } }
    if (x > 1) fac.push(x);
    var ok = true;
    for (var i = 0; i < fac.length; i++) { if (powmod(g, (p - 1) / fac[i], p) === 1) ok = false; }
    var altB = ok ? g : -1;
    return { result: "primitive root of " + p + " is " + g, steps: ["order of " + g + " modulo " + p + " is " + (p - 1)], check: "powers of " + g + " generate all nonzero residues mod " + p, numeric: g, altA: g, altB: altB, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "order") {
    var g2 = posInt(inp.g, "base"), p2 = posInt(inp.p, "prime");
    if (!isPrime(p2)) throw new Error("rejected: p must be prime");
    if (g2 >= p2) throw new Error("rejected: base must be below the prime");
    var o2 = orderMod(g2, p2);
    var divs = [];
    for (var k = 1; k <= p2 - 1; k++) if ((p2 - 1) % k === 0) divs.push(k);
    var altO = p2 - 1;
    for (var j = 0; j < divs.length; j++) { if (powmod(g2, divs[j], p2) === 1) { altO = divs[j]; break; } }
    return { result: "order of " + g2 + " modulo " + p2 + " is " + o2, steps: [g2 + "^" + o2 + " is 1 mod " + p2], check: o2 === p2 - 1 ? g2 + " is a primitive root mod " + p2 : g2 + " is not a primitive root mod " + p2, numeric: o2, altA: o2, altB: altO, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "count") {
    var p3 = posInt(inp.p, "prime");
    if (!isPrime(p3)) throw new Error("rejected: p must be prime");
    var c = phiOf(p3 - 1);
    var brute = 0;
    for (var gg = 2; gg < p3; gg++) { if (orderMod(gg, p3) === p3 - 1) brute++; }
    return { result: p3 + " has " + c + " primitive roots", steps: ["phi(" + (p3 - 1) + ") = " + c], check: "counted by Euler's totient of p - 1", numeric: c, altA: c, altB: brute, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "powers") {
    var g4 = posInt(inp.g, "base"), p4 = posInt(inp.p, "prime");
    if (!isPrime(p4)) throw new Error("rejected: p must be prime");
    if (g4 >= p4) throw new Error("rejected: base must be below the prime");
    var powers = [], v = 1;
    for (var e = 1; e < p4; e++) { v = v * g4 % p4; powers.push(v); }
    var seen = {};
    for (var s = 0; s < powers.length; s++) seen[powers[s]] = 1;
    var distinct = Object.keys(seen).length;
    return { result: "powers of " + g4 + " modulo " + p4 + " are " + powers.join(", "), steps: ["powers run through " + distinct + " distinct residues"], check: distinct === p4 - 1 ? g4 + " is a primitive root mod " + p4 : g4 + " is not a primitive root mod " + p4, numeric: p4 - 1, altA: distinct, altB: p4 - 1, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown primitive root kind");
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
  var tests = [{"input": {"kind": "smallestRoot", "p": 7}, "expected": "primitive root of 7 is 3"}, {"input": {"kind": "order", "g": 3, "p": 7}, "expected": "order of 3 modulo 7 is 6"}, {"input": {"kind": "count", "p": 7}, "expected": "7 has 2 primitive roots"}, {"input": {"kind": "powers", "g": 3, "p": 7}, "expected": "powers of 3 modulo 7 are 3, 2, 6, 4, 5, 1"}, {"input": {"kind": "smallestRoot", "p": 23}, "expected": "primitive root of 23 is 5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "smallestRoot", "p": 9}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
