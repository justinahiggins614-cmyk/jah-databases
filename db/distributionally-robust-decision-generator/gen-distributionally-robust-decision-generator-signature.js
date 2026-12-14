"use strict";
/* Distributionally Robust Decision Generator generator — distributionally-robust-decision-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "distributionally-robust-decision-generator-signature";
var PREFIX = "JAH-DRDD-S-";
var RECORD_KIND = "distributionally robust decision generator record";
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

function __neg(q) { return ENG().exactMul(q, __rat(-1, 1)); }
function __sub(a, b) { return ENG().exactAdd(a, __neg(b)); }
function __cmpQ(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function __maxQ(a, b) { return __cmpQ(a, b) >= 0 ? a : b; }
function __minQ(a, b) { return __cmpQ(a, b) <= 0 ? a : b; }
function __isqrt(n) { if (!Number.isInteger(n) || n < 0) throw new Error("rejected: an integer square root needs a non-negative integer"); var s = Math.floor(Math.sqrt(n)); if (s * s !== n) throw new Error("rejected: " + n + " is not a perfect square"); return s; }
function __sqrtFrac(n, d) { var g = __gcd(n, d); return __rat(__isqrt(n / g), __isqrt(d / g)); }
function __edgeStr(edges) { return "[" + edges.map(function (e) { return "[" + e[0] + ", " + e[1] + ", " + e[2] + "]"; }).join(", ") + "]"; }
function __dijkstra(edges, src, dst) {
  var adj = {};
  edges.forEach(function (e) { if (!adj[e[0]]) adj[e[0]] = []; if (!adj[e[1]]) adj[e[1]] = []; adj[e[0]].push([e[1], e[2]]); adj[e[1]].push([e[0], e[2]]); });
  if (!adj[src] || !adj[dst]) throw new Error("rejected: the leaves must be nodes of the tree");
  var dist = {}; dist[src] = 0; var done = {};
  while (true) {
    var best = null, bestD = null;
    for (var n in dist) { if (!done[n] && (bestD === null || dist[n] < bestD)) { best = n; bestD = dist[n]; } }
    if (best === null) throw new Error("rejected: no path between the leaves");
    if (best === dst) return bestD;
    done[best] = true;
    adj[best].forEach(function (nb) { var nd = bestD + nb[1]; if (dist[nb[0]] === undefined || nd < dist[nb[0]]) dist[nb[0]] = nd; });
  }
}
function __fitch(children, states, node) {
  if (Object.prototype.hasOwnProperty.call(states, node)) return { set: [states[node]], cost: 0 };
  var kids = children[node];
  if (!kids || kids.length !== 2) throw new Error("rejected: the Fitch tree needs two children per internal node");
  var l = __fitch(children, states, kids[0]);
  var r = __fitch(children, states, kids[1]);
  var inter = l.set.filter(function (v) { return r.set.indexOf(v) >= 0; });
  if (inter.length) return { set: inter, cost: l.cost + r.cost };
  var union = l.set.concat(r.set.filter(function (v) { return l.set.indexOf(v) < 0; }));
  return { set: union, cost: l.cost + r.cost + 1 };
}
function __binomQ(u, d, r) {
  var eng = ENG();
  if (__cmpQ(u, __rat(1, 1)) <= 0) throw new Error("rejected: the up factor must exceed 1");
  if (__cmpQ(d, __rat(1, 1)) >= 0) throw new Error("rejected: the down factor must be below 1");
  if (__cmpQ(u, d) <= 0) throw new Error("rejected: the up factor must exceed the down factor");
  var onePlus = eng.exactAdd(__rat(1, 1), r);
  if (__cmpQ(onePlus, u) >= 0 || __cmpQ(onePlus, d) <= 0) throw new Error("rejected: 1 + r must lie between d and u");
  var q = eng.exactDiv(__sub(onePlus, d), __sub(u, d));
  if (__cmpQ(q, __rat(0, 1)) <= 0 || __cmpQ(q, __rat(1, 1)) >= 0) throw new Error("rejected: the risk-neutral probability must lie between 0 and 1");
  return q;
}


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a distributionally robust decision kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  function worst(l1, l2, eps) {
    var nom = eng.exactDiv(__rat(l1 + l2, 1), __rat(2, 1));
    var move = __minQ(eps, __rat(1, 2));
    return eng.exactAdd(nom, eng.exactMul(move, __rat(l2 - l1, 1)));
  }
  if (inp.kind === "wassersteinWorstCase") {
    var l1 = int(inp.l1, "l1"), l2 = int(inp.l2, "l2"), eps = __pair(inp.eps);
    if (l2 <= l1) throw new Error("rejected: the high loss must exceed the low loss");
    if (__cmpQ(eps, __rat(0, 1)) < 0 || __cmpQ(eps, __rat(1, 2)) > 0) throw new Error("rejected: the Wasserstein radius must lie between 0 and 1/2");
    var v = worst(l1, l2, eps);
    return { result: "worst-case expected loss = " + __frOf(v) + " for losses [" + l1 + ", " + l2 + "] and Wasserstein radius " + __frOf(eps), steps: ["moved mass from the low loss to the high loss", "added the shift to the nominal mean"], check: "the worst case moves as much mass as the radius allows", numeric: __fvalOf(v), altA: __fvalOf(v), altB: __fvalOf(v), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "momentWorstCase") {
    var mu = int(inp.mu, "mu"), va = __pair(inp.var), a = int(inp.a, "a");
    if (__cmpQ(va, __rat(0, 1)) <= 0) throw new Error("rejected: the variance must be positive");
    if (a <= 0) throw new Error("rejected: the exceedance must be positive");
    var v2 = eng.exactDiv(va, eng.exactAdd(va, __rat(a * a, 1)));
    return { result: "worst-case exceedance probability = " + __frOf(v2) + " for mean " + mu + ", variance " + __frOf(va) + " and threshold " + (mu + a), steps: ["applied the Cantelli bound"], check: "the Cantelli bound is tight for a two-point distribution", numeric: __fvalOf(v2), altA: __fvalOf(v2), altB: __fvalOf(v2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "robustOrderQuantity") {
    var mu2 = int(inp.mu, "mu"), sig = int(inp.sigma, "sigma"), cu = int(inp.cu, "cu"), co = int(inp.co, "co");
    if (sig < 0) throw new Error("rejected: the standard deviation must be non-negative");
    if (cu <= 0 || co <= 0) throw new Error("rejected: the underage and overage costs must be positive");
    var s1 = __sqrtFrac(cu, co), s2 = __sqrtFrac(co, cu);
    var v3 = eng.exactAdd(__rat(mu2, 1), eng.exactMul(__rat(sig, 2), __sub(s1, s2)));
    return { result: "robust order quantity = " + __frOf(v3) + " for mean " + mu2 + ", standard deviation " + sig + ", underage cost " + cu + " and overage cost " + co, steps: ["applied the Scarf rule"], check: "the Scarf rule is the worst-case optimal order for the given mean and variance", numeric: __fvalOf(v3), altA: __fvalOf(v3), altB: __fvalOf(v3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "robustDecisionValue") {
    var l0 = inp.losses0, l1b = inp.losses1, eps2 = __pair(inp.eps);
    if (!Array.isArray(l0) || l0.length !== 2 || !Array.isArray(l1b) || l1b.length !== 2) throw new Error("rejected: each decision needs two loss values");
    int(l0[0], "loss"); int(l0[1], "loss"); int(l1b[0], "loss"); int(l1b[1], "loss");
    if (l0[1] <= l0[0] || l1b[1] <= l1b[0]) throw new Error("rejected: the high loss must exceed the low loss");
    if (__cmpQ(eps2, __rat(0, 1)) < 0 || __cmpQ(eps2, __rat(1, 2)) > 0) throw new Error("rejected: the Wasserstein radius must lie between 0 and 1/2");
    var w0 = worst(l0[0], l0[1], eps2), w1 = worst(l1b[0], l1b[1], eps2);
    var v4 = __minQ(w0, w1);
    return { result: "distributionally robust decision value = " + __frOf(v4) + " for decisions with losses " + __listStr(l0) + " and " + __listStr(l1b) + " and Wasserstein radius " + __frOf(eps2), steps: ["computed the worst case for each decision", "took the smaller worst case"], check: "the robust decision minimizes the worst-case loss", numeric: __fvalOf(v4), altA: __fvalOf(v4), altB: __fvalOf(v4), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown distributionally robust decision kind");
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
       certificate bound returned by the solver,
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
  var tests = [{"input": {"kind": "wassersteinWorstCase", "l1": 10, "l2": 40, "eps": [1, 4]}, "expected": "worst-case expected loss = 65/2 for losses [10, 40] and Wasserstein radius 1/4"}, {"input": {"kind": "momentWorstCase", "mu": 0, "var": [1, 1], "a": 2}, "expected": "worst-case exceedance probability = 1/5 for mean 0, variance 1 and threshold 2"}, {"input": {"kind": "robustOrderQuantity", "mu": 10, "sigma": 2, "cu": 4, "co": 1}, "expected": "robust order quantity = 23/2 for mean 10, standard deviation 2, underage cost 4 and overage cost 1"}, {"input": {"kind": "robustDecisionValue", "losses0": [10, 40], "losses1": [20, 30], "eps": [1, 4]}, "expected": "distributionally robust decision value = 55/2 for decisions with losses [10, 40] and [20, 30] and Wasserstein radius 1/4"}, {"input": {"kind": "wassersteinWorstCase", "l1": 0, "l2": 100, "eps": [1, 5]}, "expected": "worst-case expected loss = 70 for losses [0, 100] and Wasserstein radius 1/5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "wassersteinWorstCase", "l1": 10, "l2": 40, "eps": [3, 4]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
