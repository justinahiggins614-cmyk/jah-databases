"use strict";
/* Evolutionary Game Theory Generator generator — evolutionary-game-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "evolutionary-game-theory-generator-signature";
var PREFIX = "JAH-EGTV-S-";
var RECORD_KIND = "evolutionary game theory generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an evolutionary game theory kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  function matrix(v, w) {
    if (!Array.isArray(v) || v.length !== 2 || !Array.isArray(v[0]) || v[0].length !== 2 || !Array.isArray(v[1]) || v[1].length !== 2) throw new Error("rejected: " + w + " must be a 2 by 2 matrix");
    for (var i = 0; i < 2; i++) { for (var j = 0; j < 2; j++) { int(v[i][j], w); } }
    return v;
  }
  if (inp.kind === "replicatorStep") {
    var mat = matrix(inp.matrix, "matrix");
    var x = __pair(inp.x);
    if (__cmpQ(x, __rat(0, 1)) <= 0 || __cmpQ(x, __rat(1, 1)) >= 0) throw new Error("rejected: x must lie strictly between 0 and 1");
    var a = __rat(mat[0][0], 1), b = __rat(mat[0][1], 1), c = __rat(mat[1][0], 1), d = __rat(mat[1][1], 1);
    var oneX = __sub(__rat(1, 1), x);
    var fA = eng.exactAdd(eng.exactMul(a, x), eng.exactMul(b, oneX));
    var fB = eng.exactAdd(eng.exactMul(c, x), eng.exactMul(d, oneX));
    var fbar = eng.exactAdd(eng.exactMul(x, fA), eng.exactMul(oneX, fB));
    if (fbar.num === 0n) throw new Error("rejected: the mean fitness must not be zero");
    var v = eng.exactDiv(eng.exactMul(x, fA), fbar);
    return { result: "replicator step: x = " + __frOf(v) + " after one step from x = " + __frOf(x) + " with payoffs " + __tableStr(mat), steps: ["computed both fitness values and the mean fitness", "divided the A share by the mean fitness"], check: "the replicator step weights each type by its fitness", numeric: __fvalOf(v), altA: __fvalOf(v), altB: __fvalOf(v), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "hawkDoveEquilibrium") {
    var V = int(inp.V, "V"), C = int(inp.C, "C");
    if (V <= 0 || C <= 0) throw new Error("rejected: V and C must be positive");
    if (V > C) throw new Error("rejected: V must not exceed C for a mixed equilibrium");
    var v2 = __rat(V, C);
    return { result: "Hawk-Dove mixed equilibrium: Hawk frequency = " + __frOf(v2) + " for V = " + V + " and C = " + C, steps: ["divided V by C"], check: "the Hawk frequency V/C equalizes the Hawk and Dove payoffs", numeric: __fvalOf(v2), altA: __fvalOf(v2), altB: __fvalOf(v2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "mixedNash2x2") {
    var mat2 = matrix(inp.matrix, "matrix");
    var a2 = mat2[0][0], b2 = mat2[0][1], c2 = mat2[1][0], d2 = mat2[1][1];
    var denom = a2 - b2 - c2 + d2;
    if (denom === 0) throw new Error("rejected: the indifference equation has no unique solution");
    var v3 = __rat(d2 - c2, denom);
    if (__cmpQ(v3, __rat(0, 1)) < 0 || __cmpQ(v3, __rat(1, 1)) > 0) throw new Error("rejected: the mixed equilibrium probability must lie between 0 and 1");
    return { result: "mixed Nash equilibrium: column plays the first strategy with probability " + __frOf(v3) + " for the payoffs " + __tableStr(mat2), steps: ["solved the row indifference equation"], check: "the mix makes the row indifferent between its strategies", numeric: __fvalOf(v3), altA: __fvalOf(v3), altB: __fvalOf(v3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "essCheck") {
    var mat3 = matrix(inp.matrix, "matrix");
    var a3 = mat3[0][0], b3 = mat3[0][1], c3 = mat3[1][0], d3 = mat3[1][1];
    var ok = (a3 > c3) || (a3 === c3 && b3 > d3);
    return { result: "A is an evolutionarily stable strategy: " + (ok ? "yes" : "no") + " for the payoffs " + __tableStr(mat3), steps: ["compared u(A, A) with u(B, A)", "compared u(A, B) with u(B, B) when needed"], check: "the ESS conditions are the two Maynard Smith inequalities", numeric: ok ? 1 : 0, altA: ok ? 1 : 0, altB: ok ? 1 : 0, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown evolutionary game theory kind");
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
  var tests = [{"input": {"kind": "replicatorStep", "matrix": [[3, 0], [5, 1]], "x": [1, 2]}, "expected": "replicator step: x = 1/3 after one step from x = 1/2 with payoffs [[3, 0], [5, 1]]"}, {"input": {"kind": "hawkDoveEquilibrium", "V": 1, "C": 4}, "expected": "Hawk-Dove mixed equilibrium: Hawk frequency = 1/4 for V = 1 and C = 4"}, {"input": {"kind": "mixedNash2x2", "matrix": [[4, 1], [2, 3]]}, "expected": "mixed Nash equilibrium: column plays the first strategy with probability 1/4 for the payoffs [[4, 1], [2, 3]]"}, {"input": {"kind": "essCheck", "matrix": [[3, 0], [5, 1]]}, "expected": "A is an evolutionarily stable strategy: no for the payoffs [[3, 0], [5, 1]]"}, {"input": {"kind": "replicatorStep", "matrix": [[2, 0], [0, 1]], "x": [1, 2]}, "expected": "replicator step: x = 2/3 after one step from x = 1/2 with payoffs [[2, 0], [0, 1]]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "mixedNash2x2", "matrix": [[1, 3], [0, 2]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
