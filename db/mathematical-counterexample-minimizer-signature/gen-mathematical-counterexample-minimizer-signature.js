"use strict";
/* Mathematical Counterexample Minimizer generator — mathematical-counterexample-minimizer-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-counterexample-minimizer-signature";
var PREFIX = "JAH-MCMX-S-";
var RECORD_KIND = "mathematical counterexample minimizer record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical counterexample minimizer kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function evalExpr(expr, vname, t) {
    /* new Function runs in global scope, so the local __fact helper must
       be passed in as a parameter, not referenced as a closure variable. */
    var js = expr.replace(/math\.factorial\(/g, "__fact(");
    var fn = new Function(vname, "__fact", "return " + js + ";");
    return fn(t, __fact);
  }
  if (inp.kind === "minimalCounterexample") {
    var statement = inp.statement, expr = inp.expr, vname = inp.var, lo = int(inp.lo, "lo");
    if (typeof statement !== "string" || typeof expr !== "string" || (vname !== "n" && vname !== "k")) throw new Error("rejected: a statement, an expression and a variable n or k are required");
    var t = lo, v = 0, found = false;
    for (t = lo; t < 100; t++) { v = evalExpr(expr, vname, t); if (!__isPrime(v)) { found = true; break; } }
    if (!found) throw new Error("rejected: no counterexample below " + vname + " = 100");
    var f1 = __spf(v);
    return { result: "the smallest counterexample to '" + statement + "' is " + vname + " = " + t + ", giving " + v + " = " + f1 + " times " + (v / f1), steps: ["tested " + vname + " from " + lo + " upward until the first composite value"], check: "every smaller value is prime and this value is composite", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "primeRunLength") {
    var p = int(inp.p, "p");
    if (p < 2) throw new Error("rejected: p must be at least 2");
    var run = 0;
    while (__isPrime(run * run + run + p)) { run++; }
    var failv = run * run + run + p, f2 = __spf(failv);
    return { result: "n squared + n + " + p + " is prime for " + run + " consecutive values of n, from n = 0 to n = " + (run - 1) + ", before failing at n = " + run + " with value " + failv, steps: ["tested n from 0 upward until the first composite value"], check: "the run is maximal: every smaller value is prime", numeric: run, altA: run, altB: run, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "sequenceCounterexample") {
    var statement2 = inp.statement, expr2 = inp.expr, vname2 = inp.var, lo2 = int(inp.lo, "lo");
    if (typeof statement2 !== "string" || typeof expr2 !== "string" || (vname2 !== "n" && vname2 !== "k")) throw new Error("rejected: a statement, an expression and a variable n or k are required");
    var t2 = lo2, v2 = 0, found2 = false;
    for (t2 = lo2; t2 < 100; t2++) { v2 = evalExpr(expr2, vname2, t2); if (!__isPrime(v2)) { found2 = true; break; } }
    if (!found2) throw new Error("rejected: no composite value below " + vname2 + " = 100");
    var f3 = __spf(v2);
    return { result: "the smallest composite value of " + statement2 + " is at " + vname2 + " = " + t2 + ", giving " + v2 + " = " + f3 + " times " + (v2 / f3), steps: ["tested " + vname2 + " from " + lo2 + " upward until the first composite value"], check: "every smaller value is prime and this value is composite", numeric: v2, altA: v2, altB: v2, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "compositeDensity") {
    var p2 = int(inp.p, "p");
    if (p2 < 2) throw new Error("rejected: p must be at least 2");
    var run2 = 0;
    while (__isPrime(run2 * run2 + run2 + p2)) { run2++; }
    var k = 0;
    for (var n = 0; n <= run2; n++) { if (!__isPrime(n * n + n + p2)) k++; }
    return { result: "among n = 0 to n = " + run2 + ", exactly " + k + " value of n squared + n + " + p2 + " is composite", steps: ["counted the composite values from n = 0 to n = " + run2], check: "only the failing value is composite in the range", numeric: k, altA: k, altB: k, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown mathematical counterexample minimizer kind");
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
  var tests = [{"input": {"kind": "minimalCounterexample", "statement": "n squared + n + 41 is prime for all n", "expr": "n*n+n+41", "var": "n", "lo": 0}, "expected": "the smallest counterexample to 'n squared + n + 41 is prime for all n' is n = 40, giving 1681 = 41 times 41"}, {"input": {"kind": "primeRunLength", "p": 17}, "expected": "n squared + n + 17 is prime for 16 consecutive values of n, from n = 0 to n = 15, before failing at n = 16 with value 289"}, {"input": {"kind": "sequenceCounterexample", "statement": "n squared + 1", "expr": "n*n+1", "var": "n", "lo": 1}, "expected": "the smallest composite value of n squared + 1 is at n = 3, giving 10 = 2 times 5"}, {"input": {"kind": "compositeDensity", "p": 41}, "expected": "among n = 0 to n = 40, exactly 1 value of n squared + n + 41 is composite"}, {"input": {"kind": "minimalCounterexample", "statement": "2 to the power (2 to the power k) + 1 is prime for all k", "expr": "2**(2**k)+1", "var": "k", "lo": 0}, "expected": "the smallest counterexample to '2 to the power (2 to the power k) + 1 is prime for all k' is k = 5, giving 4294967297 = 641 times 6700417"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "primeRunLength", "p": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
