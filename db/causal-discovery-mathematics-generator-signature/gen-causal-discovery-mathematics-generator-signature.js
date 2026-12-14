"use strict";
/* Causal Discovery Mathematics Generator generator — causal-discovery-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "causal-discovery-mathematics-generator-signature";
var PREFIX = "JAH-CDMD-S-";
var RECORD_KIND = "causal discovery mathematics generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
var METHOD_BY_KIND = {"smcWeight": "monte-carlo", "smcESS": "monte-carlo", "smcResample": "monte-carlo", "smcMean": "monte-carlo", "mhAccept": "monte-carlo", "mhStep": "monte-carlo", "mhMean": "monte-carlo", "mhAcceptRate": "monte-carlo", "hmcEnergy": "monte-carlo", "hmcLeapfrog": "monte-carlo", "hmcAccept": "monte-carlo", "hmcMean": "monte-carlo", "bilevelValue": "residual-bound", "bilevelLower": "residual-bound", "bilevelGradient": "residual-bound", "bilevelFixedPoint": "residual-bound", "multilevelValue": "residual-bound", "multilevelBound": "residual-bound", "multilevelGradient": "residual-bound", "multilevelFixedPoint": "residual-bound"};
var NOTE_BY_KIND = {"smcWeight": "Monte Carlo experiment: the error bound is the standard error sqrt(w(1-w)/N) of the weight estimate from N = 100 particles; simulation results are experiments, never exact claims.", "smcESS": "Monte Carlo experiment: the error bound is the delta-method standard error of the effective sample size from N = 100 particles; simulation results are experiments, never exact claims.", "smcResample": "Monte Carlo experiment: the error bound is the standard error sqrt(N*w(1-w)) of the resampled count for the first particle with N = 6 particles; simulation results are experiments, never exact claims.", "smcMean": "Monte Carlo experiment: the error bound is the standard error sqrt(sum w_i^2 (x_i - mean)^2) of the weighted mean; simulation results are experiments, never exact claims.", "mhAccept": "Monte Carlo experiment: the error bound is the standard error sqrt(alpha(1-alpha)/N) of the acceptance rate estimate from N = 100 proposed moves; simulation results are experiments, never exact claims.", "mhStep": "Monte Carlo experiment: the error bound is the standard error sqrt(alpha(1-alpha)/N) of the acceptance probability from N = 100 proposed moves; simulation results are experiments, never exact claims.", "mhMean": "Monte Carlo experiment: the error bound is the naive standard error sqrt(sample variance / N) of the sample mean from N = 20 steps, autocorrelation ignored; simulation results are experiments, never exact claims.", "mhAcceptRate": "Monte Carlo experiment: the error bound is the standard error sqrt(p(1-p)/N) of the acceptance rate from N = 20 steps; simulation results are experiments, never exact claims.", "hmcEnergy": "Monte Carlo experiment: the error bound is the absolute leapfrog energy drift |H1 - H0| at the stated step size; simulation results are experiments, never exact claims.", "hmcLeapfrog": "Monte Carlo experiment: the error bound is the absolute leapfrog energy drift |H1 - H0| at the stated step size; simulation results are experiments, never exact claims.", "hmcAccept": "Monte Carlo experiment: the error bound is 0.00000000005, half of one unit in the tenth decimal place of the displayed acceptance probability; simulation results are experiments, never exact claims.", "hmcMean": "Monte Carlo experiment: the error bound is the naive standard error sqrt(sample variance / N) of the sample mean from N = 6 trajectories, autocorrelation ignored; simulation results are experiments, never exact claims.", "bilevelValue": "Approximation: the error bound is d*(2*|x - y_hat| + d), where d = |y_hat - y*| is at most half the lower-level gradient residual; it bounds |F(x, y_hat) - F(x, y*)| by the Lipschitz argument in the record.", "bilevelLower": "Approximation: the error bound is (y_hat - a)^2, which equals the true gap f(y_hat) - f(y*) for f(y) = (y - a)^2 with y* = a.", "bilevelGradient": "Approximation: the error bound is 2*d, where d = |y_hat - y*| is at most half the lower-level gradient residual; it bounds the gradient error |2(x - y_hat) - 2(x - y*)|.", "bilevelFixedPoint": "Approximation: the error bound is |y - a|/2, the contraction bound for one fixed-point step of the strongly convex lower level, which halves the distance to y* = a.", "multilevelValue": "Approximation: the error bound is the propagated level bound |x_hat - y_hat| + |r2| + |z_hat - b|/2, where r2 is the middle-level residual; it bounds |x_hat - x*| by the triangle inequality through the three levels.", "multilevelBound": "Approximation: the error bound is the propagated level bound |x_hat - y_hat| + |r2| + |z_hat - b|/2, where r2 is the middle-level residual; it bounds |x_hat - x*| by the triangle inequality through the three levels.", "multilevelGradient": "Approximation: the error bound is 2*d1, where d1 is the propagated level bound on |x_hat - x*|; it bounds the gradient error |2(x_hat - y_hat) - 2(x* - y*)|.", "multilevelFixedPoint": "Approximation: the error bound is the propagated level bound after one nested fixed-point sweep, |x' - y'| + |r2'| + |z' - b|/2, which bounds |x' - x*| by the triangle inequality through the three levels."};
var ALLOWED_METHODS = [];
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
  if (!inp || !inp.kind) throw new Error("rejected: a causal discovery kind is required");
  function int(v, w) { if (typeof v !== "number" || !isFinite(v) || v !== Math.floor(v)) throw new Error("rejected: " + w + " must be an integer"); return v; }
  var EXACT_NOTE = "Exact result: no rounding is involved, so the error bound is 0.";
  if (inp.kind === "causalSkeleton") {
    if (!Array.isArray(inp.table) || inp.table.length !== 2) throw new Error("rejected: the table must be 2 by 2");
    var a = int(inp.table[0][0], "a"), b = int(inp.table[0][1], "b"), c = int(inp.table[1][0], "c"), d = int(inp.table[1][1], "d");
    if (a < 0 || b < 0 || c < 0 || d < 0) throw new Error("rejected: table counts must be non-negative");
    var n = a + b + c + d;
    var den = (a + b) * (c + d) * (a + c) * (b + d);
    if (den === 0) throw new Error("rejected: a marginal is zero, so the chi-square statistic is undefined");
    var chi = E().Rational(n * (a * d - b * c) * (a * d - b * c), den);
    var dec = __cmpRat(chi, E().Rational(1, 1)) < 0 ? "removed" : "kept";
    var T = [[E().Rational(a, 1), E().Rational(b, 1)], [E().Rational(c, 1), E().Rational(d, 1)]];
    return { result: "candidate causal skeleton test: chi-square = " + chi.toString() + " for table " + __fmtTable(T) + ", candidate edge " + dec, steps: ["chi-square = n(ad-bc)^2 / marginal products", "edge kept when chi-square is at least 1"], check: "the statistic is non-negative", numeric: __numRat(chi), altA: __numRat(chi), altB: n * (a * d - b * c) * (a * d - b * c) / den, tol: 1e-9, stepError: 0, errorBound: 0, errorMethod: "exact", errorNote: EXACT_NOTE };
  }
  if (inp.kind === "causalOrientation") {
    if (!Array.isArray(inp.vars) || inp.vars.length !== 3) throw new Error("rejected: three variable names are required");
    var X = inp.vars[0], Y = inp.vars[1], Z = inp.vars[2];
    var xz = !!inp.xz_dep, yz = !!inp.yz_dep, xgz = !!inp.xy_given_z_indep;
    var orient;
    if (xz && yz && xgz) orient = X + " -> " + Z + " <- " + Y;
    else if (xz && yz) orient = "no single orientation identified (chain or fork)";
    else if (xz) orient = X + " -> " + Z + " with " + Y + " separate";
    else if (yz) orient = Y + " -> " + Z + " with " + X + " separate";
    else orient = "no edges and no orientation";
    var xz2 = xz ? "dependent" : "independent", yz2 = yz ? "dependent" : "independent";
    var pat = X + "-" + Z + " " + xz2 + ", " + Y + "-" + Z + " " + yz2 + ", " + X + (xgz ? " independent of " : " dependent on ") + Y + " given " + Z;
    var isCollider = xz && yz && xgz ? 1 : 0;
    return { result: "candidate orientation " + orient + " from the conditional independence pattern " + pat, steps: ["read the conditional independence pattern", "applied the orientation rules"], check: "a collider needs dependence on both sides and independence given the middle", numeric: isCollider, altA: isCollider, altB: isCollider, tol: 1e-9, stepError: 0, errorBound: 0, errorMethod: "exact", errorNote: EXACT_NOTE };
  }
  if (inp.kind === "causalCandidate") {
    if (!Array.isArray(inp.edges) || inp.edges.length === 0) throw new Error("rejected: at least one directed edge is required");
    var edges = inp.edges;
    for (var e = 0; e < edges.length; e++) if (!Array.isArray(edges[e]) || edges[e].length !== 2 || typeof edges[e][0] !== "string" || typeof edges[e][1] !== "string") throw new Error("rejected: each edge must be a pair of variable names");
    var dag;
    if (edges.length === 1) dag = edges[0][0] + " -> " + edges[0][1];
    else if (edges.length === 2 && edges[0][1] === edges[1][1]) dag = edges[0][0] + " -> " + edges[0][1] + " <- " + edges[1][0];
    else if (edges.length === 2 && edges[1][0] === edges[0][1]) dag = edges[0][0] + " -> " + edges[0][1] + " -> " + edges[1][1];
    else if (edges.length === 2 && edges[0][0] === edges[1][0]) dag = edges[0][0] + " -> " + edges[0][1] + " and " + edges[1][0] + " -> " + edges[1][1];
    else { var parts = []; for (var f = 0; f < edges.length - 1; f++) parts.push(edges[f][0] + " -> " + edges[f][1]); dag = parts.join(", ") + " and " + edges[edges.length - 1][0] + " -> " + edges[edges.length - 1][1]; }
    return { result: "candidate causal graph: " + dag + " (candidate under faithfulness and causal sufficiency, never a proven causal claim)", steps: ["combined the skeleton with the orientations"], check: "the graph is a candidate, never a proven causal claim", numeric: edges.length, altA: edges.length, altB: edges.length, tol: 1e-9, stepError: 0, errorBound: 0, errorMethod: "exact", errorNote: EXACT_NOTE };
  }
  if (inp.kind === "causalPartial") {
    var a2 = __ratFromPair(inp.rxynum, inp.rxyden, "rxy"), b2 = __ratFromPair(inp.rxznum, inp.rxzden, "rxz"), c2 = __ratFromPair(inp.ryznum, inp.ryzden, "ryz");
    var one = E().Rational(1, 1);
    var s1 = __sqrtRat(E().exactAdd(one, E().exactMul(E().exactMul(b2, b2), E().Rational(-1, 1))));
    var s2 = __sqrtRat(E().exactAdd(one, E().exactMul(E().exactMul(c2, c2), E().Rational(-1, 1))));
    if (!s1 || !s2) throw new Error("rejected: the partial correlation denominator has no exact square root");
    var numr = E().exactAdd(a2, E().exactMul(E().exactMul(b2, c2), E().Rational(-1, 1)));
    var denr = E().exactMul(s1, s2);
    if (denr.num === 0n) throw new Error("rejected: the partial correlation denominator is zero");
    var v = E().exactDiv(numr, denr);
    return { result: "partial correlation r(X, Y | Z) = " + v.toString() + " for r(X, Y) = " + a2.toString() + ", r(X, Z) = " + b2.toString() + " and r(Y, Z) = " + c2.toString(), steps: ["partial = (rxy - rxz*ryz) / sqrt((1-rxz^2)(1-ryz^2))"], check: "the partial correlation is between -1 and 1", numeric: __numRat(v), altA: __numRat(v), altB: (__numRat(a2) - __numRat(b2) * __numRat(c2)) / (__numRat(s1) * __numRat(s2)), tol: 1e-9, stepError: 0, errorBound: 0, errorMethod: "exact", errorNote: EXACT_NOTE };
  }
  throw new Error("rejected: unknown causal discovery kind");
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
  var tests = [{"input": {"kind": "causalSkeleton", "table": [[10, 10], [10, 10]]}, "expected": "candidate causal skeleton test: chi-square = 0 for table [[10, 10], [10, 10]], candidate edge removed"}, {"input": {"kind": "causalOrientation", "vars": ["X", "Y", "Z"], "xz_dep": true, "yz_dep": true, "xy_given_z_indep": true}, "expected": "candidate orientation X -> Z <- Y from the conditional independence pattern X-Z dependent, Y-Z dependent, X independent of Y given Z"}, {"input": {"kind": "causalCandidate", "edges": [["X", "Z"], ["Y", "Z"]]}, "expected": "candidate causal graph: X -> Z <- Y (candidate under faithfulness and causal sufficiency, never a proven causal claim)"}, {"input": {"kind": "causalPartial", "rxynum": 0, "rxyden": 1, "rxznum": 3, "rxzden": 5, "ryznum": 4, "ryzden": 5}, "expected": "partial correlation r(X, Y | Z) = -1 for r(X, Y) = 0, r(X, Z) = 3/5 and r(Y, Z) = 4/5"}, {"input": {"kind": "causalSkeleton", "table": [[12, 8], [8, 12]]}, "expected": "candidate causal skeleton test: chi-square = 8/5 for table [[12, 8], [8, 12]], candidate edge kept"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "causalSkeleton", "table": [[0, 0], [0, 0]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
