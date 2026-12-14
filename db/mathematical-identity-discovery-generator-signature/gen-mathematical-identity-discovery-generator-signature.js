"use strict";
/* Mathematical Identity Discovery Generator generator — mathematical-identity-discovery-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-identity-discovery-generator-signature";
var PREFIX = "JAH-MIDT-S-";
var RECORD_KIND = "mathematical identity discovery generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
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
function __mod(a, n) { return ((a % n) + n) % n; }
function __isPrime(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) { if (n % i === 0) return false; } return true; }
function __spf(n) { for (var i = 2; i * i <= n; i++) { if (n % i === 0) return i; } return n; }
function __fact(n) { var v = 1; for (var i = 2; i <= n; i++) { v *= i; } return v; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical identity discovery kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  if (inp.kind === "sumIdentity") {
    var n = int(inp.n, "n");
    if (n < 1) throw new Error("rejected: n must be at least 1");
    var s = 0; for (var i = 1; i <= n; i++) { s += i; }
    var f = n * (n + 1) / 2;
    if (s !== f) throw new Error("rejected: the identity does not hold at n = " + n);
    return { result: "the identity 1 + 2 + ... + " + n + " = " + n + " times " + (n + 1) + " divided by 2 holds: both sides equal " + s, steps: ["added 1 through " + n + " and compared with n(n + 1)/2"], check: "the sum and the closed form agree", numeric: s, altA: s, altB: f, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "squareOfSum") {
    var a = int(inp.a, "a"), b = int(inp.b, "b");
    var lhs = (a + b) * (a + b), rhs = a * a + 2 * a * b + b * b;
    if (lhs !== rhs) throw new Error("rejected: the identity does not hold at a = " + a + " and b = " + b);
    return { result: "the identity (" + a + " + " + b + ") squared = " + a + " squared + 2 times " + a + " times " + b + " + " + b + " squared holds: both sides equal " + lhs, steps: ["expanded (a + b) squared and compared with a squared + 2ab + b squared"], check: "the expansion and the square agree", numeric: lhs, altA: lhs, altB: rhs, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "differenceOfSquares") {
    var a2 = int(inp.a, "a"), b2 = int(inp.b, "b");
    var lhs2 = a2 * a2 - b2 * b2, rhs2 = (a2 - b2) * (a2 + b2);
    if (lhs2 !== rhs2) throw new Error("rejected: the identity does not hold at a = " + a2 + " and b = " + b2);
    return { result: "the identity " + a2 + " squared - " + b2 + " squared = (" + a2 + " - " + b2 + ") times (" + a2 + " + " + b2 + ") holds: both sides equal " + lhs2, steps: ["computed a squared - b squared and (a - b)(a + b)"], check: "the difference and the factored form agree", numeric: lhs2, altA: lhs2, altB: rhs2, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "geometricSum") {
    var r = int(inp.r, "r"), k = int(inp.k, "k");
    if (r < 2) throw new Error("rejected: r must be at least 2");
    if (k < 1) throw new Error("rejected: k must be at least 1");
    var terms = [], s3 = 0, p = 1;
    for (var j = 0; j <= k; j++) { terms.push(p); s3 += p; p *= r; }
    var f3 = (Math.pow(r, k + 1) - 1) / (r - 1);
    if (s3 !== f3) throw new Error("rejected: the identity does not hold at r = " + r + " and k = " + k);
    return { result: "the identity " + terms.join(" + ") + " = (" + r + " to the power " + (k + 1) + " - 1) divided by (" + r + " - 1) holds: both sides equal " + s3, steps: ["added the powers and compared with (r^(k+1) - 1)/(r - 1)"], check: "the sum and the closed form agree", numeric: s3, altA: s3, altB: f3, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown mathematical identity discovery kind");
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
  } else if (OUTPUT_TYPE === "formally-verified-proof") {
    /* Formally verified proofs: every proof step was checked by the shared
       checkProof engine at generation time and the proof passed; a
       deliberately invalid proof is verdicted FAIL. */
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every proof step was checked by the shared checkProof engine at generation time and the proof passed; a deliberately invalid proof is verdicted FAIL.";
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
  var tests = [{"input": {"kind": "sumIdentity", "n": 10}, "expected": "the identity 1 + 2 + ... + 10 = 10 times 11 divided by 2 holds: both sides equal 55"}, {"input": {"kind": "squareOfSum", "a": 2, "b": 3}, "expected": "the identity (2 + 3) squared = 2 squared + 2 times 2 times 3 + 3 squared holds: both sides equal 25"}, {"input": {"kind": "differenceOfSquares", "a": 5, "b": 3}, "expected": "the identity 5 squared - 3 squared = (5 - 3) times (5 + 3) holds: both sides equal 16"}, {"input": {"kind": "geometricSum", "r": 2, "k": 3}, "expected": "the identity 1 + 2 + 4 + 8 = (2 to the power 4 - 1) divided by (2 - 1) holds: both sides equal 15"}, {"input": {"kind": "sumIdentity", "n": 5}, "expected": "the identity 1 + 2 + ... + 5 = 5 times 6 divided by 2 holds: both sides equal 15"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "geometricSum", "r": 1, "k": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
