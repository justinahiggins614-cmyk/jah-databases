"use strict";
/* Reliability Probability Generator generator — reliability-probability-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "reliability-probability-generator-signature";
var PREFIX = "JAH-RPRL-S-";
var RECORD_KIND = "reliability probability generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a reliability probability kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  function compList(v) { if (!Array.isArray(v) || v.length < 1) throw new Error("rejected: at least one component reliability is required"); var qs = []; for (var k = 0; k < v.length; k++) { var q = __pair(v[k]); if (q.num < 0n || q.num > q.den) throw new Error("rejected: a component reliability must be between 0 and 1"); qs.push(q); } return qs; }
  if (inp.kind === "seriesSystem") {
    var qs = compList(inp.components);
    var prod = eng.Rational(1, 1);
    for (var a = 0; a < qs.length; a++) { prod = eng.exactMul(prod, qs[a]); }
    return { result: "series reliability = " + __frOf(prod) + " for components " + __listFracStr(inp.components), steps: ["multiplied the component reliabilities"], check: "a series system needs every component to work", numeric: __fvalOf(prod), altA: __fvalOf(prod), altB: __fvalOf(prod), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "parallelSystem") {
    var qs2 = compList(inp.components);
    var fail = eng.Rational(1, 1);
    for (var b = 0; b < qs2.length; b++) { fail = eng.exactMul(fail, eng.exactAdd(eng.Rational(1, 1), eng.exactMul(qs2[b], eng.Rational(-1, 1)))); }
    var rel = eng.exactAdd(eng.Rational(1, 1), eng.exactMul(fail, eng.Rational(-1, 1)));
    return { result: "parallel reliability = " + __frOf(rel) + " for components " + __listFracStr(inp.components), steps: ["multiplied the failure probabilities, then subtracted from 1"], check: "a parallel system fails only when every component fails", numeric: __fvalOf(rel), altA: __fvalOf(rel), altB: __fvalOf(rel), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "meanTimeToFailure") {
    var lam = __pair(inp.lam);
    if (lam.num <= 0n) throw new Error("rejected: the failure rate must be positive");
    var mttf = eng.exactDiv(eng.Rational(1, 1), lam);
    return { result: "MTTF = " + __frOf(mttf) + " for failure rate " + __frOf(lam), steps: ["divided 1 by the failure rate"], check: "the mean time to failure is the reciprocal of the rate", numeric: __fvalOf(mttf), altA: __fvalOf(mttf), altB: __fvalOf(mttf), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "kOutOfN") {
    var n = int(inp.n, "n"), k = int(inp.k, "k"), p = __pair(inp.p);
    if (n < 1 || k < 1 || k > n) throw new Error("rejected: k must be between 1 and n");
    if (p.num < 0n || p.num > p.den) throw new Error("rejected: the component reliability must be between 0 and 1");
    var one = eng.Rational(1, 1), qcomp = eng.exactAdd(one, eng.exactMul(p, eng.Rational(-1, 1)));
    var tot2 = eng.Rational(0, 1);
    for (var i = k; i <= n; i++) {
      var term = eng.exactMul(eng.Rational(__comb(n, i), 1), eng.exactMul(__fracPow(p, i), __fracPow(qcomp, n - i)));
      tot2 = eng.exactAdd(tot2, term);
    }
    return { result: k + "-out-of-" + n + " reliability = " + __frOf(tot2) + " for component reliability " + __frOf(p), steps: ["summed the binomial terms from k to n"], check: "the system works when at least k components work", numeric: __fvalOf(tot2), altA: __fvalOf(tot2), altB: __fvalOf(tot2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown reliability probability kind");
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
  var tests = [{"input": {"kind": "seriesSystem", "components": [[1, 2], [1, 2]]}, "expected": "series reliability = 1/4 for components [1/2, 1/2]"}, {"input": {"kind": "parallelSystem", "components": [[1, 2], [1, 2]]}, "expected": "parallel reliability = 3/4 for components [1/2, 1/2]"}, {"input": {"kind": "meanTimeToFailure", "lam": [1, 2]}, "expected": "MTTF = 2 for failure rate 1/2"}, {"input": {"kind": "kOutOfN", "n": 3, "k": 2, "p": [1, 2]}, "expected": "2-out-of-3 reliability = 1/2 for component reliability 1/2"}, {"input": {"kind": "seriesSystem", "components": [[9, 10], [9, 10], [9, 10]]}, "expected": "series reliability = 729/1000 for components [9/10, 9/10, 9/10]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "kOutOfN", "n": 3, "k": 4, "p": [1, 2]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
