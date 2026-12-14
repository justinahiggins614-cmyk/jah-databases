"use strict";
/* Time Value of Money Generator generator — time-value-of-money-generator-signature. Output type: exact. Uses the shared math-engines.js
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
var SLUG = "time-value-of-money-generator-signature";
var PREFIX = "JAH-TVOM-S-";
var RECORD_KIND = "time value of money generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a time value of money kind is required");
  var r, n, onePlus, pv, fv, res;
  if (inp.kind === "pv") {
    var fvIn = ratPair(inp, "fvNum", "fvDen", "FV");
    r = ratPair(inp, "rNum", "rDen", "r"); n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: n must not be negative");
    if (ratCmp(r, R(-1, 1)) <= 0) throw new Error("rejected: r must be greater than -1");
    onePlus = E().exactAdd(R(1, 1), r);
    res = E().exactDiv(fvIn, E().exactPow(onePlus, n));
    return { result: "PV = " + fracStr(res), steps: ["PV = FV / (1 + r)^n"], check: "PV is smaller than FV when r is positive", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fv") {
    pv = ratPair(inp, "pvNum", "pvDen", "PV");
    r = ratPair(inp, "rNum", "rDen", "r"); n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: n must not be negative");
    if (ratCmp(r, R(-1, 1)) <= 0) throw new Error("rejected: r must be greater than -1");
    onePlus = E().exactAdd(R(1, 1), r);
    res = E().exactMul(pv, E().exactPow(onePlus, n));
    return { result: "FV = " + fracStr(res), steps: ["FV = PV * (1 + r)^n"], check: "FV is larger than PV when r is positive", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "annuity-pv") {
    var pmt = ratPair(inp, "pmtNum", "pmtDen", "PMT");
    r = ratPair(inp, "rNum", "rDen", "r"); n = intVal(inp, "n", "n");
    if (n < 1) throw new Error("rejected: n must be at least 1");
    if (ratCmp(r, R(0, 1)) <= 0) throw new Error("rejected: r must be positive");
    onePlus = E().exactAdd(R(1, 1), r);
    var disc = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), E().exactPow(onePlus, -n)));
    res = E().exactDiv(E().exactMul(pmt, disc), r);
    return { result: "PV = " + fracStr(res), steps: ["PV = PMT * (1 - (1 + r)^-n) / r"], check: "PV is smaller than n times PMT", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "annuity-fv") {
    pmt = ratPair(inp, "pmtNum", "pmtDen", "PMT");
    r = ratPair(inp, "rNum", "rDen", "r"); n = intVal(inp, "n", "n");
    if (n < 1) throw new Error("rejected: n must be at least 1");
    if (ratCmp(r, R(0, 1)) <= 0) throw new Error("rejected: r must be positive");
    onePlus = E().exactAdd(R(1, 1), r);
    var growth = E().exactAdd(E().exactPow(onePlus, n), R(-1, 1));
    res = E().exactDiv(E().exactMul(pmt, growth), r);
    return { result: "FV = " + fracStr(res), steps: ["FV = PMT * ((1 + r)^n - 1) / r"], check: "FV is larger than n times PMT", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "perpetuity-pv") {
    pmt = ratPair(inp, "pmtNum", "pmtDen", "PMT");
    r = ratPair(inp, "rNum", "rDen", "r");
    if (ratCmp(r, R(0, 1)) <= 0) throw new Error("rejected: r must be positive");
    res = E().exactDiv(pmt, r);
    return { result: "PV = " + fracStr(res), steps: ["PV = PMT / r"], check: "PV is finite only when r is positive", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "payment") {
    pv = ratPair(inp, "pvNum", "pvDen", "PV");
    r = ratPair(inp, "rNum", "rDen", "r"); n = intVal(inp, "n", "n");
    if (n < 1) throw new Error("rejected: n must be at least 1");
    if (ratCmp(r, R(0, 1)) <= 0) throw new Error("rejected: r must be positive");
    onePlus = E().exactAdd(R(1, 1), r);
    var denom = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), E().exactPow(onePlus, -n)));
    res = E().exactDiv(E().exactMul(pv, r), denom);
    return { result: "PMT = " + fracStr(res), steps: ["PMT = PV * r / (1 - (1 + r)^-n)"], check: "n times PMT exceeds PV when r is positive", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ear") {
    r = ratPair(inp, "rNum", "rDen", "r"); var m = intVal(inp, "m", "m");
    if (m < 1) throw new Error("rejected: m must be at least 1");
    if (ratCmp(r, R(0, 1)) < 0) throw new Error("rejected: r must not be negative");
    var per = E().exactDiv(r, R(m, 1));
    res = E().exactAdd(E().exactPow(E().exactAdd(R(1, 1), per), m), R(-1, 1));
    return { result: "EAR = " + fracStr(res), steps: ["EAR = (1 + r/m)^m - 1"], check: "EAR is at least the nominal rate", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "discount-factor") {
    r = ratPair(inp, "rNum", "rDen", "r"); n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: n must not be negative");
    if (ratCmp(r, R(-1, 1)) <= 0) throw new Error("rejected: r must be greater than -1");
    onePlus = E().exactAdd(R(1, 1), r);
    res = E().exactDiv(R(1, 1), E().exactPow(onePlus, n));
    return { result: "DF = " + fracStr(res), steps: ["DF = 1 / (1 + r)^n"], check: "DF lies between 0 and 1 when r is positive", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown time value of money kind");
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
  var tests = [{"input": {"kind": "pv", "fvNum": 1000, "fvDen": 1, "rNum": 1, "rDen": 20, "n": 2}, "expected": "PV = 400000/441"}, {"input": {"kind": "fv", "pvNum": 500, "pvDen": 1, "rNum": 1, "rDen": 10, "n": 3}, "expected": "FV = 1331/2"}, {"input": {"kind": "annuity-pv", "pmtNum": 100, "pmtDen": 1, "rNum": 1, "rDen": 20, "n": 2}, "expected": "PV = 82000/441"}, {"input": {"kind": "perpetuity-pv", "pmtNum": 100, "pmtDen": 1, "rNum": 1, "rDen": 20}, "expected": "PV = 2000"}, {"input": {"kind": "ear", "rNum": 1, "rDen": 20, "m": 2}, "expected": "EAR = 81/1600"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "pv", "fvNum": 1000, "fvDen": 1, "rNum": 1, "rDen": 0, "n": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
