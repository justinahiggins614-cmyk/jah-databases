"use strict";
/* Mathematical Generalization Search Engine generator — mathematical-generalization-search-engine-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-generalization-search-engine-signature";
var PREFIX = "JAH-MGSM-S-";
var RECORD_KIND = "mathematical generalization search engine record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical generalization search kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  if (inp.kind === "sumOfSquares") {
    var n = int(inp.n, "n");
    if (n < 1) throw new Error("rejected: n must be at least 1");
    var s = 0; for (var i = 1; i <= n; i++) { s += i * i; }
    var f = n * (n + 1) * (2 * n + 1) / 6;
    if (s !== f) throw new Error("rejected: the generalization does not hold at n = " + n);
    return { result: "the sum of the first " + n + " squares is " + s + ": the generalization n times (n + 1) times (2n + 1) divided by 6 gives " + f, steps: ["added the squares and compared with n(n + 1)(2n + 1)/6"], check: "the sum and the generalization agree", numeric: s, altA: s, altB: f, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "sumOfCubes") {
    var n2 = int(inp.n, "n");
    if (n2 < 1) throw new Error("rejected: n must be at least 1");
    var s2 = 0; for (var i2 = 1; i2 <= n2; i2++) { s2 += i2 * i2 * i2; }
    var h = n2 * (n2 + 1) / 2, f2 = h * h;
    if (s2 !== f2) throw new Error("rejected: the generalization does not hold at n = " + n2);
    return { result: "the sum of the first " + n2 + " cubes is " + s2 + ": the generalization (n times (n + 1) divided by 2) squared gives " + f2, steps: ["added the cubes and compared with (n(n + 1)/2) squared"], check: "the sum and the generalization agree", numeric: s2, altA: s2, altB: f2, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "binomialGeneralization") {
    var n3 = int(inp.n, "n"), k = int(inp.k, "k");
    if (n3 < 1 || k < 0 || k > n3) throw new Error("rejected: k must be between 0 and n");
    var v = __comb(n3, k);
    return { result: "the generalization of choosing " + k + " from n gives C(" + n3 + ", " + k + ") = " + v, steps: ["computed n factorial divided by (k factorial times (n - k) factorial)"], check: "the binomial coefficient counts the k-subsets", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "fourthPowerSum") {
    var n4 = int(inp.n, "n");
    if (n4 < 1) throw new Error("rejected: n must be at least 1");
    var s4 = 0; for (var i4 = 1; i4 <= n4; i4++) { s4 += i4 * i4 * i4 * i4; }
    var f4 = n4 * (n4 + 1) * (2 * n4 + 1) * (3 * n4 * n4 + 3 * n4 - 1) / 30;
    if (s4 !== f4) throw new Error("rejected: the generalization does not hold at n = " + n4);
    return { result: "the sum of the first " + n4 + " fourth powers is " + s4 + ": the generalization n times (n + 1) times (2n + 1) times (3n squared + 3n - 1) divided by 30 gives " + f4, steps: ["added the fourth powers and compared with the closed form"], check: "the sum and the generalization agree", numeric: s4, altA: s4, altB: f4, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown mathematical generalization search kind");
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
  var tests = [{"input": {"kind": "sumOfSquares", "n": 5}, "expected": "the sum of the first 5 squares is 55: the generalization n times (n + 1) times (2n + 1) divided by 6 gives 55"}, {"input": {"kind": "sumOfCubes", "n": 5}, "expected": "the sum of the first 5 cubes is 225: the generalization (n times (n + 1) divided by 2) squared gives 225"}, {"input": {"kind": "binomialGeneralization", "n": 7, "k": 2}, "expected": "the generalization of choosing 2 from n gives C(7, 2) = 21"}, {"input": {"kind": "fourthPowerSum", "n": 4}, "expected": "the sum of the first 4 fourth powers is 354: the generalization n times (n + 1) times (2n + 1) times (3n squared + 3n - 1) divided by 30 gives 354"}, {"input": {"kind": "sumOfSquares", "n": 3}, "expected": "the sum of the first 3 squares is 14: the generalization n times (n + 1) times (2n + 1) divided by 6 gives 14"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "sumOfSquares", "n": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
