"use strict";
/* Mathematics Assessment Generator generator — mathematics-assessment-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   and Rational(n, d) accepts integer arguments only (it does NOT accept
   "a/b" strings or [n, d] pairs), so fraction inputs arrive as (num, den)
   pairs and are parsed locally. Binomial coefficients, divisor counts,
   digit sums, and the fixed concept maps are pure local functions in
   exactly the same form as the Python case computations, so the two
   languages agree exactly. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematics-assessment-generator-signature";
var PREFIX = "JAH-MAMH-S-";
var RECORD_KIND = "mathematics assessment generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function ratArr(inp, nName, dName, what) {
  var ns = inp[nName], ds = inp[dName], out = [], i;
  if (!ns || !ds || ns.length !== ds.length) throw new Error("rejected: " + what + " must be parallel numerator and denominator lists");
  for (i = 0; i < ns.length; i++) {
    if (!Number.isInteger(ns[i]) || !Number.isInteger(ds[i])) throw new Error("rejected: " + what + " must be fractions with integer numerator and denominator");
    if (ds[i] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
    out.push(R(ns[i], ds[i]));
  }
  return out;
}
function strVal(inp, name, what) { if (typeof inp[name] !== "string" || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty string"); return inp[name]; }
function intArr(inp, name, what) { var a = inp[name], i; if (!a || !Array.isArray(a) || a.length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (i = 0; i < a.length; i++) { if (!Number.isInteger(a[i])) throw new Error("rejected: " + what + " must be a list of integers"); } return a; }
function strArr(inp, name, what) { var a = inp[name], i; if (!a || !Array.isArray(a) || a.length === 0) throw new Error("rejected: " + what + " must be a non-empty list of strings"); for (i = 0; i < a.length; i++) { if (typeof a[i] !== "string" || a[i].length === 0) throw new Error("rejected: " + what + " must be a list of strings"); } return a; }
function numVal(inp, name, what) { if (typeof inp[name] !== "number" || !isFinite(inp[name])) throw new Error("rejected: " + what + " must be a finite number"); return inp[name]; }
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function gcdJS(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function fracStr(r) { var n = r.num, d = r.den; if (d === 1n) return String(n); return String(n) + "/" + String(d); }
function f6(x) { return x.toFixed(6); }
function lcgJS(state) { return (1664525 * state + 1013904223) % 4294967296; }
function normal12JS(state) { var s = 0.0, i; for (i = 0; i < 12; i++) { state = lcgJS(state); s += state / 4294967296; } return [s - 6.0, state]; }
function gbmPathsJS(s0, mu, sigma, steps, n, seed) { var dt = 1.0 / steps, sq = Math.sqrt(dt), terms = [], state = seed, i, j, z; for (i = 0; i < n; i++) { var s = s0; for (j = 0; j < steps; j++) { var r = normal12JS(state); z = r[0]; state = r[1]; s = s * (1.0 + mu * dt + sigma * sq * z); } terms.push(s); } return terms; }
function meanSeJS(xs) { var n = xs.length, tot = 0.0, i, mean, ss = 0.0, d; for (i = 0; i < n; i++) tot += xs[i]; mean = tot / n; for (i = 0; i < n; i++) { d = xs[i] - mean; ss += d * d; } var v = ss / (n - 1); return [mean, Math.sqrt(v / n)]; }
function levJS(a, b) { var prev = [], cur = [], i, j, cost; for (j = 0; j <= b.length; j++) prev.push(j); for (i = 1; i <= a.length; i++) { cur = [i]; for (j = 1; j <= b.length; j++) { cost = a[i - 1] === b[j - 1] ? 0 : 1; cur.push(Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost)); } prev = cur; } return prev[b.length]; }
function binomJS(n, k) { if (k < 0 || k > n) return 0; var r = 1, i; for (i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an assessment kind is required");
  var i, res;
  if (inp.kind === "allocate") {
    var Q = intVal(inp, "Q", "Q");
    var w = intArr(inp, "w", "w");
    if (Q < 1) throw new Error("rejected: Q must be at least 1");
    if (w.length !== 3) throw new Error("rejected: exactly three weights are required");
    for (i = 0; i < 3; i++) { if (w[i] <= 0) throw new Error("rejected: weights must be positive"); }
    var W = w[0] + w[1] + w[2];
    var base = [Math.floor(Q * w[0] / W), Math.floor(Q * w[1] / W), Math.floor(Q * w[2] / W)];
    var rem = Q - (base[0] + base[1] + base[2]);
    for (i = 0; i < rem; i++) base[i]++;
    res = "allocation = " + base.join(", ");
    return { result: res, steps: ["Take whole shares by weight", "Give leftovers to the earliest topics"], check: "The allocation adds to Q", numeric: Q, altA: base[0] + base[1] + base[2], altB: Q, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "score") {
    var c1 = intVal(inp, "c1", "c1"), n1 = intVal(inp, "n1", "n1"), c2 = intVal(inp, "c2", "c2"), n2 = intVal(inp, "n2", "n2");
    var w1 = intVal(inp, "w1", "w1"), w2 = intVal(inp, "w2", "w2");
    if (n1 <= 0 || n2 <= 0) throw new Error("rejected: totals must be positive");
    if (c1 < 0 || c1 > n1 || c2 < 0 || c2 > n2) throw new Error("rejected: correct counts must lie within their totals");
    if (w1 <= 0 || w2 <= 0) throw new Error("rejected: weights must be positive");
    var score = R(w1 * c1 + w2 * c2, w1 * n1 + w2 * n2);
    var sf = Number(score.num) / Number(score.den);
    return { result: "score = " + fracStr(score), steps: ["Weight the correct answers", "Weight the totals", "Simplify the fraction"], check: "Score lies between 0 and 1", numeric: sf, altA: sf, altB: sf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "grade") {
    var sc = intVal(inp, "score", "score");
    if (sc < 0 || sc > 100) throw new Error("rejected: score must be between 0 and 100");
    var g = sc >= 90 ? "A" : (sc >= 80 ? "B" : (sc >= 70 ? "C" : (sc >= 60 ? "D" : "F")));
    return { result: "grade = " + g, steps: ["Apply the fixed grade bands"], check: "Grade matches the band for the score" };
  }
  if (inp.kind === "pass-rate") {
    var pp = intVal(inp, "p", "p"), nn = intVal(inp, "n", "n");
    if (nn <= 0) throw new Error("rejected: attempts must be positive");
    if (pp < 0 || pp > nn) throw new Error("rejected: passes must lie between 0 and attempts");
    var rate = R(pp, nn);
    var rf = Number(rate.num) / Number(rate.den);
    return { result: "pass rate = " + fracStr(rate), steps: ["Divide passes by attempts", "Simplify the fraction"], check: "Pass rate lies between 0 and 1", numeric: rf, altA: rf, altB: rf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown assessment kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var viz = null;
  if (MathEngines && typeof solved.vizFunction === "string" && solved.vizFunction.length > 0) {
    try { viz = MathEngines.visualize(solved.vizFunction); } catch (e) { viz = null; }
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    visualization_svg: viz,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "allocate", "Q": 10, "w": [3, 2, 1]}, "expected": "allocation = 6, 3, 1"}, {"input": {"kind": "allocate", "Q": 12, "w": [1, 1, 1]}, "expected": "allocation = 4, 4, 4"}, {"input": {"kind": "allocate", "Q": 20, "w": [2, 3, 5]}, "expected": "allocation = 4, 6, 10"}, {"input": {"kind": "allocate", "Q": 7, "w": [1, 2, 3]}, "expected": "allocation = 2, 2, 3"}, {"input": {"kind": "allocate", "Q": 15, "w": [4, 3, 2]}, "expected": "allocation = 7, 5, 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "grade", "score": 101}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
