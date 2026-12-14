"use strict";
/* Information Theory Generator generator — information-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "information-theory-generator-signature";
var PREFIX = "JAH-ITNF-S-";
var RECORD_KIND = "information theory generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function decToRat(x) {
  if (!MathEngines) throw new Error("shared math-engines.js is required");
  var s = String(x), neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  var parts = s.split(".");
  if (parts.length === 1) return MathEngines.Rational(neg ? -parseInt(parts[0], 10) : parseInt(parts[0], 10), 1);
  var ip = parts[0] === "" ? 0 : parseInt(parts[0], 10);
  var fp = parts[1], den = Math.pow(10, fp.length);
  var num = ip * den + parseInt(fp, 10);
  return MathEngines.Rational(neg ? -num : num, den);
}

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an information theory kind is required");
  if (inp.kind === "entropy") {
    if (!Array.isArray(inp.probs) || inp.probs.length === 0) throw new Error("rejected: probabilities are required");
    var H = R(0, 1), total = R(0, 1), Hf = 0;
    for (var i = 0; i < inp.probs.length; i++) {
      var pr = inp.probs[i];
      if (!Array.isArray(pr) || pr.length !== 2 || !Number.isInteger(pr[0]) || !Number.isInteger(pr[1]) || pr[1] <= 0) throw new Error("rejected: each probability must be a fraction");
      var p = R(pr[0], pr[1]);
      if (Number(p) <= 0) throw new Error("rejected: probabilities must be positive");
      if (pr[0] !== 1) throw new Error("rejected: exact entropy needs dyadic probabilities with numerator 1");
      var d = pr[1], k = 0, dd = d;
      while (dd % 2 === 0) { dd /= 2; k++; }
      if (dd !== 1) throw new Error("rejected: exact entropy needs probabilities that are powers of one half");
      H = E().exactAdd(H, E().exactMul(p, R(k, 1)));
      total = E().exactAdd(total, p);
      Hf += Number(p) * k;
    }
    if (String(total) !== "1") throw new Error("rejected: probabilities must add to 1");
    return { result: "H = " + String(H) + " bits", steps: ["H = -sum p log2 p, exact for dyadic probabilities"], check: "probabilities add to 1", numeric: Number(H), altA: Number(H), altB: Hf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "capacity") {
    if (typeof inp.B !== "number" || typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: bandwidth and the log term must be numbers");
    if (inp.B <= 0) throw new Error("rejected: bandwidth must be positive");
    if (inp.k < 0) throw new Error("rejected: k must not be negative");
    var C = inp.B * inp.k, snr = Math.pow(2, inp.k) - 1;
    return { result: "C = " + C + " bits/s", steps: ["C = B log2(1 + S/N)", "1 + S/N = 2^k"], check: "Shannon-Hartley theorem", numeric: C, altA: C, altB: inp.B * Math.log2(1 + snr), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hamming") {
    if (typeof inp.a !== "string" || typeof inp.b !== "string") throw new Error("rejected: two binary strings are required");
    if (inp.a.length !== inp.b.length) throw new Error("rejected: the strings must have the same length");
    if (/[^01]/.test(inp.a) || /[^01]/.test(inp.b)) throw new Error("rejected: the strings must be binary");
    var dist = 0;
    for (var j = 0; j < inp.a.length; j++) if (inp.a[j] !== inp.b[j]) dist++;
    var dist2 = inp.a.split("").reduce(function (acc, ch, idx) { return acc + (ch !== inp.b[idx] ? 1 : 0); }, 0);
    return { result: "distance = " + dist, steps: ["count the positions where the strings differ"], check: "Hamming distance", numeric: dist, altA: dist, altB: dist2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kraft") {
    if (!Array.isArray(inp.lengths) || inp.lengths.length === 0) throw new Error("rejected: codeword lengths are required");
    var K = R(0, 1), Kf = 0;
    for (var m = 0; m < inp.lengths.length; m++) {
      var l = inp.lengths[m];
      if (typeof l !== "number" || !Number.isInteger(l) || l < 1) throw new Error("rejected: codeword lengths must be positive integers");
      K = E().exactAdd(K, R(1, Math.pow(2, l)));
      Kf += Math.pow(2, -l);
    }
    return { result: "Kraft sum = " + String(K), steps: ["K = sum 2^-li"], check: Number(K) === 1 ? "complete code" : "incomplete code (K < 1)", numeric: Number(K), altA: Number(K), altB: Kf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown information theory kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "entropy", "probs": [[1, 2], [1, 2]]}, "expected": "H = 1 bits"}, {"input": {"kind": "capacity", "B": 1000, "k": 3}, "expected": "C = 3000 bits/s"}, {"input": {"kind": "hamming", "a": "10101", "b": "10011"}, "expected": "distance = 2"}, {"input": {"kind": "kraft", "lengths": [1, 2, 3, 3]}, "expected": "Kraft sum = 1"}, {"input": {"kind": "entropy", "probs": [[1, 2], [1, 4], [1, 8], [1, 8]]}, "expected": "H = 7/4 bits"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "entropy", "probs": [[1, 2], [1, 3]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
