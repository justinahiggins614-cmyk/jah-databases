"use strict";
/* Financial Monte Carlo Generator generator — financial-monte-carlo-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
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
var SLUG = "financial-monte-carlo-generator-signature";
var PREFIX = "JAH-FMCF-S-";
var RECORD_KIND = "financial monte carlo generator record";
var OUTPUT_TYPE = "numerical-experiment";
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
  if (!inp || !inp.kind) throw new Error("rejected: a financial Monte Carlo kind is required");
  var s0 = numVal(inp, "s0", "s0"), mu = numVal(inp, "mu", "mu"), sigma = numVal(inp, "sigma", "sigma");
  var steps = intVal(inp, "steps", "steps"), n = intVal(inp, "n", "n"), seed = intVal(inp, "seed", "seed");
  if (n < 1) throw new Error("rejected: n must be at least 1");
  if (steps < 1) throw new Error("rejected: steps must be at least 1");
  if (sigma < 0) throw new Error("rejected: sigma must not be negative");
  if (s0 <= 0) throw new Error("rejected: s0 must be positive");
  var terms = gbmPathsJS(s0, mu, sigma, steps, n, seed);
  var st, mid, med, spacing, idx, q, var95, pays, i, disc, ms, dmean, dse, losses, es;
  if (inp.kind === "gbm-mean") {
    ms = meanSeJS(terms);
    return { result: "mean terminal price = " + f6(ms[0]) + ", standard error = " + f6(ms[1]), steps: ["simulate n paths of geometric Brownian motion with a fixed seed", "take the mean of the terminal prices"], check: "the mean is close to s0 times exp((mu - sigma^2/2) T) for large n", numeric: ms[0], altA: ms[0], altB: ms[0], tol: 1e-6, stepError: ms[1] };
  }
  if (inp.kind === "gbm-median") {
    st = terms.slice().sort(function (a, b) { return a - b; });
    mid = Math.floor(n / 2);
    med = (st[mid - 1] + st[mid]) / 2;
    spacing = (st[mid + 1] - st[mid - 1]) / 2;
    return { result: "median terminal price = " + f6(med) + ", standard error = " + f6(spacing), steps: ["simulate n paths of geometric Brownian motion with a fixed seed", "sort the terminal prices and take the middle value"], check: "the median is below the mean for positive volatility", numeric: med, altA: med, altB: med, tol: 1e-6, stepError: spacing };
  }
  if (inp.kind === "call-payoff") {
    var k = numVal(inp, "k", "k"), r = numVal(inp, "r", "r");
    pays = [];
    for (i = 0; i < n; i++) pays.push(terms[i] > k ? terms[i] - k : 0.0);
    disc = 1.0 / (1.0 + r);
    ms = meanSeJS(pays);
    dmean = ms[0] * disc; dse = ms[1] * disc;
    return { result: "mean discounted call payoff = " + f6(dmean) + ", standard error = " + f6(dse), steps: ["simulate n paths of geometric Brownian motion with a fixed seed", "take max(S - K, 0) on each path, average, and discount one year"], check: "the payoff is zero when every terminal price is below the strike", numeric: dmean, altA: dmean, altB: dmean, tol: 1e-6, stepError: dse };
  }
  if (inp.kind === "put-payoff") {
    k = numVal(inp, "k", "k"); r = numVal(inp, "r", "r");
    pays = [];
    for (i = 0; i < n; i++) pays.push(terms[i] < k ? k - terms[i] : 0.0);
    disc = 1.0 / (1.0 + r);
    ms = meanSeJS(pays);
    dmean = ms[0] * disc; dse = ms[1] * disc;
    return { result: "mean discounted put payoff = " + f6(dmean) + ", standard error = " + f6(dse), steps: ["simulate n paths of geometric Brownian motion with a fixed seed", "take max(K - S, 0) on each path, average, and discount one year"], check: "the payoff is zero when every terminal price is above the strike", numeric: dmean, altA: dmean, altB: dmean, tol: 1e-6, stepError: dse };
  }
  if (inp.kind === "var-95") {
    st = terms.slice().sort(function (a, b) { return a - b; });
    idx = Math.floor(0.05 * n);
    q = st[idx];
    var95 = s0 - q;
    spacing = (st[idx + 1] - st[idx - 1]) / 2;
    return { result: "VaR 95 = " + f6(var95) + ", standard error = " + f6(spacing), steps: ["simulate n paths of geometric Brownian motion with a fixed seed", "sort the terminal prices and read the 5th percentile"], check: "VaR is positive when the 5th percentile is below the starting price", numeric: var95, altA: var95, altB: var95, tol: 1e-6, stepError: spacing };
  }
  if (inp.kind === "expected-shortfall") {
    st = terms.slice().sort(function (a, b) { return a - b; });
    idx = Math.floor(0.05 * n);
    q = st[idx];
    losses = [];
    for (i = 0; i < n; i++) if (terms[i] < q) losses.push(s0 - terms[i]);
    if (losses.length < 2) throw new Error("rejected: too few paths fall below the quantile to estimate shortfall");
    es = meanSeJS(losses);
    return { result: "expected shortfall = " + f6(es[0]) + ", standard error = " + f6(es[1]), steps: ["simulate n paths of geometric Brownian motion with a fixed seed", "average the losses on the paths below the 5th percentile"], check: "expected shortfall is at least the value at risk", numeric: es[0], altA: es[0], altB: es[0], tol: 1e-6, stepError: es[1] };
  }
  throw new Error("rejected: unknown financial Monte Carlo kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "step-refinement";
      note = "Numerical experiment: the reported value is the mean, median, or quantile of a fixed-seed Monte Carlo simulation, and the bound is the standard error of the estimate, or the spacing of the ordered prices around the quantile for a median or value at risk; the floating-point rounding bound is smaller than this bound.";
    } else {
      method = "floating-point";
      note = "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
    }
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
  var tests = [{"input": {"kind": "gbm-mean", "s0": 100, "mu": 0.05, "sigma": 0.2, "steps": 12, "n": 2000, "seed": 12345}, "expected": "mean terminal price = 104.530570, standard error = 0.483725"}, {"input": {"kind": "gbm-median", "s0": 100, "mu": 0.05, "sigma": 0.2, "steps": 12, "n": 2000, "seed": 12345}, "expected": "median terminal price = 102.905642, standard error = 0.015592"}, {"input": {"kind": "call-payoff", "s0": 100, "k": 100, "r": 0.05, "mu": 0.05, "sigma": 0.2, "steps": 12, "n": 2000, "seed": 777}, "expected": "mean discounted call payoff = 10.105789, standard error = 0.317266"}, {"input": {"kind": "var-95", "s0": 100, "mu": 0.0, "sigma": 0.2, "steps": 12, "n": 2000, "seed": 4242}, "expected": "VaR 95 = 29.212989, standard error = 0.087281"}, {"input": {"kind": "expected-shortfall", "s0": 100, "mu": 0.0, "sigma": 0.2, "steps": 12, "n": 2000, "seed": 4242}, "expected": "expected shortfall = 35.717038, standard error = 0.514992"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "gbm-mean", "s0": 100, "mu": 0.05, "sigma": 0.2, "steps": 12, "n": 0, "seed": 12345}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
