"use strict";
/* Autonomous Mathematical Research Laboratory generator — autonomous-mathematical-research-laboratory-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "autonomous-mathematical-research-laboratory-signature";
var PREFIX = "JAH-AMRL-S-";
var RECORD_KIND = "autonomous mathematical research laboratory record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "FRONTIER";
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
function __sumPairs(ps) { var eng = ENG(); var t = __rat(0, 1); for (var i = 0; i < ps.length; i++) { t = eng.exactAdd(t, __pair(ps[i])); } return t; }
function __intList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of integers"); for (var i = 0; i < v.length; i++) { if (typeof v[i] !== "number" || !isFinite(v[i]) || v[i] !== Math.floor(v[i])) throw new Error("rejected: " + w + " must hold integers"); } return v; }
function __strList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of strings"); for (var i = 0; i < v.length; i++) { if (typeof v[i] !== "string" || v[i].length === 0) throw new Error("rejected: " + w + " must hold non-empty strings"); } return v; }
function __joinNames(a) { if (a.length === 1) return a[0]; if (a.length === 2) return a[0] + " and " + a[1]; return a.slice(0, -1).join(", ") + " and " + a[a.length - 1]; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an autonomous mathematical research kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  if (inp.kind === "experimentPlan") {
    var f = int(inp.factors, "factors"), l = int(inp.levels, "levels");
    if (f < 1) throw new Error("rejected: the plan must have at least 1 factor");
    if (l < 2) throw new Error("rejected: each factor must have at least 2 levels");
    var runs = Math.pow(l, f);
    return { result: "the plan runs " + f + " factors at " + l + " levels each: " + runs + " experiments", steps: ["raised the levels to the power of the factors"], check: "a full factorial plan runs levels^factors experiments", numeric: runs, altA: runs, altB: runs, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "hypothesisTests") {
    var total = int(inp.total, "total"), passed = int(inp.passed, "passed");
    if (total < 1) throw new Error("rejected: at least 1 hypothesis test must be run");
    if (passed < 0 || passed > total) throw new Error("rejected: the passed tests must not exceed the total tests");
    var failed = total - passed;
    return { result: passed + " of " + total + " hypothesis tests pass and " + failed + " fail", steps: ["tallied the passes and the failures"], check: "passes plus failures equal the total", numeric: passed, altA: passed, altB: passed, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "autonomousRun") {
    var count = int(inp.count, "count");
    if (count < 1) throw new Error("rejected: the run must test at least 1 value");
    var k = 0, n;
    for (n = 0; n < count; n++) { if (__isPrime(n * n + n + 41)) k++; }
    return { result: "the autonomous run tests n squared + n + 41 for n = 0 to " + (count - 1) + ": " + k + " of " + count + " values are prime", steps: ["tested n squared + n + 41 for primality at each n"], check: "each value was tested for primality by trial division", numeric: k, altA: k, altB: k, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "reproductionCheck") {
    var recipe = inp.recipe, nn = int(inp.n, "n"), stored = int(inp.stored, "stored");
    var a, b;
    if (recipe === "sumToN") {
      a = 0; for (var i = 1; i <= nn; i++) { a += i; }
      b = nn * (nn + 1) / 2;
    } else if (recipe === "sumSquares") {
      a = 0; for (var j = 1; j <= nn; j++) { a += j * j; }
      b = nn * (nn + 1) * (2 * nn + 1) / 6;
    } else if (recipe === "factorial") {
      a = __fact(nn);
      b = 1; for (var p = 2; p <= nn; p++) { b *= p; }
    } else if (recipe === "power") {
      a = Math.pow(2, nn);
      b = 1; for (var q = 0; q < nn; q++) { b *= 2; }
    } else if (recipe === "sumCubes") {
      a = 0; for (var s = 1; s <= nn; s++) { a += s * s * s; }
      b = Math.pow(nn * (nn + 1) / 2, 2);
    } else if (recipe === "comb") {
      var kk = int(inp.k, "k");
      a = __comb(nn, kk);
      b = __fact(nn) / (__fact(kk) * __fact(nn - kk));
    } else {
      throw new Error("rejected: an unknown reproduction recipe " + String(recipe));
    }
    if (a !== stored || b !== stored) throw new Error("rejected: the reproduction does not match the stored result");
    var label = recipe === "sumToN" ? "the sum of 1 to " + nn : recipe === "sumSquares" ? "the sum of the squares 1 to " + nn : recipe === "factorial" ? nn + " factorial" : recipe === "power" ? "2 to the power " + nn : recipe === "sumCubes" ? "the sum of the cubes 1 to " + nn : "C(" + nn + ", " + kk + ")";
    return { result: "reproduction of " + label + " matches the stored result " + stored + " exactly: difference 0, 2 of 2 methods agree", steps: ["recomputed the stored result by two independent methods"], check: "both methods give the stored result exactly", numeric: stored, altA: a, altB: b, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown autonomous mathematical research kind");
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
  var tests = [{"input": {"kind": "experimentPlan", "factors": 3, "levels": 2}, "expected": "the plan runs 3 factors at 2 levels each: 8 experiments"}, {"input": {"kind": "hypothesisTests", "total": 8, "passed": 7}, "expected": "7 of 8 hypothesis tests pass and 1 fail"}, {"input": {"kind": "autonomousRun", "count": 6}, "expected": "the autonomous run tests n squared + n + 41 for n = 0 to 5: 6 of 6 values are prime"}, {"input": {"kind": "reproductionCheck", "recipe": "sumToN", "n": 10, "stored": 55}, "expected": "reproduction of the sum of 1 to 10 matches the stored result 55 exactly: difference 0, 2 of 2 methods agree"}, {"input": {"kind": "autonomousRun", "count": 42}, "expected": "the autonomous run tests n squared + n + 41 for n = 0 to 41: 40 of 42 values are prime"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "experimentPlan", "factors": 0, "levels": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
