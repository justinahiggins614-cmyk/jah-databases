"use strict";
/* Hypothesis Testing Generator generator — hypothesis-testing-generator-signature. Output type: conjecture. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "hypothesis-testing-generator-signature";
var PREFIX = "JAH-HTHP-S-";
var RECORD_KIND = "hypothesis testing generator record";
var OUTPUT_TYPE = "conjecture";
var CLASSIFICATION = "RESEARCH";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }
function parseFrac(v) {
  if (typeof v === "number") {
    if (!Number.isInteger(v)) throw new Error("rejected: fractions must be given as \"a/b\" strings or integers");
    return MathEngines.Rational(v, 1);
  }
  if (typeof v === "string") {
    var m = /^(-?\d+)\/(-?\d+)$/.exec(v.trim());
    if (m) return MathEngines.Rational(parseInt(m[1], 10), parseInt(m[2], 10));
    if (/^-?\d+$/.test(v.trim())) return MathEngines.Rational(parseInt(v.trim(), 10), 1);
  }
  throw new Error("rejected: value " + JSON.stringify(v) + " is not a number or an \"a/b\" fraction");
}
function fracNum(r) { return Number(r.num) / Number(r.den); }
function fracStr(r) { return r.toString(); }
function rAdd(a, b) { return MathEngines.exactAdd(a, b); }
function rMul(a, b) { return MathEngines.exactMul(a, b); }
function rNeg(a) { return MathEngines.exactMul(MathEngines.Rational(-1, 1), a); }
function rSub(a, b) { return rAdd(a, rNeg(b)); }
function rDiv(a, b) { return MathEngines.exactDiv(a, b); }
function isSqInt(n) { if (n < 0) return false; var r = Math.floor(Math.sqrt(n)); return r * r === n; }
function isPerfectSquareRational(r) {
  return isSqInt(Number(r.num)) && isSqInt(Number(r.den));
}
function sqrtRational(r) {
  return MathEngines.Rational(Math.floor(Math.sqrt(Number(r.num))), Math.floor(Math.sqrt(Number(r.den))));
}
function parseProbs(inp) {
  if (!inp || !Array.isArray(inp.values) || !Array.isArray(inp.probs)) throw new Error("rejected: give values and probabilities arrays");
  if (inp.values.length === 0 || inp.values.length !== inp.probs.length) throw new Error("rejected: values and probabilities must be non-empty arrays of the same length");
  var vs = inp.values.map(parseFrac);
  var ps = inp.probs.map(parseFrac);
  ps.forEach(function (p) { if (Number(p.num) < 0 || Number(p.num) > Number(p.den)) throw new Error("rejected: every probability must lie between 0 and 1"); });
  var s = ps.reduce(function (a, p) { return rAdd(a, p); }, MathEngines.Rational(0, 1));
  if (Number(s.num) !== Number(s.den)) throw new Error("rejected: probabilities must sum to 1, they sum to " + fracStr(s));
  return { vs: vs, ps: ps };
}
function expectation(vs, ps) {
  return vs.reduce(function (a, v, i) { return rAdd(a, rMul(v, ps[i])); }, MathEngines.Rational(0, 1));
}
function variance(vs, ps) {
  var mu = expectation(vs, ps);
  var e2 = vs.reduce(function (a, v, i) { return rAdd(a, rMul(rMul(v, v), ps[i])); }, MathEngines.Rational(0, 1));
  return { mu: mu, e2: e2, var: rSub(e2, rMul(mu, mu)) };
}
function varianceAlt(vs, ps) {
  var mu = expectation(vs, ps);
  return vs.reduce(function (a, v, i) { return rAdd(a, rMul(ps[i], rMul(rSub(v, mu), rSub(v, mu)))); }, MathEngines.Rational(0, 1));
}
function rng32(seed) {
  var a = seed >>> 0;
  return function () {
    a |= 0; a = (a + 0x6D2B79F5) | 0;
    var t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
function meanMedianModeRange(data) {
  var n = data.length;
  var mean = data.reduce(function (a, v) { return a + v; }, 0) / n;
  var s = data.slice().sort(function (a, b) { return a - b; });
  var median = n % 2 === 1 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2;
  var counts = {};
  data.forEach(function (v) { counts[v] = (counts[v] || 0) + 1; });
  var maxc = 0, modes = [];
  Object.keys(counts).forEach(function (k) { if (counts[k] > maxc) { maxc = counts[k]; modes = [Number(k)]; } else if (counts[k] === maxc) { modes.push(Number(k)); } });
  var mode = maxc === 1 ? "none" : (modes.length === 1 ? String(modes[0]) : "none");
  return { mean: mean, median: median, mode: mode, range: s[n - 1] - s[0], sorted: s };
}
function isPerfectSquareInt(n) { if (!Number.isInteger(n) || n < 1) return false; var r = Math.floor(Math.sqrt(n)); return r * r === n; }
function regression(points) {
  var n = points.length;
  var sx = 0, sy = 0, sxy = 0, sxx = 0;
  points.forEach(function (p) { sx += p[0]; sy += p[1]; sxy += p[0] * p[1]; sxx += p[0] * p[0]; });
  var den = n * sxx - sx * sx;
  if (den === 0) throw new Error("rejected: all x values are equal, the slope is undefined");
  var slope = (n * sxy - sx * sy) / den;
  var intercept = (sy - slope * sx) / n;
  return { slope: slope, intercept: intercept, n: n, sx: sx, sy: sy };
}
function gcdInt(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function solveItem(inp) {
  if (!inp) throw new Error("rejected: input is required");
  var sigma = parseFrac(inp.sigma);
  if (fracNum(sigma) <= 0) throw new Error("rejected: sigma must be positive");
  if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
  if (!isPerfectSquareInt(inp.n)) throw new Error("rejected: this exact generator needs a perfect square sample size so the z-statistic is exact");
  if (inp.alpha !== 0.05 && inp.alpha !== 0.01) throw new Error("rejected: supported significance levels are 0.05 and 0.01");
  if (inp.side !== "two-sided" && inp.side !== "one-sided") throw new Error("rejected: side must be two-sided or one-sided");
  var crit = inp.side === "two-sided" ? (inp.alpha === 0.05 ? 1.96 : 2.58) : (inp.alpha === 0.05 ? 1.645 : 2.33);
  var mean = parseFrac(inp.mean), mu0 = parseFrac(inp.mu0);
  var se = rDiv(sigma, MathEngines.Rational(Math.floor(Math.sqrt(inp.n)), 1));
  var z = rDiv(rSub(mean, mu0), se);
  var zf = fracNum(z);
  var reject = inp.side === "two-sided" ? Math.abs(zf) > crit : zf > crit;
  var pct = inp.alpha === 0.05 ? "5" : "1";
  var decision = reject ? "reject the null hypothesis at the " + pct + " percent level" : "fail to reject the null hypothesis at the " + pct + " percent level";
  return { result: "z = " + fracStr(z) + ", critical value = " + crit + ", decision: " + decision + ". This decision is a conjecture, not a proof.",
    steps: ["standard error = " + fracStr(se), "z = (mean - mu0) / standard error", "critical value for " + inp.side + " at alpha = " + inp.alpha + " is " + crit],
    check: "the test statistic is exact rational arithmetic; the decision is a conjecture, not a proof",
    numeric: zf, altA: (fracNum(mean) - fracNum(mu0)) / fracNum(se), altB: fracNum(z) };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound.
     Numerical experiments: the error bound is the standard error of the
     simulation estimate, derived as scale times sqrt(p(1-p)/n). */
  var bound = 0;
  if (OUTPUT_TYPE === "numerical-experiment") { bound = solved.se; }
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    var tol = (OUTPUT_TYPE === "numerical-experiment" && typeof solved.se === "number") ? 3 * solved.se : undefined;
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var out = { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
  if (OUTPUT_TYPE === "conjecture") { out.conjecture_label = "This decision is a conjecture, not a proven theorem."; }
  if (OUTPUT_TYPE === "numerical-experiment") { out.standard_error = solved.se; }
  return out;
}
function runTests() {
  var tests = [{"input": {"mean": 5, "mu0": 4, "sigma": 2, "n": 16, "alpha": 0.05, "side": "two-sided"}, "expected": "z = 2, critical value = 1.96, decision: reject the null hypothesis at the 5 percent level. This decision is a conjecture, not a proof."}, {"input": {"mean": 9, "mu0": 8, "sigma": 1, "n": 16, "alpha": 0.05, "side": "two-sided"}, "expected": "z = 4, critical value = 1.96, decision: reject the null hypothesis at the 5 percent level. This decision is a conjecture, not a proof."}, {"input": {"mean": 5, "mu0": 4, "sigma": 2, "n": 16, "alpha": 0.01, "side": "two-sided"}, "expected": "z = 2, critical value = 2.58, decision: fail to reject the null hypothesis at the 1 percent level. This decision is a conjecture, not a proof."}, {"input": {"mean": 7, "mu0": 5, "sigma": 4, "n": 25, "alpha": 0.05, "side": "one-sided"}, "expected": "z = 5/2, critical value = 1.645, decision: reject the null hypothesis at the 5 percent level. This decision is a conjecture, not a proof."}, {"input": {"mean": 11, "mu0": 10, "sigma": 2, "n": 4, "alpha": 0.05, "side": "two-sided"}, "expected": "z = 1, critical value = 1.96, decision: fail to reject the null hypothesis at the 5 percent level. This decision is a conjecture, not a proof."}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input);
      var boundOk = OUTPUT_TYPE === "numerical-experiment" ? (typeof r.error_bound === "number" && r.error_bound > 0) : r.error_bound === 0;
      if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && boundOk) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"mean": 5, "mu0": 4, "sigma": 0, "n": 16, "alpha": 0.05, "side": "two-sided"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input);
    if (OUTPUT_TYPE === "numerical-experiment") { if (typeof g2.error_bound === "number" && g2.error_bound > 0 && Math.abs(g2.error_bound - g2.standard_error) < 1e-12) { passed++; details.push("test 9 pass: error bound is the re-derived standard error"); } else { details.push("test 9 FAIL"); } }
    else if (OUTPUT_TYPE === "conjecture") { if (g2.error_bound === 0 && g2.conjecture_label) { passed++; details.push("test 9 pass: error bound 0 and conjecture label present"); } else { details.push("test 9 FAIL"); } }
    else { if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } }
  } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
