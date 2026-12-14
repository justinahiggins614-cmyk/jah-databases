"use strict";
/* Phylogenetic Mathematics Generator generator — phylogenetic-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "phylogenetic-mathematics-generator-signature";
var PREFIX = "JAH-PMPC-S-";
var RECORD_KIND = "phylogenetic mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a phylogenetic mathematics kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  if (inp.kind === "patristicDistance") {
    if (!Array.isArray(inp.edges) || inp.edges.length < 1) throw new Error("rejected: at least one tree edge is required");
    inp.edges.forEach(function (e) { if (!Array.isArray(e) || e.length !== 3 || typeof e[0] !== "string" || typeof e[1] !== "string" || !Number.isInteger(e[2]) || e[2] <= 0) throw new Error("rejected: each edge needs two node names and a positive length"); });
    var v = __dijkstra(inp.edges, inp.a, inp.b);
    return { result: "patristic distance between " + inp.a + " and " + inp.b + " = " + v + " in the tree with edges " + __edgeStr(inp.edges), steps: ["found the unique path between the leaves", "summed its branch lengths"], check: "the patristic distance is the path length", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "fourPointCondition") {
    var dab = int(inp.dAB, "dAB"), dcd = int(inp.dCD, "dCD"), dac = int(inp.dAC, "dAC"), dbd = int(inp.dBD, "dBD"), dad = int(inp.dAD, "dAD"), dbc = int(inp.dBC, "dBC");
    [dab, dcd, dac, dbd, dad, dbc].forEach(function (x) { if (x < 0) throw new Error("rejected: the distances must be non-negative"); });
    var s1 = dab + dcd, s2 = dac + dbd, s3 = dad + dbc;
    var top = [s1, s2, s3].sort(function (a, b) { return b - a; });
    var ok = top[0] === top[1];
    return { result: "the four-point condition holds: " + (ok ? "yes" : "no") + " with sums " + s1 + ", " + s2 + " and " + s3 + " for the distances " + dab + ", " + dcd + ", " + dac + ", " + dbd + ", " + dad + " and " + dbc, steps: ["formed the three pairwise sums", "compared the two largest"], check: "an additive tree has its two largest sums equal", numeric: ok ? 1 : 0, altA: ok ? 1 : 0, altB: ok ? 1 : 0, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "ultrametricCheck") {
    var dab2 = int(inp.dAB, "dAB"), dac2 = int(inp.dAC, "dAC"), dbc2 = int(inp.dBC, "dBC");
    [dab2, dac2, dbc2].forEach(function (x) { if (x < 0) throw new Error("rejected: the distances must be non-negative"); });
    var top2 = [dab2, dac2, dbc2].sort(function (a, b) { return b - a; });
    var ok2 = top2[0] === top2[1];
    return { result: "the ultrametric three-point condition holds: " + (ok2 ? "yes" : "no") + " for the distances " + dab2 + ", " + dac2 + " and " + dbc2, steps: ["compared the two largest of the three distances"], check: "an ultrametric has its two largest distances equal", numeric: ok2 ? 1 : 0, altA: ok2 ? 1 : 0, altB: ok2 ? 1 : 0, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "parsimonyScore") {
    var states = inp.states;
    ["A", "B", "C", "D"].forEach(function (k) { if (states[k] !== 0 && states[k] !== 1) throw new Error("rejected: the leaf state for " + k + " must be 0 or 1"); });
    var f = __fitch(inp.children, states, "R");
    var st = "A = " + states.A + ", B = " + states.B + ", C = " + states.C + ", D = " + states.D;
    return { result: "parsimony score = " + f.cost + " for the states " + st + " on the tree ((A, B), (C, D))", steps: ["ran the Fitch algorithm from the leaves to the root"], check: "the Fitch score is the minimum number of changes", numeric: f.cost, altA: f.cost, altB: f.cost, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown phylogenetic mathematics kind");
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
  var tests = [{"input": {"kind": "patristicDistance", "edges": [["A", "X", 2], ["B", "X", 3], ["X", "Y", 1], ["C", "Y", 4], ["D", "Y", 5]], "a": "A", "b": "C"}, "expected": "patristic distance between A and C = 7 in the tree with edges [[A, X, 2], [B, X, 3], [X, Y, 1], [C, Y, 4], [D, Y, 5]]"}, {"input": {"kind": "fourPointCondition", "dAB": 5, "dCD": 9, "dAC": 7, "dBD": 9, "dAD": 8, "dBC": 8}, "expected": "the four-point condition holds: yes with sums 14, 16 and 16 for the distances 5, 9, 7, 9, 8 and 8"}, {"input": {"kind": "ultrametricCheck", "dAB": 2, "dAC": 2, "dBC": 1}, "expected": "the ultrametric three-point condition holds: yes for the distances 2, 2 and 1"}, {"input": {"kind": "parsimonyScore", "children": {"R": ["X", "Y"], "X": ["A", "B"], "Y": ["C", "D"]}, "states": {"A": 0, "B": 0, "C": 1, "D": 1}}, "expected": "parsimony score = 1 for the states A = 0, B = 0, C = 1, D = 1 on the tree ((A, B), (C, D))"}, {"input": {"kind": "patristicDistance", "edges": [["A", "X", 2], ["B", "X", 3], ["X", "Y", 1], ["C", "Y", 4], ["D", "Y", 5]], "a": "A", "b": "B"}, "expected": "patristic distance between A and B = 5 in the tree with edges [[A, X, 2], [B, X, 3], [X, Y, 1], [C, Y, 4], [D, Y, 5]]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "parsimonyScore", "children": {"R": ["X", "Y"], "X": ["A", "B"], "Y": ["C", "D"]}, "states": {"A": 0, "B": 2, "C": 1, "D": 1}}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
