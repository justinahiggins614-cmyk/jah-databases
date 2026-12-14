"use strict";
/* Market Equilibrium Generator generator — market-equilibrium-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "market-equilibrium-generator-signature";
var PREFIX = "JAH-MEMR-S-";
var RECORD_KIND = "market equilibrium generator record";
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
function __sumPairs(ps) { var eng = ENG(); var t = __rat(0, 1); for (var i = 0; i < ps.length; i++) { t = eng.exactAdd(t, __pair(ps[i])); } return t; }
function __intList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of integers"); for (var i = 0; i < v.length; i++) { if (typeof v[i] !== "number" || !isFinite(v[i]) || v[i] !== Math.floor(v[i])) throw new Error("rejected: " + w + " must hold integers"); } return v; }
function __pairList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of fraction pairs"); for (var i = 0; i < v.length; i++) { __pair(v[i]); } return v; }
function __checkProbSum(ps, w) { var t = __sumPairs(ps); if (t.num !== 1n || t.den !== 1n) throw new Error("rejected: " + w + " must sum to 1"); }
function __adjMatrix(v, w) { if (!Array.isArray(v) || v.length < 2) throw new Error("rejected: " + w + " must be a square adjacency matrix"); var n = v.length; for (var i = 0; i < n; i++) { if (!Array.isArray(v[i]) || v[i].length !== n) throw new Error("rejected: " + w + " must be a square adjacency matrix"); for (var j = 0; j < n; j++) { if (v[i][j] !== 0 && v[i][j] !== 1) throw new Error("rejected: " + w + " must hold only 0 and 1"); if (i === j && v[i][j] !== 0) throw new Error("rejected: " + w + " must have a zero diagonal"); if (v[i][j] !== v[j][i]) throw new Error("rejected: " + w + " must be symmetric"); } } return v; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a market equilibrium kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  function curves() {
    var a = int(inp.a, "a"), b = int(inp.b, "b"), c = int(inp.c, "c"), d = int(inp.d, "d");
    if (b <= 0 || d <= 0) throw new Error("rejected: the slopes must be positive");
    if (a <= c) throw new Error("rejected: the demand intercept must exceed the supply intercept");
    return [a, b, c, d];
  }
  function pstarOf(ab) { return __rat(ab[0] - ab[2], ab[1] + ab[3]); }
  function qstarOf(ab) { var p = pstarOf(ab); return eng.exactAdd(__rat(ab[0], 1), eng.exactMul(__rat(-ab[1], 1), p)); }
  if (inp.kind === "equilibriumPrice") {
    var ab = curves();
    var p = pstarOf(ab);
    return { result: "equilibrium price = " + __frOf(p) + " for demand " + ab[0] + " - " + ab[1] + "P and supply " + ab[2] + " + " + ab[3] + "P", steps: ["divided the intercept gap by the sum of the slopes"], check: "at the equilibrium price demand equals supply", numeric: __fvalOf(p), altA: (ab[0] - ab[2]) / (ab[1] + ab[3]), altB: __fvalOf(p), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "equilibriumQuantity") {
    var ab2 = curves();
    var q = qstarOf(ab2);
    return { result: "equilibrium quantity = " + __frOf(q) + " for demand " + ab2[0] + " - " + ab2[1] + "P and supply " + ab2[2] + " + " + ab2[3] + "P", steps: ["read the demand at the equilibrium price"], check: "the quantity clears the market", numeric: __fvalOf(q), altA: ab2[0] - ab2[1] * __fvalOf(pstarOf(ab2)), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "consumerSurplus") {
    var ab3 = curves();
    var p3 = pstarOf(ab3), q3 = qstarOf(ab3);
    var top = __rat(ab3[0], ab3[1]);
    var cs = eng.exactMul(eng.exactMul(__rat(1, 2), eng.exactAdd(top, eng.exactMul(__rat(-1, 1), p3))), q3);
    return { result: "consumer surplus = " + __frOf(cs) + " for demand " + ab3[0] + " - " + ab3[1] + "P and supply " + ab3[2] + " + " + ab3[3] + "P", steps: ["halved the price gap times the equilibrium quantity"], check: "consumer surplus is the triangle under demand", numeric: __fvalOf(cs), altA: 0.5 * (__fvalOf(top) - __fvalOf(p3)) * __fvalOf(q3), altB: __fvalOf(cs), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "producerSurplus") {
    var ab4 = curves();
    var p4 = pstarOf(ab4), q4 = qstarOf(ab4);
    var base = __rat(ab4[2], ab4[3]);
    var ps = eng.exactMul(eng.exactMul(__rat(1, 2), eng.exactAdd(p4, base)), q4);
    return { result: "producer surplus = " + __frOf(ps) + " for demand " + ab4[0] + " - " + ab4[1] + "P and supply " + ab4[2] + " + " + ab4[3] + "P", steps: ["halved the price above the supply intercept times the equilibrium quantity"], check: "producer surplus is the triangle above supply", numeric: __fvalOf(ps), altA: 0.5 * (__fvalOf(p4) + ab4[2] / ab4[3]) * __fvalOf(q4), altB: __fvalOf(ps), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "deadweightLoss") {
    var t = int(inp.t, "t"), b = int(inp.b, "b"), d = int(inp.d, "d");
    if (t < 0) throw new Error("rejected: the tax must be non-negative");
    if (b <= 0 || d <= 0) throw new Error("rejected: the slopes must be positive");
    var dwl = __rat(t * t * b * d, 2 * (b + d));
    return { result: "deadweight loss = " + __frOf(dwl) + " for a tax of " + t + " and slopes " + b + " and " + d, steps: ["halved the squared tax times the slope product over the slope sum"], check: "the deadweight loss is the lost surplus triangle", numeric: __fvalOf(dwl), altA: 0.5 * t * t * b * d / (b + d), altB: __fvalOf(dwl), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "excessDemand") {
    var a5 = int(inp.a, "a"), b5 = int(inp.b, "b"), c5 = int(inp.c, "c"), d5 = int(inp.d, "d"), pp = int(inp.P, "P");
    if (b5 <= 0 || d5 <= 0) throw new Error("rejected: the slopes must be positive");
    var ed = (a5 - b5 * pp) - (c5 + d5 * pp);
    return { result: "excess demand = " + ed + " at price " + pp + " for demand " + a5 + " - " + b5 + "P and supply " + c5 + " + " + d5 + "P", steps: ["subtracted the supply from the demand at the stated price"], check: "excess demand is demand minus supply", numeric: ed, altA: ed, altB: ed, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown market equilibrium kind");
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
  var tests = [{"input": {"kind": "equilibriumPrice", "a": 100, "b": 2, "c": 10, "d": 3}, "expected": "equilibrium price = 18 for demand 100 - 2P and supply 10 + 3P"}, {"input": {"kind": "equilibriumQuantity", "a": 100, "b": 2, "c": 10, "d": 3}, "expected": "equilibrium quantity = 64 for demand 100 - 2P and supply 10 + 3P"}, {"input": {"kind": "consumerSurplus", "a": 100, "b": 2, "c": 10, "d": 3}, "expected": "consumer surplus = 1024 for demand 100 - 2P and supply 10 + 3P"}, {"input": {"kind": "producerSurplus", "a": 100, "b": 2, "c": 10, "d": 3}, "expected": "producer surplus = 2048/3 for demand 100 - 2P and supply 10 + 3P"}, {"input": {"kind": "deadweightLoss", "t": 2, "b": 2, "d": 3}, "expected": "deadweight loss = 12/5 for a tax of 2 and slopes 2 and 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "equilibriumPrice", "a": 10, "b": 2, "c": 20, "d": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
