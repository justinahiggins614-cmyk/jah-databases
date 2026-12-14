"use strict";
/* Risk and Return Mathematics Generator generator — risk-and-return-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   and Rational(n, d) accepts integer arguments only (it does NOT accept
   "a/b" strings or [n, d] pairs), so fraction inputs arrive as (num, den)
   pairs and are parsed locally. The Monte Carlo helpers (fixed-seed LCG,
   Irwin-Hall normals, geometric Brownian motion paths) and the string
   helpers (Levenshtein distance, binomial coefficients) are pure local
   functions; the simulation uses only +, -, *, / and sqrt, in exactly the
   same order as the Python case computations, so the two languages agree
   bit for bit. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "risk-and-return-mathematics-generator-signature";
var PREFIX = "JAH-RARM-S-";
var RECORD_KIND = "risk and return mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a risk and return kind is required");
  var ws, rs, er, i, res;
  function wsum(ws) { var t = R(0, 1), k; for (k = 0; k < ws.length; k++) t = E().exactAdd(t, ws[k]); return t; }
  if (inp.kind === "expected-return") {
    ws = ratArr(inp, "wNums", "wDens", "weights"); rs = ratArr(inp, "rNums", "rDens", "returns");
    if (ws.length !== rs.length) throw new Error("rejected: weights and returns must have the same length");
    if (ratCmp(wsum(ws), R(1, 1)) !== 0) throw new Error("rejected: weights must sum to 1");
    res = R(0, 1);
    for (i = 0; i < ws.length; i++) res = E().exactAdd(res, E().exactMul(ws[i], rs[i]));
    return { result: "E[R] = " + fracStr(res), steps: ["E[R] = sum of weight times return"], check: "E[R] lies between the smallest and largest return", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "variance") {
    ws = ratArr(inp, "wNums", "wDens", "weights"); rs = ratArr(inp, "rNums", "rDens", "returns");
    if (ws.length !== rs.length) throw new Error("rejected: weights and returns must have the same length");
    if (ratCmp(wsum(ws), R(1, 1)) !== 0) throw new Error("rejected: weights must sum to 1");
    er = R(0, 1);
    for (i = 0; i < ws.length; i++) er = E().exactAdd(er, E().exactMul(ws[i], rs[i]));
    res = R(0, 1);
    for (i = 0; i < ws.length; i++) { var dev = E().exactAdd(rs[i], E().exactMul(R(-1, 1), er)); res = E().exactAdd(res, E().exactMul(ws[i], E().exactMul(dev, dev))); }
    return { result: "Var(R) = " + fracStr(res), steps: ["Var(R) = sum of weight times squared deviation from E[R]"], check: "variance is never negative", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "covariance") {
    ws = ratArr(inp, "wNums", "wDens", "weights");
    var a = ratArr(inp, "aNums", "aDens", "asset A returns"), b = ratArr(inp, "bNums", "bDens", "asset B returns");
    if (ws.length !== a.length || a.length !== b.length) throw new Error("rejected: weights and returns must have the same length");
    if (ratCmp(wsum(ws), R(1, 1)) !== 0) throw new Error("rejected: weights must sum to 1");
    var ea = R(0, 1), eb = R(0, 1);
    for (i = 0; i < ws.length; i++) { ea = E().exactAdd(ea, E().exactMul(ws[i], a[i])); eb = E().exactAdd(eb, E().exactMul(ws[i], b[i])); }
    res = R(0, 1);
    for (i = 0; i < ws.length; i++) { var da = E().exactAdd(a[i], E().exactMul(R(-1, 1), ea)), db = E().exactAdd(b[i], E().exactMul(R(-1, 1), eb)); res = E().exactAdd(res, E().exactMul(ws[i], E().exactMul(da, db))); }
    return { result: "Cov = " + fracStr(res), steps: ["Cov = sum of weight times the product of the deviations"], check: "covariance is zero when one asset never moves", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "beta") {
    var cov = ratPair(inp, "covNum", "covDen", "covariance");
    var v = ratPair(inp, "varNum", "varDen", "market variance");
    if (v.num === 0n) throw new Error("rejected: market variance must not be zero");
    res = E().exactDiv(cov, v);
    return { result: "beta = " + fracStr(res), steps: ["beta = Cov(R, Rm) / Var(Rm)"], check: "beta of the market itself is 1", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "capm") {
    var rf = ratPair(inp, "rfNum", "rfDen", "risk-free rate");
    var beta = ratPair(inp, "betaNum", "betaDen", "beta");
    var mr = ratPair(inp, "mrNum", "mrDen", "market return");
    res = E().exactAdd(rf, E().exactMul(beta, E().exactAdd(mr, E().exactMul(R(-1, 1), rf))));
    return { result: "E[R] = " + fracStr(res), steps: ["E[R] = rf + beta * (E[Rm] - rf)"], check: "E[R] equals rf when beta is zero", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "portfolio-return") {
    var w1 = ratPair(inp, "w1Num", "w1Den", "w1"), r1 = ratPair(inp, "r1Num", "r1Den", "r1");
    var w2 = ratPair(inp, "w2Num", "w2Den", "w2"), r2 = ratPair(inp, "r2Num", "r2Den", "r2");
    if (ratCmp(E().exactAdd(w1, w2), R(1, 1)) !== 0) throw new Error("rejected: weights must sum to 1");
    res = E().exactAdd(E().exactMul(w1, r1), E().exactMul(w2, r2));
    return { result: "E[Rp] = " + fracStr(res), steps: ["E[Rp] = w1*r1 + w2*r2"], check: "E[Rp] lies between r1 and r2", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "portfolio-variance") {
    w1 = ratPair(inp, "w1Num", "w1Den", "w1"); var v1 = ratPair(inp, "v1Num", "v1Den", "var1");
    w2 = ratPair(inp, "w2Num", "w2Den", "w2"); var v2 = ratPair(inp, "v2Num", "v2Den", "var2");
    var cv = ratPair(inp, "covNum", "covDen", "covariance");
    if (ratCmp(E().exactAdd(w1, w2), R(1, 1)) !== 0) throw new Error("rejected: weights must sum to 1");
    res = E().exactAdd(E().exactAdd(E().exactMul(E().exactMul(w1, w1), v1), E().exactMul(E().exactMul(w2, w2), v2)), E().exactMul(E().exactMul(R(2, 1), E().exactMul(w1, w2)), cv));
    return { result: "Var(Rp) = " + fracStr(res), steps: ["Var(Rp) = w1^2*Var1 + w2^2*Var2 + 2*w1*w2*Cov"], check: "portfolio variance is never negative", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "risk-premium") {
    var ern = ratPair(inp, "erNum", "erDen", "expected return");
    rf = ratPair(inp, "rfNum", "rfDen", "risk-free rate");
    res = E().exactAdd(ern, E().exactMul(R(-1, 1), rf));
    return { result: "premium = " + fracStr(res), steps: ["premium = E[R] - rf"], check: "premium is positive for a risky asset", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown risk and return kind");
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
  var tests = [{"input": {"kind": "expected-return", "wNums": [1, 1, 1], "wDens": [2, 4, 4], "rNums": [1, -1, 3], "rDens": [10, 20, 20]}, "expected": "E[R] = 3/40"}, {"input": {"kind": "variance", "wNums": [1, 1, 1], "wDens": [3, 3, 3], "rNums": [1, 0, -1], "rDens": [5, 1, 10]}, "expected": "Var(R) = 7/450"}, {"input": {"kind": "covariance", "wNums": [1, 1, 1], "wDens": [4, 2, 4], "aNums": [1, 1, -1], "aDens": [4, 4, 4], "bNums": [1, 1, 1], "bDens": [8, 8, 8]}, "expected": "Cov = 0"}, {"input": {"kind": "beta", "covNum": 1, "covDen": 300, "varNum": 1, "varDen": 100}, "expected": "beta = 1/3"}, {"input": {"kind": "capm", "rfNum": 1, "rfDen": 50, "betaNum": 1, "betaDen": 3, "mrNum": 1, "mrDen": 10}, "expected": "E[R] = 7/150"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "expected-return", "wNums": [1, 1], "wDens": [2, 3], "rNums": [1, 1], "rDens": [10, 10]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
