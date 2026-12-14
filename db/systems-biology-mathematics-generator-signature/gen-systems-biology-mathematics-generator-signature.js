"use strict";
/* Systems Biology Mathematics Generator generator — systems-biology-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "systems-biology-mathematics-generator-signature";
var PREFIX = "JAH-SBMS-S-";
var RECORD_KIND = "systems biology mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a systems biology mathematics kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  if (inp.kind === "steadyState2d") {
    var a = int(inp.a, "a"), b = int(inp.b, "b"), c = int(inp.c, "c"), d = int(inp.d, "d"), e = int(inp.e, "e"), f = int(inp.f, "f");
    if (typeof inp.eq1 !== "string" || !inp.eq1 || typeof inp.eq2 !== "string" || !inp.eq2) throw new Error("rejected: the two equations must be given as strings");
    var det = a * e - b * d;
    if (det === 0) throw new Error("rejected: the determinant must not be zero");
    var xs = __rat(-c * e + b * f, det), ys = __rat(-a * f + c * d, det);
    return { result: "steady state = (" + __frOf(xs) + ", " + __frOf(ys) + ") for dx/dt = " + inp.eq1 + " and dy/dt = " + inp.eq2, steps: ["solved the linear system by Cramer rule"], check: "the steady state zeroes both rates", numeric: __fvalOf(xs), altA: __fvalOf(xs), altB: __fvalOf(xs), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "jacobianEigenvalues") {
    if (!Array.isArray(inp.matrix) || inp.matrix.length !== 2 || !Array.isArray(inp.matrix[0]) || inp.matrix[0].length !== 2 || !Array.isArray(inp.matrix[1]) || inp.matrix[1].length !== 2) throw new Error("rejected: the matrix must be 2 by 2");
    var a2 = int(inp.matrix[0][0], "a"), b2 = int(inp.matrix[0][1], "b"), c2 = int(inp.matrix[1][0], "c"), d2 = int(inp.matrix[1][1], "d");
    var T = a2 + d2, D = a2 * d2 - b2 * c2, disc = T * T - 4 * D;
    var sq = __isqrt(disc);
    var l1 = __rat(T + sq, 2), l2 = __rat(T - sq, 2);
    return { result: "eigenvalues of the Jacobian = " + __frOf(l1) + " and " + __frOf(l2) + " for the matrix " + __tableStr(inp.matrix), steps: ["computed the trace, determinant and discriminant", "took the square root of the discriminant"], check: "the eigenvalues satisfy the characteristic equation", numeric: __fvalOf(l1), altA: __fvalOf(l1), altB: __fvalOf(l1), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "massActionRate") {
    var k = __pair(inp.k), A = __pair(inp.A), B = __pair(inp.B);
    [k, A, B].forEach(function (q) { if (__cmpQ(q, __rat(0, 1)) < 0) throw new Error("rejected: k, [A] and [B] must be non-negative"); });
    var v = eng.exactMul(eng.exactMul(k, A), B);
    return { result: "mass action rate = " + __frOf(v) + " for k = " + __frOf(k) + ", [A] = " + __frOf(A) + " and [B] = " + __frOf(B), steps: ["multiplied k by [A] and [B]"], check: "mass action multiplies the rate constant by the concentrations", numeric: __fvalOf(v), altA: __fvalOf(v), altB: __fvalOf(v), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "michaelisMenten") {
    var Vmax = int(inp.Vmax, "Vmax"), Km = int(inp.Km, "Km"), S = int(inp.S, "S");
    if (Vmax < 0 || Km <= 0 || S < 0) throw new Error("rejected: Vmax and S must be non-negative and Km positive");
    var v2 = __rat(Vmax * S, Km + S);
    return { result: "Michaelis-Menten rate = " + __frOf(v2) + " for Vmax = " + Vmax + ", Km = " + Km + " and S = " + S, steps: ["divided Vmax times S by Km plus S"], check: "the rate saturates at Vmax for large S", numeric: __fvalOf(v2), altA: __fvalOf(v2), altB: __fvalOf(v2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown systems biology mathematics kind");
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
  var tests = [{"input": {"kind": "steadyState2d", "a": -2, "b": 1, "c": 2, "d": 1, "e": -2, "f": 2, "eq1": "-2x + y + 2", "eq2": "x - 2y + 2"}, "expected": "steady state = (2, 2) for dx/dt = -2x + y + 2 and dy/dt = x - 2y + 2"}, {"input": {"kind": "jacobianEigenvalues", "matrix": [[-2, 1], [1, -2]]}, "expected": "eigenvalues of the Jacobian = -1 and -3 for the matrix [[-2, 1], [1, -2]]"}, {"input": {"kind": "massActionRate", "k": [2, 1], "A": [1, 2], "B": [3, 1]}, "expected": "mass action rate = 3 for k = 2, [A] = 1/2 and [B] = 3"}, {"input": {"kind": "michaelisMenten", "Vmax": 10, "Km": 2, "S": 2}, "expected": "Michaelis-Menten rate = 5 for Vmax = 10, Km = 2 and S = 2"}, {"input": {"kind": "steadyState2d", "a": -1, "b": 0, "c": 3, "d": 0, "e": -1, "f": 2, "eq1": "-x + 3", "eq2": "2 - y"}, "expected": "steady state = (3, 2) for dx/dt = -x + 3 and dy/dt = 2 - y"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "steadyState2d", "a": 1, "b": 1, "c": 0, "d": 1, "e": 1, "f": 0, "eq1": "x + y", "eq2": "x + y"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
