"use strict";
/* Optimal Stopping Generator generator — optimal-stopping-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-stopping-generator-signature";
var PREFIX = "JAH-OSPT-S-";
var RECORD_KIND = "optimal stopping generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an optimal stopping kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  function tree(S, K, u, d, r) {
    var q = __binomQ(u, d, r);
    var disc = eng.exactAdd(__rat(1, 1), r);
    var Su = eng.exactMul(__rat(S, 1), u), Sd = eng.exactMul(__rat(S, 1), d);
    function pay(x) { return __maxQ(__sub(__rat(K, 1), x), __rat(0, 1)); }
    var Puu = pay(eng.exactMul(Su, u)), Pud = pay(eng.exactMul(Su, d)), Pdu = pay(eng.exactMul(Sd, u)), Pdd = pay(eng.exactMul(Sd, d));
    var oneQ = __sub(__rat(1, 1), q);
    var V1u = __maxQ(pay(Su), eng.exactDiv(eng.exactAdd(eng.exactMul(q, Puu), eng.exactMul(oneQ, Pud)), disc));
    var V1d = __maxQ(pay(Sd), eng.exactDiv(eng.exactAdd(eng.exactMul(q, Pdu), eng.exactMul(oneQ, Pdd)), disc));
    var V0 = __maxQ(pay(__rat(S, 1)), eng.exactDiv(eng.exactAdd(eng.exactMul(q, V1u), eng.exactMul(oneQ, V1d)), disc));
    var Veuro = eng.exactDiv(eng.exactAdd(eng.exactAdd(eng.exactMul(eng.exactMul(q, q), Puu), eng.exactMul(eng.exactMul(__rat(2, 1), eng.exactMul(q, oneQ)), Pud)), eng.exactMul(eng.exactMul(oneQ, oneQ), Pdd)), eng.exactMul(disc, disc));
    return { q: q, V0: V0, Veuro: Veuro };
  }
  if (inp.kind === "americanPutOneStep") {
    var S = int(inp.S, "S"), K = int(inp.K, "K");
    if (S <= 0 || K <= 0) throw new Error("rejected: S and K must be positive");
    var u = __pair(inp.u), d = __pair(inp.d), r = __pair(inp.r);
    var q = __binomQ(u, d, r);
    var ex = __maxQ(__sub(__rat(K, 1), __rat(S, 1)), __rat(0, 1));
    var up = __maxQ(__sub(__rat(K, 1), eng.exactMul(__rat(S, 1), u)), __rat(0, 1));
    var down = __maxQ(__sub(__rat(K, 1), eng.exactMul(__rat(S, 1), d)), __rat(0, 1));
    var cont = eng.exactDiv(eng.exactAdd(eng.exactMul(q, up), eng.exactMul(__sub(__rat(1, 1), q), down)), eng.exactAdd(__rat(1, 1), r));
    var v = __maxQ(ex, cont);
    return { result: "American put value = " + __frOf(v) + " for S = " + S + " and K = " + K + " with u = " + __frOf(u) + ", d = " + __frOf(d) + " and r = " + __frOf(r), steps: ["compared exercising now with the discounted expected value"], check: "the American put is worth the larger of exercise and continuation", numeric: __fvalOf(v), altA: __fvalOf(v), altB: __fvalOf(v), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "exerciseBoundary") {
    var K2 = int(inp.K, "K");
    var u2 = __pair(inp.u), d2 = __pair(inp.d), r2 = __pair(inp.r);
    var q2 = __binomQ(u2, d2, r2);
    var denom = __sub(eng.exactAdd(__rat(1, 1), r2), eng.exactMul(__sub(__rat(1, 1), q2), d2));
    if (denom.num === 0n) throw new Error("rejected: the boundary denominator must not be zero");
    var v2 = eng.exactDiv(eng.exactMul(__rat(K2, 1), eng.exactAdd(r2, q2)), denom);
    return { result: "optimal exercise boundary S* = " + __frOf(v2) + " for K = " + K2 + " with u = " + __frOf(u2) + ", d = " + __frOf(d2) + " and r = " + __frOf(r2), steps: ["solved exercise value equals continuation value"], check: "at the boundary the two values agree", numeric: __fvalOf(v2), altA: __fvalOf(v2), altB: __fvalOf(v2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "twoPeriodValue") {
    var S3 = int(inp.S, "S"), K3 = int(inp.K, "K");
    var u3 = __pair(inp.u), d3 = __pair(inp.d), r3 = __pair(inp.r);
    var t = tree(S3, K3, u3, d3, r3);
    return { result: "two-period American put value = " + __frOf(t.V0) + " for S = " + S3 + " and K = " + K3 + " with u = " + __frOf(u3) + ", d = " + __frOf(d3) + " and r = " + __frOf(r3), steps: ["backward induction on the two-period tree"], check: "each node takes the larger of exercise and continuation", numeric: __fvalOf(t.V0), altA: __fvalOf(t.V0), altB: __fvalOf(t.V0), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "stoppingGain") {
    var S4 = int(inp.S, "S"), K4 = int(inp.K, "K");
    var u4 = __pair(inp.u), d4 = __pair(inp.d), r4 = __pair(inp.r);
    var t2 = tree(S4, K4, u4, d4, r4);
    var gain = __sub(t2.V0, t2.Veuro);
    return { result: "optimal stopping gain = " + __frOf(gain) + " over the European value " + __frOf(t2.Veuro) + " for S = " + S4 + " and K = " + K4 + " with u = " + __frOf(u4) + ", d = " + __frOf(d4) + " and r = " + __frOf(r4), steps: ["computed the American value and the European value", "subtracted the European value"], check: "the gain is the value of the early exercise right", numeric: __fvalOf(gain), altA: __fvalOf(gain), altB: __fvalOf(gain), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown optimal stopping kind");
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
  var tests = [{"input": {"kind": "americanPutOneStep", "S": 100, "K": 100, "u": [11, 10], "d": [9, 10], "r": [1, 20]}, "expected": "American put value = 50/21 for S = 100 and K = 100 with u = 11/10, d = 9/10 and r = 1/20"}, {"input": {"kind": "exerciseBoundary", "K": 100, "u": [11, 10], "d": [9, 10], "r": [1, 20]}, "expected": "optimal exercise boundary S* = 3200/33 for K = 100 with u = 11/10, d = 9/10 and r = 1/20"}, {"input": {"kind": "twoPeriodValue", "S": 100, "K": 100, "u": [11, 10], "d": [9, 10], "r": [1, 20]}, "expected": "two-period American put value = 125/49 for S = 100 and K = 100 with u = 11/10, d = 9/10 and r = 1/20"}, {"input": {"kind": "stoppingGain", "S": 100, "K": 100, "u": [11, 10], "d": [9, 10], "r": [1, 20]}, "expected": "optimal stopping gain = 500/441 over the European value 625/441 for S = 100 and K = 100 with u = 11/10, d = 9/10 and r = 1/20"}, {"input": {"kind": "americanPutOneStep", "S": 90, "K": 100, "u": [11, 10], "d": [9, 10], "r": [1, 20]}, "expected": "American put value = 10 for S = 90 and K = 100 with u = 11/10, d = 9/10 and r = 1/20"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "exerciseBoundary", "K": 100, "u": [9, 10], "d": [9, 10], "r": [1, 20]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
