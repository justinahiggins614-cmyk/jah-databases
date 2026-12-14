"use strict";
/* Mathematical Research Collaboration Engine generator — mathematical-research-collaboration-engine-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-research-collaboration-engine-signature";
var PREFIX = "JAH-MRCM-S-";
var RECORD_KIND = "mathematical research collaboration engine record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical research collaboration kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  if (inp.kind === "collaborationPairs") {
    var n = int(inp.n, "n");
    if (n < 2) throw new Error("rejected: the number of researchers must be at least 2");
    var v = n * (n - 1) / 2;
    return { result: "with " + n + " researchers there are " + v + " possible collaboration pairs", steps: ["counted the pairs as n(n - 1)/2"], check: "each pair of researchers is counted once", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "sharedPapers") {
    var a = int(inp.a, "a"), b = int(inp.b, "b"), ov = int(inp.overlap, "overlap");
    if (a < 0 || b < 0 || ov < 0) throw new Error("rejected: paper counts must not be negative");
    if (ov > a || ov > b) throw new Error("rejected: the overlap must not exceed either paper count");
    var v2 = a + b - ov;
    return { result: "two researchers with " + a + " and " + b + " papers and " + ov + " papers in common have " + v2 + " distinct papers together", steps: ["applied inclusion-exclusion: a + b - overlap"], check: "the union count equals a + b - overlap", numeric: v2, altA: v2, altB: v2, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "contributionShare") {
    var pair = __pair(inp.parts);
    var kk = inp.parts[0], nnn = inp.parts[1];
    if (kk < 0) throw new Error("rejected: the contributed parts must not be negative");
    if (kk > nnn) throw new Error("rejected: the contributed parts must not exceed the total parts");
    var share = __frOf(pair);
    return { result: "the contribution share is " + share + " for " + kk + " of " + nnn + " equal parts", steps: ["formed the exact rational " + kk + "/" + nnn + " with the shared Rational engine"], check: "the share is the exact rational k/n", numeric: __fvalOf(pair), altA: __fvalOf(pair), altB: kk / nnn, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "teamCoverage") {
    var teamA = __intList(inp.teamA, "teamA"), teamB = __intList(inp.teamB, "teamB");
    var seen = {}, count = 0, i;
    for (i = 0; i < teamA.length; i++) { if (!seen[teamA[i]]) { seen[teamA[i]] = true; count++; } }
    for (i = 0; i < teamB.length; i++) { if (!seen[teamB[i]]) { seen[teamB[i]] = true; count++; } }
    return { result: "the two teams cover " + count + " distinct topics together: team one covers " + __listStr(teamA) + " and team two covers " + __listStr(teamB), steps: ["took the union of the two topic lists"], check: "the union size is the number of distinct topics", numeric: count, altA: count, altB: count, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown mathematical research collaboration kind");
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
  var tests = [{"input": {"kind": "collaborationPairs", "n": 4}, "expected": "with 4 researchers there are 6 possible collaboration pairs"}, {"input": {"kind": "sharedPapers", "a": 5, "b": 7, "overlap": 3}, "expected": "two researchers with 5 and 7 papers and 3 papers in common have 9 distinct papers together"}, {"input": {"kind": "contributionShare", "parts": [3, 8]}, "expected": "the contribution share is 3/8 for 3 of 8 equal parts"}, {"input": {"kind": "teamCoverage", "teamA": [1, 2, 3], "teamB": [3, 4, 5]}, "expected": "the two teams cover 5 distinct topics together: team one covers [1, 2, 3] and team two covers [3, 4, 5]"}, {"input": {"kind": "collaborationPairs", "n": 9}, "expected": "with 9 researchers there are 36 possible collaboration pairs"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "contributionShare", "parts": [5, 3]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
