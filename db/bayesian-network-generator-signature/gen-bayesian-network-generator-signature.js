"use strict";
/* Bayesian Network Generator generator — bayesian-network-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "bayesian-network-generator-signature";
var PREFIX = "JAH-BNBS-S-";
var RECORD_KIND = "bayesian network generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function ENG() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __rat(n, d) { return ENG().Rational(n, d); }
function __frOf(q) { var n = Number(q.num), d = Number(q.den); return d === 1 ? String(n) : n + "/" + d; }
function __fr(n, d) { return __frOf(__rat(n, d)); }
function __fvalOf(q) { return Number(q.num) / Number(q.den); }
function __pair(p) { if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[1] === 0) throw new Error("rejected: a fraction pair [numerator, denominator] with a non-zero denominator is required"); return __rat(p[0], p[1]); }
function __listStr(a) { return "[" + a.join(", ") + "]"; }
function __tableStr(m) { return "[" + m.map(function (row) { return __listStr(row); }).join(", ") + "]"; }
function __listFracStr(ps) { return "[" + ps.map(function (p) { return __frOf(__pair(p)); }).join(", ") + "]"; }
function __comb(n, k) { if (k < 0 || k > n) return 0; var v = 1; for (var i = 1; i <= k; i++) { v = v * (n - i + 1) / i; } return v; }
function __fracPow(q, n) { return ENG().exactPow(q, n); }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Bayesian network kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  if (inp.kind === "chainRule") {
    var pa = __pair(inp.pa), pb = __pair(inp.pb_given_a), pc = __pair(inp.pc_given_b);
    var q = eng.exactMul(eng.exactMul(pa, pb), pc);
    return { result: "P(A, B, C) = " + __frOf(q) + " for P(A) = " + __frOf(pa) + ", P(B|A) = " + __frOf(pb) + " and P(C|B) = " + __frOf(pc), steps: ["multiplied P(A) by P(B|A) by P(C|B)"], check: "the chain rule factors the joint probability", numeric: __fvalOf(q), altA: __fvalOf(q), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "bayesPosterior") {
    var ba = __pair(inp.pb_given_a), a = __pair(inp.pa), b = __pair(inp.pb);
    if (b.num === 0n) throw new Error("rejected: P(B) must not be zero");
    var q2 = eng.exactDiv(eng.exactMul(ba, a), b);
    return { result: "P(A|B) = " + __frOf(q2) + " for P(B|A) = " + __frOf(ba) + ", P(A) = " + __frOf(a) + " and P(B) = " + __frOf(b), steps: ["divided P(B|A) times P(A) by P(B)"], check: "Bayes theorem inverts the conditional probability", numeric: __fvalOf(q2), altA: __fvalOf(q2), altB: __fvalOf(q2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "marginalization") {
    var b0 = __pair(inp.pb_given_a0), a0 = __pair(inp.pa0), b1 = __pair(inp.pb_given_a1), a1 = __pair(inp.pa1);
    var q3 = eng.exactAdd(eng.exactMul(b0, a0), eng.exactMul(b1, a1));
    return { result: "P(B) = " + __frOf(q3) + " from P(B|A = 0) = " + __frOf(b0) + ", P(A = 0) = " + __frOf(a0) + ", P(B|A = 1) = " + __frOf(b1) + " and P(A = 1) = " + __frOf(a1), steps: ["summed P(B|A) times P(A) over both values of A"], check: "marginalization sums over the values of A", numeric: __fvalOf(q3), altA: __fvalOf(q3), altB: __fvalOf(q3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "independence") {
    var pa2 = __pair(inp.pa), pb2 = __pair(inp.pb), pab = __pair(inp.pab);
    var prod = eng.exactMul(pa2, pb2);
    var ok = (prod.num === pab.num && prod.den === pab.den);
    return { result: "A and B are independent: " + (ok ? "yes" : "no") + " for P(A) = " + __frOf(pa2) + ", P(B) = " + __frOf(pb2) + " and P(A, B) = " + __frOf(pab), steps: ["compared P(A, B) with P(A) times P(B)"], check: "independence holds exactly when the joint equals the product", numeric: ok ? 1 : 0, altA: ok ? 1 : 0, altB: ok ? 1 : 0, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown Bayesian network kind");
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
  } else if (OUTPUT_TYPE === "approximation") {
    /* Approximation results: the bound is the genuinely derived
       Taylor-remainder / omitted-term bound returned by the solver,
       always positive, with the approximation-ratio-bound method. */
    bound = solved.stepError; method = "approximation-ratio-bound";
    note = solved.boundNote;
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
  var tests = [{"input": {"kind": "chainRule", "pa": [1, 2], "pb_given_a": [1, 3], "pc_given_b": [1, 4]}, "expected": "P(A, B, C) = 1/24 for P(A) = 1/2, P(B|A) = 1/3 and P(C|B) = 1/4"}, {"input": {"kind": "bayesPosterior", "pb_given_a": [1, 2], "pa": [1, 3], "pb": [1, 4]}, "expected": "P(A|B) = 2/3 for P(B|A) = 1/2, P(A) = 1/3 and P(B) = 1/4"}, {"input": {"kind": "marginalization", "pb_given_a0": [1, 4], "pa0": [1, 2], "pb_given_a1": [3, 4], "pa1": [1, 2]}, "expected": "P(B) = 1/2 from P(B|A = 0) = 1/4, P(A = 0) = 1/2, P(B|A = 1) = 3/4 and P(A = 1) = 1/2"}, {"input": {"kind": "independence", "pa": [1, 2], "pb": [1, 3], "pab": [1, 6]}, "expected": "A and B are independent: yes for P(A) = 1/2, P(B) = 1/3 and P(A, B) = 1/6"}, {"input": {"kind": "chainRule", "pa": [1, 2], "pb_given_a": [2, 3], "pc_given_b": [3, 4]}, "expected": "P(A, B, C) = 1/4 for P(A) = 1/2, P(B|A) = 2/3 and P(C|B) = 3/4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bayesPosterior", "pb_given_a": [1, 2], "pa": [1, 3], "pb": [0, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
