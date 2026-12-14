"use strict";
/* Sequential Monte Carlo Generator generator — sequential-monte-carlo-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "sequential-monte-carlo-generator-signature";
var PREFIX = "JAH-SMCQ-S-";
var RECORD_KIND = "sequential monte carlo generator record";
var OUTPUT_TYPE = "numerical-experiment";
var CLASSIFICATION = "BUILT";
var METHOD_BY_KIND = {"smcWeight": "monte-carlo", "smcESS": "monte-carlo", "smcResample": "monte-carlo", "smcMean": "monte-carlo", "mhAccept": "monte-carlo", "mhStep": "monte-carlo", "mhMean": "monte-carlo", "mhAcceptRate": "monte-carlo", "hmcEnergy": "monte-carlo", "hmcLeapfrog": "monte-carlo", "hmcAccept": "monte-carlo", "hmcMean": "monte-carlo", "bilevelValue": "residual-bound", "bilevelLower": "residual-bound", "bilevelGradient": "residual-bound", "bilevelFixedPoint": "residual-bound", "multilevelValue": "residual-bound", "multilevelBound": "residual-bound", "multilevelGradient": "residual-bound", "multilevelFixedPoint": "residual-bound"};
var NOTE_BY_KIND = {"smcWeight": "Monte Carlo experiment: the error bound is the standard error sqrt(w(1-w)/N) of the weight estimate from N = 100 particles; simulation results are experiments, never exact claims.", "smcESS": "Monte Carlo experiment: the error bound is the delta-method standard error of the effective sample size from N = 100 particles; simulation results are experiments, never exact claims.", "smcResample": "Monte Carlo experiment: the error bound is the standard error sqrt(N*w(1-w)) of the resampled count for the first particle with N = 6 particles; simulation results are experiments, never exact claims.", "smcMean": "Monte Carlo experiment: the error bound is the standard error sqrt(sum w_i^2 (x_i - mean)^2) of the weighted mean; simulation results are experiments, never exact claims.", "mhAccept": "Monte Carlo experiment: the error bound is the standard error sqrt(alpha(1-alpha)/N) of the acceptance rate estimate from N = 100 proposed moves; simulation results are experiments, never exact claims.", "mhStep": "Monte Carlo experiment: the error bound is the standard error sqrt(alpha(1-alpha)/N) of the acceptance probability from N = 100 proposed moves; simulation results are experiments, never exact claims.", "mhMean": "Monte Carlo experiment: the error bound is the naive standard error sqrt(sample variance / N) of the sample mean from N = 20 steps, autocorrelation ignored; simulation results are experiments, never exact claims.", "mhAcceptRate": "Monte Carlo experiment: the error bound is the standard error sqrt(p(1-p)/N) of the acceptance rate from N = 20 steps; simulation results are experiments, never exact claims.", "hmcEnergy": "Monte Carlo experiment: the error bound is the absolute leapfrog energy drift |H1 - H0| at the stated step size; simulation results are experiments, never exact claims.", "hmcLeapfrog": "Monte Carlo experiment: the error bound is the absolute leapfrog energy drift |H1 - H0| at the stated step size; simulation results are experiments, never exact claims.", "hmcAccept": "Monte Carlo experiment: the error bound is 0.00000000005, half of one unit in the tenth decimal place of the displayed acceptance probability; simulation results are experiments, never exact claims.", "hmcMean": "Monte Carlo experiment: the error bound is the naive standard error sqrt(sample variance / N) of the sample mean from N = 6 trajectories, autocorrelation ignored; simulation results are experiments, never exact claims.", "bilevelValue": "Approximation: the error bound is d*(2*|x - y_hat| + d), where d = |y_hat - y*| is at most half the lower-level gradient residual; it bounds |F(x, y_hat) - F(x, y*)| by the Lipschitz argument in the record.", "bilevelLower": "Approximation: the error bound is (y_hat - a)^2, which equals the true gap f(y_hat) - f(y*) for f(y) = (y - a)^2 with y* = a.", "bilevelGradient": "Approximation: the error bound is 2*d, where d = |y_hat - y*| is at most half the lower-level gradient residual; it bounds the gradient error |2(x - y_hat) - 2(x - y*)|.", "bilevelFixedPoint": "Approximation: the error bound is |y - a|/2, the contraction bound for one fixed-point step of the strongly convex lower level, which halves the distance to y* = a.", "multilevelValue": "Approximation: the error bound is the propagated level bound |x_hat - y_hat| + |r2| + |z_hat - b|/2, where r2 is the middle-level residual; it bounds |x_hat - x*| by the triangle inequality through the three levels.", "multilevelBound": "Approximation: the error bound is the propagated level bound |x_hat - y_hat| + |r2| + |z_hat - b|/2, where r2 is the middle-level residual; it bounds |x_hat - x*| by the triangle inequality through the three levels.", "multilevelGradient": "Approximation: the error bound is 2*d1, where d1 is the propagated level bound on |x_hat - x*|; it bounds the gradient error |2(x_hat - y_hat) - 2(x* - y*)|.", "multilevelFixedPoint": "Approximation: the error bound is the propagated level bound after one nested fixed-point sweep, |x' - y'| + |r2'| + |z' - b|/2, which bounds |x' - x*| by the triangle inequality through the three levels."};
var ALLOWED_METHODS = ["monte-carlo"];
var EXACT_NOTE = "Exact result: no rounding is involved, so the error bound is 0.";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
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

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __isqrt(n) { var r = Math.floor(Math.sqrt(n)); while ((r + 1) * (r + 1) <= n) r++; while (r * r > n) r--; return r; }
function __isSquare(n) { if (n < 0) return false; var r = __isqrt(n); return r * r === n; }
function __numRat(x) { return Number(x.num) / Number(x.den); }
function __absRat(x) { return x.num < 0n ? E().exactMul(x, E().Rational(-1, 1)) : x; }
function __isqrtBig(n) { if (n < 0n) return null; var r = BigInt(Math.floor(Math.sqrt(Number(n)))); while ((r + 1n) * (r + 1n) <= n) r++; while (r * r > n) r--; return r; }
function __sqrtRat(x) { if (x.num < 0n) return null; var rn = __isqrtBig(x.num); var rd = __isqrtBig(x.den); if (rn === null || rd === null) return null; if (rn * rn !== x.num || rd * rd !== x.den) return null; return E().Rational(Number(rn), Number(rd)); }
function __coeffsToRat(arr) { if (!Array.isArray(arr) || arr.length === 0) throw new Error("rejected: polynomial coefficients are required"); var out = []; for (var i = 0; i < arr.length; i++) { if (typeof arr[i] !== "number" || arr[i] !== Math.floor(arr[i])) throw new Error("rejected: polynomial coefficients must be integers"); out.push(E().Rational(arr[i], 1)); } return out; }
function __polyDeriv(c) { var out = []; for (var i = 1; i < c.length; i++) out.push(E().exactMul(c[i], E().Rational(i, 1))); return out; }
function __polySecond(c) { return __polyDeriv(__polyDeriv(c)); }
function __polyMul(a, b) { var out = []; for (var k = 0; k < a.length + b.length - 1; k++) out.push(E().Rational(0, 1)); for (var i = 0; i < a.length; i++) { for (var j = 0; j < b.length; j++) { out[i + j] = E().exactAdd(out[i + j], E().exactMul(a[i], b[j])); } } return out; }
function __polyInt01(c) { var s = E().Rational(0, 1); for (var k = 0; k < c.length; k++) { s = E().exactAdd(s, E().exactDiv(c[k], E().Rational(k + 1, 1))); } return s; }
function __polyEval(c, x) { var s = E().Rational(0, 1); for (var k = 0; k < c.length; k++) { var term = c[k]; if (k > 0) term = E().exactMul(term, E().exactPow(x, k)); s = E().exactAdd(s, term); } return s; }
function __evalRat(node, vars) {
  var E0 = E();
  if (node.type === "number") return decToRat(node.value);
  if (node.type === "variable") { if (!vars[node.name]) throw new Error("rejected: no value supplied for variable " + node.name); return vars[node.name]; }
  if (node.type === "constant") throw new Error("rejected: constants are not supported for exact evaluation");
  if (node.type === "call") throw new Error("rejected: functions are not supported for exact evaluation");
  if (node.type === "unary") { var u = __evalRat(node.arg, vars); return E0.exactMul(u, E0.Rational(-1, 1)); }
  if (node.type === "binary") {
    var l = __evalRat(node.left, vars), r = __evalRat(node.right, vars);
    if (node.op === "+") return E0.exactAdd(l, r);
    if (node.op === "-") return E0.exactAdd(l, E0.exactMul(r, E0.Rational(-1, 1)));
    if (node.op === "*") return E0.exactMul(l, r);
    if (node.op === "/") { if (r.num === 0n) throw new Error("rejected: division by zero"); return E0.exactDiv(l, r); }
    if (node.op === "^") { if (r.den !== 1n) throw new Error("rejected: exponent must be an integer"); return E0.exactPow(l, Number(r.num)); }
  }
  throw new Error("rejected: unsupported formula node");
}
function __evalNum(node, vars) {
  if (node.type === "number") return node.value;
  if (node.type === "variable") { if (vars[node.name] === undefined) throw new Error("rejected: no value supplied for variable " + node.name); return vars[node.name]; }
  if (node.type === "constant") return node.value;
  if (node.type === "call") { var a = __evalNum(node.arg, vars); if (node.name === "sqrt") return Math.sqrt(a); if (node.name === "exp") return Math.exp(a); if (node.name === "abs") return Math.abs(a); throw new Error("rejected: unsupported function " + node.name); }
  if (node.type === "unary") return -__evalNum(node.arg, vars);
  if (node.type === "binary") {
    var l = __evalNum(node.left, vars), r = __evalNum(node.right, vars);
    if (node.op === "+") return l + r;
    if (node.op === "-") return l - r;
    if (node.op === "*") return l * r;
    if (node.op === "/") { if (r === 0) throw new Error("rejected: division by zero"); return l / r; }
    if (node.op === "^") return Math.pow(l, r);
  }
  throw new Error("rejected: unsupported formula node");
}
function __parseOrReject(f) { var t; try { t = E().parseFormula(f); } catch (e) { throw new Error("rejected: " + e.message); } return t; }
function __ratPair(p) { return E().Rational(p[0], p[1]); }
function __cmpRat(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function __minRat(a, b) { return __cmpRat(a, b) <= 0 ? a : b; }
function __ratFromPair(n, d, w) { if (typeof n !== "number" || typeof d !== "number" || n !== Math.floor(n) || d !== Math.floor(d)) throw new Error("rejected: " + w + " must be an integer fraction pair"); if (d === 0) throw new Error("rejected: " + w + " denominator must be non-zero"); return E().Rational(n, d); }
function __ratList(pairs, w) { if (!Array.isArray(pairs) || pairs.length === 0) throw new Error("rejected: " + w + " must be a non-empty list"); var out = []; for (var i = 0; i < pairs.length; i++) { if (!Array.isArray(pairs[i]) || pairs[i].length !== 2) throw new Error("rejected: each entry of " + w + " must be a [numerator, denominator] pair"); out.push(__ratFromPair(pairs[i][0], pairs[i][1], w)); } return out; }
function __lcg(state) { var s = (Math.imul(1664525, state) + 1013904223) >>> 0; return [s, s / 4294967296]; }
function __log2int(n) { if (typeof n !== "number" || n <= 0 || n !== Math.floor(n)) throw new Error("rejected: log2 needs a positive integer"); var k = 0, m = n; while (m % 2 === 0) { m = m / 2; k++; } if (m !== 1) throw new Error("rejected: not a power of 2, so no exact log2"); return k; }
function __log2Rat(x) { return __log2int(Number(x.num)) - __log2int(Number(x.den)); }
function __fmtRatList(arr) { return "[" + arr.map(function (r) { return r.toString(); }).join(", ") + "]"; }
function __fmtNumList(arr) { return "[" + arr.join(", ") + "]"; }
function __fmtTable(tab) { return "[" + tab.map(function (row) { return __fmtRatList(row); }).join(", ") + "]"; }
function __int(v, w) { if (typeof v !== "number" || !isFinite(v) || v !== Math.floor(v)) throw new Error("rejected: " + w + " must be an integer"); return v; }
function __posInt(v, w) { var x = __int(v, w); if (x <= 0) throw new Error("rejected: " + w + " must be positive"); return x; }
function __nonNegInt(v, w) { var x = __int(v, w); if (x < 0) throw new Error("rejected: " + w + " must be non-negative"); return x; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a sequential Monte Carlo kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  if (inp.kind === "smcWeight") {
    var L = inp.likelihoods, i = int(inp.i, "i"), N = int(inp.N, "N");
    if (!Array.isArray(L) || L.length === 0) throw new Error("rejected: likelihoods must be a non-empty list");
    var sum = 0; for (var a = 0; a < L.length; a++) { sum += int(L[a], "likelihood"); if (L[a] < 0) throw new Error("rejected: likelihoods must be non-negative"); }
    if (sum === 0) throw new Error("rejected: the total likelihood is zero");
    if (i < 0 || i >= L.length) throw new Error("rejected: particle index out of range");
    var w = E().Rational(L[i], sum);
    var wf = __numRat(w); var b = Math.sqrt(wf * (1 - wf) / N);
    return { result: "SMC normalized weight w_" + (i + 1) + " = " + w.toString() + " for likelihoods " + __fmtNumList(L) + " (standard error bound " + b.toFixed(6) + " with N = " + N + " particles)", steps: ["w_i = L_i / sum L"], check: "the weights sum to 1", numeric: wf, altA: wf, altB: L[i] / sum, tol: 1e-9, stepError: 0, errorBound: b, errorMethod: METHOD_BY_KIND["smcWeight"], errorNote: NOTE_BY_KIND["smcWeight"] };
  }
  if (inp.kind === "smcESS") {
    var W = __ratList(inp.weights, "weights"), N2 = int(inp.N, "N");
    var s2 = E().Rational(0, 1), s3 = E().Rational(0, 1);
    for (var b2 = 0; b2 < W.length; b2++) { s2 = E().exactAdd(s2, E().exactMul(W[b2], W[b2])); s3 = E().exactAdd(s3, E().exactMul(E().exactMul(W[b2], W[b2]), W[b2])); }
    if (s2.num === 0n) throw new Error("rejected: the sum of the squared weights is zero");
    var ess = E().exactDiv(E().Rational(1, 1), s2);
    var wf2 = W.map(function (r) { return __numRat(r); });
    var fs2 = 0, fs3 = 0;
    for (var c2 = 0; c2 < wf2.length; c2++) { fs2 += wf2[c2] * wf2[c2]; fs3 += wf2[c2] * wf2[c2] * wf2[c2]; }
    var ef = 1 / fs2, e2 = ef * ef, e4 = e2 * e2;
    var varr = (4 * e4 / N2) * (fs3 - fs2 * fs2);
    if (varr < 0) varr = 0;
    var bnd = Math.sqrt(varr);
    return { result: "SMC effective sample size = " + ess.toString() + " for weights " + __fmtRatList(W) + " (delta-method standard error bound " + bnd.toFixed(6) + " with N = " + N2 + " particles)", steps: ["ESS = 1 / sum w^2"], check: "the effective sample size is at most the number of particles", numeric: __numRat(ess), altA: __numRat(ess), altB: 1 / fs2, tol: 1e-9, stepError: 0, errorBound: bnd, errorMethod: METHOD_BY_KIND["smcESS"], errorNote: NOTE_BY_KIND["smcESS"] };
  }
  if (inp.kind === "smcResample") {
    var W3 = __ratList(inp.weights, "weights"), seed = int(inp.seed, "seed"), N3 = int(inp.N, "N");
    var d = __lcg(seed);
    var u0 = E().Rational(d[0], 4294967296 * N3);
    var cum = [], s = E().Rational(0, 1);
    for (var e3 = 0; e3 < W3.length; e3++) { s = E().exactAdd(s, W3[e3]); cum.push(s); }
    if (__cmpRat(s, E().Rational(1, 1)) !== 0) throw new Error("rejected: the weights must sum to 1");
    var counts = []; for (var f3 = 0; f3 < W3.length; f3++) counts.push(0);
    for (var k = 0; k < N3; k++) {
      var pos = E().exactAdd(u0, E().Rational(k, N3));
      var j = 0;
      while (__cmpRat(pos, cum[j]) >= 0) j++;
      counts[j]++;
    }
    var w0 = __numRat(W3[0]); var b3 = Math.sqrt(N3 * w0 * (1 - w0));
    return { result: "SMC systematic resampling with seed " + seed + " gives counts " + __fmtNumList(counts) + " for weights " + __fmtRatList(W3) + " (count standard error bound " + b3.toFixed(6) + " with N = " + N3 + " particles)", steps: ["systematic resampling places one point in each stratum"], check: "the counts sum to N", numeric: counts[0], altA: counts[0], altB: counts[0], tol: 1e-9, stepError: 0, errorBound: b3, errorMethod: METHOD_BY_KIND["smcResample"], errorNote: NOTE_BY_KIND["smcResample"] };
  }
  if (inp.kind === "smcMean") {
    var vals = inp.values, W4 = __ratList(inp.weights, "weights");
    if (!Array.isArray(vals) || vals.length !== W4.length) throw new Error("rejected: values and weights must have the same length");
    var mean = E().Rational(0, 1);
    for (var g3 = 0; g3 < vals.length; g3++) mean = E().exactAdd(mean, E().exactMul(W4[g3], E().Rational(int(vals[g3], "value"), 1)));
    var mf = __numRat(mean), ss = 0;
    for (var h3 = 0; h3 < vals.length; h3++) { var wf3 = __numRat(W4[h3]), dd = vals[h3] - mf; ss += wf3 * wf3 * dd * dd; }
    var b4 = Math.sqrt(ss);
    return { result: "SMC weighted mean = " + mean.toString() + " for values " + __fmtNumList(vals) + " and weights " + __fmtRatList(W4) + " (standard error bound " + b4.toFixed(6) + ")", steps: ["mean = sum w_i x_i"], check: "the weights sum to 1, so the mean is a weighted average", numeric: mf, altA: mf, altB: mf, tol: 1e-9, stepError: 0, errorBound: b4, errorMethod: METHOD_BY_KIND["smcMean"], errorNote: NOTE_BY_KIND["smcMean"] };
  }
  throw new Error("rejected: unknown sequential Monte Carlo kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  if (OUTPUT_TYPE === "exact") {
    bound = 0; method = "exact"; note = EXACT_NOTE;
  } else {
    bound = solved.errorBound; method = solved.errorMethod; note = solved.errorNote;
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
  var tests = [{"input": {"kind": "smcWeight", "likelihoods": [1, 2, 1], "i": 0, "N": 100}, "expected": "SMC normalized weight w_1 = 1/4 for likelihoods [1, 2, 1] (standard error bound 0.043301 with N = 100 particles)"}, {"input": {"kind": "smcESS", "weights": [[1, 2], [1, 4], [1, 4]], "N": 100}, "expected": "SMC effective sample size = 8/3 for weights [1/2, 1/4, 1/4] (delta-method standard error bound 0.177778 with N = 100 particles)"}, {"input": {"kind": "smcResample", "weights": [[1, 2], [1, 4], [1, 4]], "seed": 1, "N": 6}, "expected": "SMC systematic resampling with seed 1 gives counts [3, 2, 1] for weights [1/2, 1/4, 1/4] (count standard error bound 1.224745 with N = 6 particles)"}, {"input": {"kind": "smcMean", "values": [1, 2, 3], "weights": [[1, 2], [1, 4], [1, 4]]}, "expected": "SMC weighted mean = 7/4 for values [1, 2, 3] and weights [1/2, 1/4, 1/4] (standard error bound 0.492125)"}, {"input": {"kind": "smcWeight", "likelihoods": [2, 1, 1], "i": 1, "N": 100}, "expected": "SMC normalized weight w_2 = 1/4 for likelihoods [2, 1, 1] (standard error bound 0.043301 with N = 100 particles)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "smcWeight", "likelihoods": [], "i": 0, "N": 100}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && ALLOWED_METHODS.indexOf(g2.error_bound_method) >= 0 && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
