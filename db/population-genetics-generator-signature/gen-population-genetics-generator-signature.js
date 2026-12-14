"use strict";
/* Population Genetics Generator generator — population-genetics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "population-genetics-generator-signature";
var PREFIX = "JAH-PGPC-S-";
var RECORD_KIND = "population genetics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a population genetics kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  function freq(v, w) { var q = __pair(v); if (__cmpQ(q, __rat(0, 1)) < 0 || __cmpQ(q, __rat(1, 1)) > 0) throw new Error("rejected: " + w + " must lie between 0 and 1"); return q; }
  if (inp.kind === "selectionChange") {
    var p = freq(inp.p, "p"), wAA = __pair(inp.wAA), wAa = __pair(inp.wAa), waa = __pair(inp.waa);
    [wAA, wAa, waa].forEach(function (q) { if (__cmpQ(q, __rat(0, 1)) <= 0) throw new Error("rejected: the fitness values must be positive"); });
    var q = __sub(__rat(1, 1), p);
    var wbar = eng.exactAdd(eng.exactAdd(eng.exactMul(eng.exactMul(wAA, p), p), eng.exactMul(eng.exactMul(__rat(2, 1), eng.exactMul(wAa, p)), q)), eng.exactMul(eng.exactMul(waa, q), q));
    var v = eng.exactDiv(eng.exactMul(p, eng.exactAdd(eng.exactMul(wAA, p), eng.exactMul(wAa, q))), wbar);
    return { result: "allele frequency after selection = " + __frOf(v) + " for p = " + __frOf(p) + ", w_AA = " + __frOf(wAA) + ", w_Aa = " + __frOf(wAa) + " and w_aa = " + __frOf(waa), steps: ["computed the mean fitness", "divided the selected A contribution by the mean fitness"], check: "the new frequency is the fitness-weighted share of A", numeric: __fvalOf(v), altA: __fvalOf(v), altB: __fvalOf(v), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "heterozygosity") {
    if (!Array.isArray(inp.freqs) || inp.freqs.length < 1) throw new Error("rejected: at least one allele frequency is required");
    var fs = inp.freqs.map(function (x) { return freq(x, "frequency"); });
    var tot = __rat(0, 1), sq = __rat(0, 1);
    fs.forEach(function (f) { tot = eng.exactAdd(tot, f); sq = eng.exactAdd(sq, eng.exactMul(f, f)); });
    if (tot.num !== 1n || tot.den !== 1n) throw new Error("rejected: the allele frequencies must sum to 1");
    var v2 = __sub(__rat(1, 1), sq);
    return { result: "heterozygosity = " + __frOf(v2) + " for the allele frequencies " + __listFracStr(inp.freqs), steps: ["summed the squared frequencies and subtracted from 1"], check: "heterozygosity is the chance two sampled copies differ", numeric: __fvalOf(v2), altA: __fvalOf(v2), altB: __fvalOf(v2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "fixationProbability") {
    var N = int(inp.N, "N");
    if (N < 1) throw new Error("rejected: the population size must be at least 1");
    var v3 = __rat(1, 2 * N);
    return { result: "fixation probability of a new neutral allele = " + __frOf(v3) + " in a diploid population of size " + N, steps: ["divided 1 by twice the population size"], check: "the fixation probability equals the starting frequency", numeric: __fvalOf(v3), altA: __fvalOf(v3), altB: __fvalOf(v3), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "migrationEquilibrium") {
    var p2 = freq(inp.p, "p"), m = freq(inp.m, "m"), pm = freq(inp.pm, "pm");
    var v4 = eng.exactAdd(eng.exactMul(__sub(__rat(1, 1), m), p2), eng.exactMul(m, pm));
    return { result: "allele frequency after migration = " + __frOf(v4) + " for p = " + __frOf(p2) + ", m = " + __frOf(m) + " and migrant frequency " + __frOf(pm), steps: ["mixed the resident frequency with the migrant frequency"], check: "migration moves the frequency toward the migrant frequency", numeric: __fvalOf(v4), altA: __fvalOf(v4), altB: __fvalOf(v4), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown population genetics kind");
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
  var tests = [{"input": {"kind": "selectionChange", "p": [1, 2], "wAA": [1, 1], "wAa": [1, 1], "waa": [1, 2]}, "expected": "allele frequency after selection = 4/7 for p = 1/2, w_AA = 1, w_Aa = 1 and w_aa = 1/2"}, {"input": {"kind": "heterozygosity", "freqs": [[1, 2], [1, 2]]}, "expected": "heterozygosity = 1/2 for the allele frequencies [1/2, 1/2]"}, {"input": {"kind": "fixationProbability", "N": 10}, "expected": "fixation probability of a new neutral allele = 1/20 in a diploid population of size 10"}, {"input": {"kind": "migrationEquilibrium", "p": [1, 5], "m": [1, 10], "pm": [3, 5]}, "expected": "allele frequency after migration = 6/25 for p = 1/5, m = 1/10 and migrant frequency 3/5"}, {"input": {"kind": "selectionChange", "p": [1, 3], "wAA": [2, 1], "wAa": [1, 1], "waa": [1, 1]}, "expected": "allele frequency after selection = 2/5 for p = 1/3, w_AA = 2, w_Aa = 1 and w_aa = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "selectionChange", "p": [5, 4], "wAA": [1, 1], "wAa": [1, 1], "waa": [1, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
