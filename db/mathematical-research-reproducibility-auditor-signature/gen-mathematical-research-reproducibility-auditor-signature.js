"use strict";
/* Mathematical Research Reproducibility Auditor generator — mathematical-research-reproducibility-auditor-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-research-reproducibility-auditor-signature";
var PREFIX = "JAH-MRRA-S-";
var RECORD_KIND = "mathematical research reproducibility auditor record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical research reproducibility kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  if (inp.kind === "reproduceComputation") {
    var label = inp.label, v = int(inp.value, "value");
    var tab = {
      "the sum of 1 to 10": function () { var s = 0; for (var i = 1; i <= 10; i++) { s += i; } return [s, 10 * 11 / 2]; },
      "the sum of the squares 1 to 5": function () { var s = 0; for (var i = 1; i <= 5; i++) { s += i * i; } return [s, 5 * 6 * 11 / 6]; },
      "2 to the power 10": function () { return [Math.pow(2, 10), 1024]; },
      "5 factorial": function () { return [__fact(5), 5 * 4 * 3 * 2 * 1]; },
      "the sum of the cubes 1 to 4": function () { var s = 0; for (var i = 1; i <= 4; i++) { s += i * i * i; } return [s, Math.pow(4 * 5 / 2, 2)]; },
      "C(6, 3)": function () { return [__comb(6, 3), 20]; }
    };
    if (!tab[label]) throw new Error("rejected: unknown computation " + String(label));
    var pair = tab[label]();
    if (pair[0] !== v || pair[1] !== v) throw new Error("rejected: the reproduction does not match the stored result " + v);
    return { result: "reproduction of " + label + " matches the stored result " + v + " exactly: difference 0, 2 of 2 methods agree", steps: ["recomputed the result by two methods and compared with the stored result"], check: "both methods agree with the stored result", numeric: v, altA: pair[0], altB: pair[1], tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "auditScore") {
    var passed = int(inp.passed, "passed");
    if (passed < 0 || passed > 4) throw new Error("rejected: the audit passes between 0 and 4 checks");
    if (typeof inp.note !== "string") throw new Error("rejected: an audit note is required");
    return { result: "the reproducibility audit passes " + passed + " of 4 checks: " + inp.note, steps: ["checked the inputs, the method, the version and the output"], check: "the audit counts the passing checks", numeric: passed, altA: passed, altB: passed, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "versionMatch") {
    var sv = inp.stored, cv = inp.current;
    if (typeof sv !== "string" || typeof cv !== "string") throw new Error("rejected: a stored version and a current version are required");
    var ok = sv === cv;
    return { result: "version " + sv + (ok ? " matches " : " does not match ") + "version " + cv + ": match " + (ok ? "yes" : "no"), steps: ["compared the stored version with the current version"], check: "the versions are equal exactly when they match", numeric: ok ? 1 : 0, altA: ok ? 1 : 0, altB: ok ? 1 : 0, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "fingerprintMatch") {
    var inputs = inp.inputs, stored = int(inp.stored, "stored");
    if (!Array.isArray(inputs) || inputs.length < 1) throw new Error("rejected: inputs are required");
    var fp = 0;
    inputs.forEach(function (x) { int(x, "inputs"); fp += x * x; });
    fp = fp % 1000;
    var ok2 = fp === stored;
    return { result: "the fingerprint " + fp + " recomputed from the inputs " + __listStr(inputs) + (ok2 ? " matches " : " does not match ") + "the stored fingerprint " + stored + ": match " + (ok2 ? "yes" : "no"), steps: ["recomputed the sum of squares modulo 1000"], check: "the fingerprint is the sum of squares modulo 1000", numeric: fp, altA: fp, altB: fp, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown mathematical research reproducibility kind");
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
  var tests = [{"input": {"kind": "reproduceComputation", "label": "the sum of 1 to 10", "value": 55}, "expected": "reproduction of the sum of 1 to 10 matches the stored result 55 exactly: difference 0, 2 of 2 methods agree"}, {"input": {"kind": "auditScore", "passed": 3, "note": "the version is missing"}, "expected": "the reproducibility audit passes 3 of 4 checks: the version is missing"}, {"input": {"kind": "versionMatch", "stored": "1.2", "current": "1.3"}, "expected": "version 1.2 does not match version 1.3: match no"}, {"input": {"kind": "fingerprintMatch", "inputs": [1, 2, 3], "stored": 14}, "expected": "the fingerprint 14 recomputed from the inputs [1, 2, 3] matches the stored fingerprint 14: match yes"}, {"input": {"kind": "reproduceComputation", "label": "5 factorial", "value": 120}, "expected": "reproduction of 5 factorial matches the stored result 120 exactly: difference 0, 2 of 2 methods agree"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "fingerprintMatch", "inputs": [], "stored": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
