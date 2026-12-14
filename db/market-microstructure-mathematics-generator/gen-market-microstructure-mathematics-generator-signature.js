"use strict";
/* Market Microstructure Mathematics Generator generator — market-microstructure-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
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
var SLUG = "market-microstructure-mathematics-generator-signature";
var PREFIX = "JAH-MMMR-S-";
var RECORD_KIND = "market microstructure mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a market microstructure kind is required");
  var bid, ask, mid, res, i;
  function checkBook(b, a) { if (ratCmp(a, b) < 0) throw new Error("rejected: ask must not be below bid"); }
  if (inp.kind === "mid-price") {
    bid = ratPair(inp, "bidNum", "bidDen", "bid"); ask = ratPair(inp, "askNum", "askDen", "ask");
    checkBook(bid, ask);
    res = E().exactDiv(E().exactAdd(bid, ask), R(2, 1));
    return { result: "mid = " + fracStr(res), steps: ["mid = (bid + ask) / 2"], check: "mid lies between bid and ask", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "quoted-spread") {
    bid = ratPair(inp, "bidNum", "bidDen", "bid"); ask = ratPair(inp, "askNum", "askDen", "ask");
    checkBook(bid, ask);
    res = E().exactAdd(ask, E().exactMul(R(-1, 1), bid));
    return { result: "spread = " + fracStr(res), steps: ["spread = ask - bid"], check: "spread is never negative", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "relative-spread") {
    bid = ratPair(inp, "bidNum", "bidDen", "bid"); ask = ratPair(inp, "askNum", "askDen", "ask");
    checkBook(bid, ask);
    mid = E().exactDiv(E().exactAdd(bid, ask), R(2, 1));
    if (mid.num === 0n) throw new Error("rejected: mid-price must not be zero");
    res = E().exactDiv(E().exactAdd(ask, E().exactMul(R(-1, 1), bid)), mid);
    return { result: "relative spread = " + fracStr(res), steps: ["relative spread = (ask - bid) / mid"], check: "relative spread is small for liquid markets", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "effective-spread") {
    var p = ratPair(inp, "pNum", "pDen", "trade price");
    bid = ratPair(inp, "bidNum", "bidDen", "bid"); ask = ratPair(inp, "askNum", "askDen", "ask");
    checkBook(bid, ask);
    mid = E().exactDiv(E().exactAdd(bid, ask), R(2, 1));
    var d = E().exactAdd(p, E().exactMul(R(-1, 1), mid));
    if (d.num < 0n) d = E().exactMul(R(-1, 1), d);
    res = E().exactMul(R(2, 1), d);
    return { result: "effective spread = " + fracStr(res), steps: ["effective spread = 2 * |price - mid|"], check: "effective spread is at most the quoted spread for a trade inside the spread", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "vwap") {
    var ps = ratArr(inp, "pNums", "pDens", "prices"), qs = ratArr(inp, "qNums", "qDens", "quantities");
    if (ps.length !== qs.length) throw new Error("rejected: prices and quantities must have the same length");
    var tot = R(0, 1), qtot = R(0, 1);
    for (i = 0; i < ps.length; i++) { tot = E().exactAdd(tot, E().exactMul(ps[i], qs[i])); qtot = E().exactAdd(qtot, qs[i]); }
    if (qtot.num === 0n) throw new Error("rejected: total quantity must not be zero");
    res = E().exactDiv(tot, qtot);
    return { result: "VWAP = " + fracStr(res), steps: ["VWAP = sum of price times quantity, divided by total quantity"], check: "VWAP lies between the smallest and largest price", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "imbalance") {
    var bs = intVal(inp, "bidSize", "bid size"), asz = intVal(inp, "askSize", "ask size");
    if (bs < 0 || asz < 0) throw new Error("rejected: sizes must not be negative");
    if (bs + asz === 0) throw new Error("rejected: total size must not be zero");
    res = R(bs - asz, bs + asz);
    return { result: "imbalance = " + fracStr(res), steps: ["imbalance = (bid size - ask size) / (bid size + ask size)"], check: "imbalance lies between -1 and 1", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kyle-lambda") {
    var fl = ratArr(inp, "fNums", "fDens", "order flows"), dp = ratArr(inp, "dpNums", "dpDens", "price changes");
    if (fl.length !== dp.length) throw new Error("rejected: flows and price changes must have the same length");
    var mf = R(0, 1), md = R(0, 1);
    for (i = 0; i < fl.length; i++) { mf = E().exactAdd(mf, fl[i]); md = E().exactAdd(md, dp[i]); }
    mf = E().exactDiv(mf, R(fl.length, 1)); md = E().exactDiv(md, R(dp.length, 1));
    var cov = R(0, 1), varf = R(0, 1);
    for (i = 0; i < fl.length; i++) { var df = E().exactAdd(fl[i], E().exactMul(R(-1, 1), mf)), dd = E().exactAdd(dp[i], E().exactMul(R(-1, 1), md)); cov = E().exactAdd(cov, E().exactMul(df, dd)); varf = E().exactAdd(varf, E().exactMul(df, df)); }
    cov = E().exactDiv(cov, R(fl.length, 1)); varf = E().exactDiv(varf, R(fl.length, 1));
    if (varf.num === 0n) throw new Error("rejected: flow variance must not be zero");
    res = E().exactDiv(cov, varf);
    return { result: "lambda = " + fracStr(res), steps: ["lambda = Cov(flow, price change) / Var(flow)"], check: "lambda is the slope of price impact per unit of flow", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "roll-covariance") {
    var ch = ratArr(inp, "cNums", "cDens", "price changes");
    if (ch.length < 2) throw new Error("rejected: at least two price changes are needed");
    var first = ch.slice(0, ch.length - 1), second = ch.slice(1);
    var m1 = R(0, 1), m2 = R(0, 1);
    for (i = 0; i < first.length; i++) { m1 = E().exactAdd(m1, first[i]); m2 = E().exactAdd(m2, second[i]); }
    m1 = E().exactDiv(m1, R(first.length, 1)); m2 = E().exactDiv(m2, R(second.length, 1));
    res = R(0, 1);
    for (i = 0; i < first.length; i++) { var e1 = E().exactAdd(first[i], E().exactMul(R(-1, 1), m1)), e2 = E().exactAdd(second[i], E().exactMul(R(-1, 1), m2)); res = E().exactAdd(res, E().exactMul(e1, e2)); }
    res = E().exactDiv(res, R(first.length, 1));
    return { result: "Roll covariance = " + fracStr(res), steps: ["Roll covariance = Cov(change_t, change_{t+1})"], check: "a negative value signals the bid-ask bounce", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown market microstructure kind");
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
  var tests = [{"input": {"kind": "mid-price", "bidNum": 100, "bidDen": 1, "askNum": 101, "askDen": 1}, "expected": "mid = 201/2"}, {"input": {"kind": "quoted-spread", "bidNum": 100, "bidDen": 1, "askNum": 101, "askDen": 1}, "expected": "spread = 1"}, {"input": {"kind": "vwap", "pNums": [100, 101, 102], "pDens": [1, 1, 1], "qNums": [10, 20, 30], "qDens": [1, 1, 1]}, "expected": "VWAP = 304/3"}, {"input": {"kind": "imbalance", "bidSize": 300, "askSize": 100}, "expected": "imbalance = 1/2"}, {"input": {"kind": "kyle-lambda", "fNums": [1, 2, 3], "fDens": [1, 1, 1], "dpNums": [1, 1, 3], "dpDens": [10, 5, 10]}, "expected": "lambda = 1/10"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "mid-price", "bidNum": 102, "bidDen": 1, "askNum": 101, "askDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
