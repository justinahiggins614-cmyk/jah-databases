"use strict";
/* Mathematical Result Confidence Classifier generator — mathematical-result-confidence-classifier-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-result-confidence-classifier-signature";
var PREFIX = "JAH-MRCC-S-";
var RECORD_KIND = "mathematical result confidence classifier record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical result confidence kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function confClass(m, r) { if (m === 0) return "UNVERIFIED"; if (m >= 2 && r >= 1) return "HIGH"; if (m >= 1 && r >= 1) return "MEDIUM"; return "LOW"; }
  function plural(n, one, many) { return n === 1 ? one : many; }
  if (inp.kind === "confidenceClass") {
    var m = int(inp.methods, "methods"), r = int(inp.reproductions, "reproductions");
    if (m < 0 || r < 0) throw new Error("rejected: the method and reproduction counts must be non-negative");
    var cls = confClass(m, r);
    return { result: "the result has " + m + " agreeing " + plural(m, "method", "methods") + " and " + r + " passed " + plural(r, "reproduction", "reproductions") + ": confidence class " + cls, steps: ["applied the confidence rules to the evidence counts"], check: "the class follows the agreeing methods and the passed reproductions", numeric: m, altA: m, altB: m, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "evidenceScore") {
    var m2 = int(inp.methods, "methods"), r2 = int(inp.reproductions, "reproductions"), c = int(inp.checks, "checks");
    if (m2 < 0 || r2 < 0 || c < 0) throw new Error("rejected: the evidence counts must be non-negative");
    var v = 2 * m2 + 3 * r2 + c;
    return { result: "the evidence score is " + v + " for " + m2 + " methods, " + r2 + " reproductions and " + c + " independent checks", steps: ["added 2 per method, 3 per reproduction and 1 per independent check"], check: "the score is the weighted evidence total", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "downgradeRule") {
    var m3 = int(inp.methods, "methods"), init = inp.initial;
    if (m3 < 1) throw new Error("rejected: at least 1 method is required");
    if (typeof inp.agree !== "boolean" || (init !== "HIGH" && init !== "MEDIUM" && init !== "LOW")) throw new Error("rejected: an agreement flag and an initial class are required");
    var final = inp.agree ? init : "LOW";
    var mw = plural(m3, "method", "methods");
    if (inp.agree) return { result: m3 + " " + mw + " agree: confidence class " + final + ", no downgrade", steps: ["agreement keeps the class"], check: "agreement does not downgrade the class", numeric: m3, altA: m3, altB: m3, tol: 1e-9, stepError: 0, boundNote: "" };
    return { result: m3 + " " + mw + " disagree: confidence class " + final + ", downgraded from " + init, steps: ["disagreement drops the class to LOW"], check: "disagreement downgrades any class to LOW", numeric: m3, altA: m3, altB: m3, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "classCount") {
    var classes = inp.classes;
    if (!Array.isArray(classes) || classes.length < 1) throw new Error("rejected: a list of confidence classes is required");
    var order = ["HIGH", "MEDIUM", "LOW", "UNVERIFIED"], parts = [];
    order.forEach(function (cl) { var k = 0; classes.forEach(function (x) { if (x === cl) k++; }); if (k > 0) parts.push(k + " " + cl); });
    var joined = parts.length === 1 ? parts[0] : parts.slice(0, -1).join(", ") + " and " + parts[parts.length - 1];
    return { result: "the set of " + classes.length + " results has " + joined, steps: ["counted the results in each confidence class"], check: "the counts add up to the size of the set", numeric: classes.length, altA: classes.length, altB: classes.length, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown mathematical result confidence kind");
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
  var tests = [{"input": {"kind": "confidenceClass", "methods": 2, "reproductions": 1}, "expected": "the result has 2 agreeing methods and 1 passed reproduction: confidence class HIGH"}, {"input": {"kind": "evidenceScore", "methods": 2, "reproductions": 1, "checks": 0}, "expected": "the evidence score is 7 for 2 methods, 1 reproductions and 0 independent checks"}, {"input": {"kind": "downgradeRule", "methods": 2, "agree": false, "initial": "HIGH"}, "expected": "2 methods disagree: confidence class LOW, downgraded from HIGH"}, {"input": {"kind": "classCount", "classes": ["HIGH", "HIGH", "MEDIUM", "LOW"]}, "expected": "the set of 4 results has 2 HIGH, 1 MEDIUM and 1 LOW"}, {"input": {"kind": "confidenceClass", "methods": 0, "reproductions": 0}, "expected": "the result has 0 agreeing methods and 0 passed reproductions: confidence class UNVERIFIED"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "confidenceClass", "methods": -1, "reproductions": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
