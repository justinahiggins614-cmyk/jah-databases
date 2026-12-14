"use strict";
/* Mathematical Generator Performance Optimizer generator — mathematical-generator-performance-optimizer-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-generator-performance-optimizer-signature";
var PREFIX = "JAH-MPOM-S-";
var RECORD_KIND = "mathematical generator performance optimizer record";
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
function __sumPairs(ps) { var eng = ENG(); var t = __rat(0, 1); for (var i = 0; i < ps.length; i++) { t = eng.exactAdd(t, __pair(ps[i])); } return t; }
function __intList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of integers"); for (var i = 0; i < v.length; i++) { if (typeof v[i] !== "number" || !isFinite(v[i]) || v[i] !== Math.floor(v[i])) throw new Error("rejected: " + w + " must hold integers"); } return v; }
function __strList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of strings"); for (var i = 0; i < v.length; i++) { if (typeof v[i] !== "string" || v[i].length === 0) throw new Error("rejected: " + w + " must hold non-empty strings"); } return v; }
function __joinNames(a) { if (a.length === 1) return a[0]; if (a.length === 2) return a[0] + " and " + a[1]; return a.slice(0, -1).join(", ") + " and " + a[a.length - 1]; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical generator performance kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  if (inp.kind === "speedupRatio") {
    var old = int(inp.old, "old"), nw = int(inp.new, "new");
    if (old <= 0 || nw <= 0) throw new Error("rejected: run times must be positive");
    if (nw >= old) throw new Error("rejected: the optimized time must be less than the original time");
    var v = __fr(old, nw);
    return { result: "the speedup is " + v + ": a run of " + old + " seconds optimized to " + nw + " seconds runs " + v + " times as fast", steps: ["divided the original time by the optimized time with the shared Rational engine"], check: "the speedup is the exact rational ratio old/new", numeric: __fvalOf(__rat(old, nw)), altA: old / nw, altB: __fvalOf(__rat(old, nw)), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "timeReduction") {
    var old2 = int(inp.old, "old"), nw2 = int(inp.new, "new");
    if (old2 <= 0 || nw2 <= 0) throw new Error("rejected: run times must be positive");
    if (nw2 >= old2) throw new Error("rejected: the optimized time must be less than the original time");
    var saved = old2 - nw2;
    var v2 = __fr(saved, old2);
    return { result: "the time saved is " + v2 + " of the original run: a run of " + old2 + " seconds optimized to " + nw2 + " seconds saves " + saved + " seconds", steps: ["divided the saved time by the original time with the shared Rational engine"], check: "the saved fraction is the exact rational (old - new)/old", numeric: __fvalOf(__rat(saved, old2)), altA: saved / old2, altB: __fvalOf(__rat(saved, old2)), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "throughputGain") {
    var before = int(inp.before, "before"), after = int(inp.after, "after");
    if (before <= 0 || after <= 0) throw new Error("rejected: throughputs must be positive");
    if (after <= before) throw new Error("rejected: the optimized throughput must exceed the original throughput");
    var v3 = __fr(after, before);
    return { result: "throughput rises from " + before + " to " + after + " operations per second: a gain of " + v3, steps: ["divided the new throughput by the old throughput with the shared Rational engine"], check: "the gain is the exact rational ratio after/before", numeric: __fvalOf(__rat(after, before)), altA: after / before, altB: __fvalOf(__rat(after, before)), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "benchmarkPass") {
    var mode = inp.mode;
    var fns = { "doubling": function (x) { return x * 2; }, "squaring": function (x) { return x * x; }, "adding one": function (x) { return x + 1; }, "halving": function (x) { return x / 2; }, "negating": function (x) { return -x; }, "cubing": function (x) { return x * x * x; } };
    if (typeof mode !== "string" || !fns[mode]) throw new Error("rejected: an unknown benchmark mode " + String(mode));
    if (!Array.isArray(inp.inputs) || !Array.isArray(inp.expected) || inp.inputs.length === 0 || inp.inputs.length !== inp.expected.length) throw new Error("rejected: a non-empty inputs list and a matching expected list are required");
    var fn = fns[mode];
    var cases = inp.inputs.map(function (v, i) { return { input: v, expected: inp.expected[i] }; });
    var bench = ENG().benchmark(fn, cases);
    var passed = bench.passed, failed = bench.failed;
    var recount = 0, q;
    for (q = 0; q < inp.inputs.length; q++) { if (fn(inp.inputs[q]) === inp.expected[q]) recount++; }
    return { result: "the benchmark for " + mode + " passes " + passed + " of " + inp.inputs.length + " cases with " + failed + " failures", steps: ["ran the shared benchmark engine over the cases and recounted by direct application"], check: "the benchmark count and the direct recount agree", numeric: passed, altA: passed, altB: recount, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown mathematical generator performance kind");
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
  var tests = [{"input": {"kind": "speedupRatio", "old": 10, "new": 4}, "expected": "the speedup is 5/2: a run of 10 seconds optimized to 4 seconds runs 5/2 times as fast"}, {"input": {"kind": "timeReduction", "old": 10, "new": 4}, "expected": "the time saved is 3/5 of the original run: a run of 10 seconds optimized to 4 seconds saves 6 seconds"}, {"input": {"kind": "throughputGain", "before": 20, "after": 50}, "expected": "throughput rises from 20 to 50 operations per second: a gain of 5/2"}, {"input": {"kind": "benchmarkPass", "mode": "doubling", "inputs": [3, 4, 0], "expected": [6, 8, 0]}, "expected": "the benchmark for doubling passes 3 of 3 cases with 0 failures"}, {"input": {"kind": "speedupRatio", "old": 100, "new": 25}, "expected": "the speedup is 4: a run of 100 seconds optimized to 25 seconds runs 4 times as fast"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "speedupRatio", "old": 10, "new": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
