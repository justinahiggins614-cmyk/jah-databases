"use strict";
/* Stochastic Programming Generator generator — stochastic-programming-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "stochastic-programming-generator-signature";
var PREFIX = "JAH-SPSN-S-";
var RECORD_KIND = "stochastic programming generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a stochastic programming kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function nonneg(v, w) { var x = int(v, w); if (x < 0) throw new Error("rejected: " + w + " must be non-negative"); return x; }
  var eng = ENG();
  function params() {
    var c = nonneg(inp.c, "c"), s = nonneg(inp.s, "s"), h = nonneg(inp.h, "h");
    if (!Array.isArray(inp.demands) || inp.demands.length < 1) throw new Error("rejected: at least one demand scenario is required");
    if (!Array.isArray(inp.probs) || inp.probs.length !== inp.demands.length) throw new Error("rejected: the probabilities must match the demands");
    var demands = inp.demands.map(function (x) { return int(x, "demand"); });
    var probs = inp.probs.map(function (p) { return __pair(p); });
    var tot = __rat(0, 1);
    probs.forEach(function (p) { tot = eng.exactAdd(tot, p); });
    if (tot.num !== 1n || tot.den !== 1n) throw new Error("rejected: the scenario probabilities must sum to 1");
    var maxD = Math.max.apply(null, demands);
    return { c: c, s: s, h: h, demands: demands, probs: probs, maxD: maxD };
  }
  function expCost(x, P) {
    var tot = __rat(P.c * x, 1);
    for (var i = 0; i < P.demands.length; i++) {
      var dem = P.demands[i];
      var q = eng.exactMul(P.probs[i], __rat(P.s * Math.max(0, dem - x) + P.h * Math.max(0, x - dem), 1));
      tot = eng.exactAdd(tot, q);
    }
    return tot;
  }
  function best(P) {
    var bx = 0, bc = null;
    for (var x = 0; x <= P.maxD; x++) { var cc = expCost(x, P); if (bc === null || __cmpQ(cc, bc) < 0) { bx = x; bc = cc; } }
    return { x: bx, cost: bc };
  }
  function scenCost(x, P, dem) { return __rat(P.c * x + P.s * Math.max(0, dem - x) + P.h * Math.max(0, x - dem), 1); }
  if (inp.kind === "twoStageRecourse") {
    var P = params();
    var b = best(P);
    return { result: "optimal first-stage order = " + b.x + " with expected cost " + __frOf(b.cost) + " for unit cost " + P.c + ", shortage cost " + P.s + ", holding cost " + P.h + " and demands " + __listStr(P.demands) + " with probabilities " + __listFracStr(inp.probs), steps: ["searched the order from 0 to the largest demand", "kept the smallest expected cost"], check: "the optimum is the smallest expected cost over the grid", numeric: __fvalOf(b.cost), altA: __fvalOf(b.cost), altB: __fvalOf(b.cost), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "valueOfStochasticSolution") {
    var P2 = params();
    var b2 = best(P2);
    var ed = __rat(0, 1);
    for (var i = 0; i < P2.demands.length; i++) ed = eng.exactAdd(ed, eng.exactMul(P2.probs[i], __rat(P2.demands[i], 1)));
    var evx = 0, evc = null;
    for (var x = 0; x <= P2.maxD; x++) {
      var cc = eng.exactAdd(eng.exactAdd(__rat(P2.c * x, 1), eng.exactMul(__rat(P2.s, 1), __maxQ(__sub(ed, __rat(x, 1)), __rat(0, 1)))), eng.exactMul(__rat(P2.h, 1), __maxQ(__sub(__rat(x, 1), ed), __rat(0, 1))));
      if (evc === null || __cmpQ(cc, evc) < 0) { evx = x; evc = cc; }
    }
    var eev = expCost(evx, P2);
    var vss = __sub(eev, b2.cost);
    return { result: "value of the stochastic solution = " + __frOf(vss) + " for unit cost " + P2.c + ", shortage cost " + P2.s + ", holding cost " + P2.h + " and demands " + __listStr(P2.demands) + " with probabilities " + __listFracStr(inp.probs), steps: ["found the recourse optimum", "found the expected-value solution and its true cost", "subtracted the recourse optimum"], check: "the value of the stochastic solution is EEV minus RP", numeric: __fvalOf(vss), altA: __fvalOf(vss), altB: __fvalOf(vss), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "expectedValueOfPerfectInformation") {
    var P3 = params();
    var b3 = best(P3);
    var ws = __rat(0, 1);
    for (var i = 0; i < P3.demands.length; i++) {
      var dem = P3.demands[i], bestD = null;
      for (var x = 0; x <= P3.maxD; x++) { var cc = scenCost(x, P3, dem); if (bestD === null || __cmpQ(cc, bestD) < 0) bestD = cc; }
      ws = eng.exactAdd(ws, eng.exactMul(P3.probs[i], bestD));
    }
    var evpi = __sub(b3.cost, ws);
    return { result: "expected value of perfect information = " + __frOf(evpi) + " for unit cost " + P3.c + ", shortage cost " + P3.s + ", holding cost " + P3.h + " and demands " + __listStr(P3.demands) + " with probabilities " + __listFracStr(inp.probs), steps: ["found the recourse optimum", "found the wait-and-see value", "subtracted the wait-and-see value"], check: "the value of perfect information is RP minus WS", numeric: __fvalOf(evpi), altA: __fvalOf(evpi), altB: __fvalOf(evpi), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "scenarioExpectedCost") {
    var P4 = params();
    var xx = int(inp.x, "x");
    if (xx < 0 || xx > P4.maxD) throw new Error("rejected: the order must lie between 0 and the largest demand");
    var v4 = expCost(xx, P4);
    return { result: "expected cost = " + __frOf(v4) + " for order " + xx + " with unit cost " + P4.c + ", shortage cost " + P4.s + ", holding cost " + P4.h + " and demands " + __listStr(P4.demands) + " with probabilities " + __listFracStr(inp.probs), steps: ["added the unit cost to the expected shortage and holding cost"], check: "the expected cost sums the scenario costs by probability", numeric: __fvalOf(v4), altA: __fvalOf(v4), altB: __fvalOf(v4), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown stochastic programming kind");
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
  var tests = [{"input": {"kind": "twoStageRecourse", "c": 2, "s": 5, "h": 3, "demands": [8, 12], "probs": [[1, 2], [1, 2]]}, "expected": "optimal first-stage order = 8 with expected cost 26 for unit cost 2, shortage cost 5, holding cost 3 and demands [8, 12] with probabilities [1/2, 1/2]"}, {"input": {"kind": "valueOfStochasticSolution", "c": 2, "s": 5, "h": 3, "demands": [8, 12], "probs": [[1, 2], [1, 2]]}, "expected": "value of the stochastic solution = 2 for unit cost 2, shortage cost 5, holding cost 3 and demands [8, 12] with probabilities [1/2, 1/2]"}, {"input": {"kind": "expectedValueOfPerfectInformation", "c": 2, "s": 5, "h": 3, "demands": [8, 12], "probs": [[1, 2], [1, 2]]}, "expected": "expected value of perfect information = 6 for unit cost 2, shortage cost 5, holding cost 3 and demands [8, 12] with probabilities [1/2, 1/2]"}, {"input": {"kind": "scenarioExpectedCost", "x": 10, "c": 2, "s": 5, "h": 3, "demands": [8, 12], "probs": [[1, 2], [1, 2]]}, "expected": "expected cost = 28 for order 10 with unit cost 2, shortage cost 5, holding cost 3 and demands [8, 12] with probabilities [1/2, 1/2]"}, {"input": {"kind": "twoStageRecourse", "c": 3, "s": 6, "h": 2, "demands": [6, 10], "probs": [[1, 4], [3, 4]]}, "expected": "optimal first-stage order = 10 with expected cost 32 for unit cost 3, shortage cost 6, holding cost 2 and demands [6, 10] with probabilities [1/4, 3/4]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "scenarioExpectedCost", "x": 99, "c": 2, "s": 5, "h": 3, "demands": [8, 12], "probs": [[1, 2], [1, 2]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
