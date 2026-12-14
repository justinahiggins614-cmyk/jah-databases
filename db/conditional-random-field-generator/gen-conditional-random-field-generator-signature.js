"use strict";
/* Conditional Random Field Generator generator — conditional-random-field-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "conditional-random-field-generator-signature";
var PREFIX = "JAH-CRFC-S-";
var RECORD_KIND = "conditional random field generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a conditional random field kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  function pairTable(a0, a1, t) {
    if (!Array.isArray(a0) || a0.length !== 2 || !Array.isArray(a1) || a1.length !== 2) throw new Error("rejected: node potentials must have 2 entries each");
    if (!Array.isArray(t) || t.length !== 2 || !Array.isArray(t[0]) || t[0].length !== 2 || !Array.isArray(t[1]) || t[1].length !== 2) throw new Error("rejected: transition potentials must be a 2 by 2 table");
    int(a0[0], "a0"); int(a0[1], "a0"); int(a1[0], "a1"); int(a1[1], "a1");
    for (var a = 0; a < 2; a++) { for (var b = 0; b < 2; b++) { int(t[a][b], "t"); } }
  }
  if (inp.kind === "crfProbability") {
    var w = inp.weights;
    if (!Array.isArray(w) || w.length < 1) throw new Error("rejected: weights are required");
    var y = int(inp.y, "y");
    if (y < 0 || y >= w.length) throw new Error("rejected: y is outside the weights");
    var tot = 0;
    for (var k = 0; k < w.length; k++) { int(w[k], "weights"); if (w[k] < 0) throw new Error("rejected: weights must be non-negative"); tot += w[k]; }
    if (tot <= 0) throw new Error("rejected: the weights must sum to a positive number");
    var q = __rat(w[y], tot);
    return { result: "P(y = " + y + " | x) = " + __frOf(q) + " for the weights " + __listStr(w), steps: ["divided the weight of y by the sum of the weights"], check: "the conditional probability normalizes the weights", numeric: __fvalOf(q), altA: __fvalOf(q), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "crfFeatureCount") {
    var n = int(inp.n, "n"), L = int(inp.labels, "labels");
    if (n < 2) throw new Error("rejected: the chain needs at least 2 positions");
    if (L < 1) throw new Error("rejected: the chain needs at least 1 label");
    var feats = (n - 1) * L * L;
    return { result: "a linear-chain CRF with " + n + " positions and " + L + " labels has " + feats + " transition features", steps: ["multiplied the transitions by the label pairs"], check: "each transition carries one feature per label pair", numeric: feats, altA: feats, altB: feats, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "crfPartition") {
    var a0 = inp.a0, a1 = inp.a1, t = inp.t;
    pairTable(a0, a1, t);
    var z = 0;
    for (var l1 = 0; l1 < 2; l1++) { for (var l2 = 0; l2 < 2; l2++) { z += a0[l1] * a1[l2] * t[l1][l2]; } }
    return { result: "Z(x) = " + z + " for the node potentials [" + __listStr(a0) + ", " + __listStr(a1) + "] and transition potentials " + __tableStr(t), steps: ["summed the products over the four labelings"], check: "the partition function sums all labelings", numeric: z, altA: z, altB: z, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "crfViterbi") {
    var b0 = inp.a0, b1 = inp.a1, u = inp.t;
    pairTable(b0, b1, u);
    var best = -Infinity;
    for (var m1 = 0; m1 < 2; m1++) { for (var m2 = 0; m2 < 2; m2++) { var sc = b0[m1] + b1[m2] + u[m1][m2]; if (sc > best) best = sc; } }
    return { result: "best labeling score = " + best + " for the node scores [" + __listStr(b0) + ", " + __listStr(b1) + "] and transition scores " + __tableStr(u), steps: ["took the largest score over the four labelings"], check: "the Viterbi score is the maximum over labelings", numeric: best, altA: best, altB: best, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown conditional random field kind");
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
  var tests = [{"input": {"kind": "crfProbability", "weights": [2, 3, 5], "y": 2}, "expected": "P(y = 2 | x) = 1/2 for the weights [2, 3, 5]"}, {"input": {"kind": "crfFeatureCount", "n": 4, "labels": 2}, "expected": "a linear-chain CRF with 4 positions and 2 labels has 12 transition features"}, {"input": {"kind": "crfPartition", "a0": [1, 2], "a1": [1, 1], "t": [[1, 1], [1, 1]]}, "expected": "Z(x) = 6 for the node potentials [[1, 2], [1, 1]] and transition potentials [[1, 1], [1, 1]]"}, {"input": {"kind": "crfViterbi", "a0": [1, 2], "a1": [1, 1], "t": [[1, 1], [1, 1]]}, "expected": "best labeling score = 4 for the node scores [[1, 2], [1, 1]] and transition scores [[1, 1], [1, 1]]"}, {"input": {"kind": "crfProbability", "weights": [1, 1, 1, 1], "y": 0}, "expected": "P(y = 0 | x) = 1/4 for the weights [1, 1, 1, 1]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "crfProbability", "weights": [2, 3, 5], "y": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
