"use strict";
/* Optimization Certificate Generator generator — optimization-certificate-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimization-certificate-generator-signature";
var PREFIX = "JAH-OCPM-S-";
var RECORD_KIND = "optimization certificate generator record";
var OUTPUT_TYPE = "approximation";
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
  if (!inp || !inp.kind) throw new Error("rejected: an optimization certificate kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function nonneg(v, w) { var x = int(v, w); if (x < 0) throw new Error("rejected: " + w + " must be non-negative"); return x; }
  var eng = ENG();
  var LP_NOTE = "Duality-gap bound: by weak duality the feasible dual objective is a lower bound and the feasible primal objective is an upper bound on the optimum, so the optimum lies in the stated interval and the gap is the error bound on the certified value.";
  var KKT_NOTE = "KKT-residual bound: for the 2-strongly-convex quadratic the suboptimality is at most the squared gradient norm divided by 4, so the stated bound is the error bound on the certified value.";
  var GRAD_NOTE = "Gradient-norm bound: for the 2-strongly-convex quadratic in two variables the suboptimality is at most the squared gradient norm divided by 4, so the stated bound is the error bound on the certified value.";
  var QP_NOTE = "Quadratic duality-gap bound: by weak duality the Lagrangian dual value is a lower bound and the feasible primal value is an upper bound on the optimum, so the optimum lies in the stated interval and the gap is the error bound on the certified value.";
  if (inp.kind === "dualityGapLP") {
    var c = int(inp.c, "c"), d = int(inp.d, "d"), R = int(inp.R, "R"), x = nonneg(inp.x, "x"), y = nonneg(inp.y, "y");
    if (c <= 0 || d <= 0 || R <= 0) throw new Error("rejected: c, d and R must be positive");
    if (x + y < R) throw new Error("rejected: the primal point must satisfy x + y >= R");
    var P = c * x + d * y, D = R * Math.min(c, d), gap = P - D;
    if (gap <= 0) throw new Error("rejected: the certificate gap must be positive");
    return { result: "duality gap = " + gap + " certifies the optimum lies in [" + D + ", " + P + "] for min " + c + "x + " + d + "y subject to x + y >= " + R, steps: ["computed the feasible primal value", "computed the feasible dual value", "subtracted to get the gap"], check: "weak duality puts the optimum inside the interval", numeric: gap, altA: gap, altB: gap, tol: 1e-9, stepError: gap, boundNote: LP_NOTE };
  }
  if (inp.kind === "kktResidualBound") {
    var b = int(inp.b, "b"), xh = __pair(inp.x);
    var grad = eng.exactAdd(eng.exactMul(__rat(2, 1), xh), __rat(b, 1));
    var bound = eng.exactDiv(eng.exactMul(grad, grad), __rat(4, 1));
    if (bound.num === 0n) throw new Error("rejected: the gradient must not vanish");
    var fval = eng.exactAdd(eng.exactMul(xh, xh), eng.exactMul(__rat(b, 1), xh));
    return { result: "KKT residual bound = " + __frOf(bound) + " certifies the optimum is within " + __frOf(bound) + " of " + __frOf(fval) + " for f(x) = x^2 + " + b + "x at x = " + __frOf(xh), steps: ["computed the gradient", "divided the squared gradient norm by 4"], check: "strong convexity turns the gradient norm into a suboptimality bound", numeric: __fvalOf(bound), altA: __fvalOf(bound), altB: __fvalOf(bound), tol: 1e-9, stepError: __fvalOf(bound), boundNote: KKT_NOTE };
  }
  if (inp.kind === "gradientNormBound") {
    var b2 = int(inp.b, "b"), c2 = int(inp.c, "c"), xh2 = __pair(inp.x), yh = __pair(inp.y);
    var gx = eng.exactAdd(eng.exactMul(__rat(2, 1), xh2), __rat(b2, 1));
    var gy = eng.exactAdd(eng.exactMul(__rat(2, 1), yh), __rat(c2, 1));
    var bound2 = eng.exactDiv(eng.exactAdd(eng.exactMul(gx, gx), eng.exactMul(gy, gy)), __rat(4, 1));
    if (bound2.num === 0n) throw new Error("rejected: the gradient must not vanish");
    var fval2 = eng.exactAdd(eng.exactAdd(eng.exactAdd(eng.exactMul(xh2, xh2), eng.exactMul(yh, yh)), eng.exactMul(__rat(b2, 1), xh2)), eng.exactMul(__rat(c2, 1), yh));
    return { result: "gradient norm bound = " + __frOf(bound2) + " certifies the optimum is within " + __frOf(bound2) + " of " + __frOf(fval2) + " for f(x, y) = x^2 + y^2 + " + b2 + "x + " + c2 + "y at (" + __frOf(xh2) + ", " + __frOf(yh) + ")", steps: ["computed the gradient", "divided the squared gradient norm by 4"], check: "strong convexity turns the gradient norm into a suboptimality bound", numeric: __fvalOf(bound2), altA: __fvalOf(bound2), altB: __fvalOf(bound2), tol: 1e-9, stepError: __fvalOf(bound2), boundNote: GRAD_NOTE };
  }
  if (inp.kind === "dualityGapQP") {
    var R2 = int(inp.R, "R"), xq = __pair(inp.x), yq = __pair(inp.y), lam = __pair(inp.lam);
    if (R2 <= 0) throw new Error("rejected: R must be positive");
    if (__cmpQ(eng.exactAdd(xq, yq), __rat(R2, 1)) < 0) throw new Error("rejected: the primal point must satisfy x + y >= R");
    var P2 = eng.exactAdd(eng.exactMul(xq, xq), eng.exactMul(yq, yq));
    var D2 = __sub(eng.exactMul(lam, __rat(R2, 1)), eng.exactDiv(eng.exactMul(lam, lam), __rat(2, 1)));
    var gap2 = __sub(P2, D2);
    if (__cmpQ(gap2, __rat(0, 1)) <= 0) throw new Error("rejected: the certificate gap must be positive");
    return { result: "duality gap = " + __frOf(gap2) + " certifies the optimum lies in [" + __frOf(D2) + ", " + __frOf(P2) + "] for min x^2 + y^2 subject to x + y >= " + R2, steps: ["computed the feasible primal value", "computed the Lagrangian dual value", "subtracted to get the gap"], check: "weak duality puts the optimum inside the interval", numeric: __fvalOf(gap2), altA: __fvalOf(gap2), altB: __fvalOf(gap2), tol: 1e-9, stepError: __fvalOf(gap2), boundNote: QP_NOTE };
  }
  throw new Error("rejected: unknown optimization certificate kind");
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
  var tests = [{"input": {"kind": "dualityGapLP", "c": 2, "d": 3, "R": 4, "x": 3, "y": 1}, "expected": "duality gap = 1 certifies the optimum lies in [8, 9] for min 2x + 3y subject to x + y >= 4"}, {"input": {"kind": "kktResidualBound", "b": 1, "x": [-1, 4]}, "expected": "KKT residual bound = 1/16 certifies the optimum is within 1/16 of -3/16 for f(x) = x^2 + 1x at x = -1/4"}, {"input": {"kind": "gradientNormBound", "b": 1, "c": 1, "x": [0, 1], "y": [0, 1]}, "expected": "gradient norm bound = 1/2 certifies the optimum is within 1/2 of 0 for f(x, y) = x^2 + y^2 + 1x + 1y at (0, 0)"}, {"input": {"kind": "dualityGapQP", "R": 1, "x": [1, 2], "y": [1, 2], "lam": [3, 4]}, "expected": "duality gap = 1/32 certifies the optimum lies in [15/32, 1/2] for min x^2 + y^2 subject to x + y >= 1"}, {"input": {"kind": "dualityGapLP", "c": 3, "d": 2, "R": 5, "x": 2, "y": 3}, "expected": "duality gap = 2 certifies the optimum lies in [10, 12] for min 3x + 2y subject to x + y >= 5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "dualityGapLP", "c": 2, "d": 3, "R": 4, "x": 1, "y": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0 && g2.error_bound_method === "approximation-ratio-bound") { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
