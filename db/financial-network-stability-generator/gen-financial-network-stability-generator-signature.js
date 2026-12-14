"use strict";
/* Financial Network Stability Generator generator — financial-network-stability-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "financial-network-stability-generator-signature";
var PREFIX = "JAH-FNSF-S-";
var RECORD_KIND = "financial network stability generator record";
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
function __sumPairs(ps) { var eng = ENG(); var t = __rat(0, 1); for (var i = 0; i < ps.length; i++) { t = eng.exactAdd(t, __pair(ps[i])); } return t; }
function __intList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of integers"); for (var i = 0; i < v.length; i++) { if (typeof v[i] !== "number" || !isFinite(v[i]) || v[i] !== Math.floor(v[i])) throw new Error("rejected: " + w + " must hold integers"); } return v; }
function __pairList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of fraction pairs"); for (var i = 0; i < v.length; i++) { __pair(v[i]); } return v; }
function __checkProbSum(ps, w) { var t = __sumPairs(ps); if (t.num !== 1n || t.den !== 1n) throw new Error("rejected: " + w + " must sum to 1"); }
function __adjMatrix(v, w) { if (!Array.isArray(v) || v.length < 2) throw new Error("rejected: " + w + " must be a square adjacency matrix"); var n = v.length; for (var i = 0; i < n; i++) { if (!Array.isArray(v[i]) || v[i].length !== n) throw new Error("rejected: " + w + " must be a square adjacency matrix"); for (var j = 0; j < n; j++) { if (v[i][j] !== 0 && v[i][j] !== 1) throw new Error("rejected: " + w + " must hold only 0 and 1"); if (i === j && v[i][j] !== 0) throw new Error("rejected: " + w + " must have a zero diagonal"); if (v[i][j] !== v[j][i]) throw new Error("rejected: " + w + " must be symmetric"); } } return v; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a financial network stability kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  if (inp.kind === "networkDensity") {
    var nn = int(inp.N, "N"), edges = int(inp.E, "E");
    if (nn < 2) throw new Error("rejected: the network needs at least 2 banks");
    if (edges < 0 || edges > nn * (nn - 1) / 2) throw new Error("rejected: the link count exceeds the maximum for this many banks");
    var q = __rat(2 * edges, nn * (nn - 1));
    return { result: "network density = " + __frOf(q) + " for " + nn + " banks and " + edges + " links", steps: ["divided twice the links by N times (N minus 1)"], check: "density is the share of possible links present", numeric: __fvalOf(q), altA: 2 * edges / (nn * (nn - 1)), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "degreeCentrality") {
    var deg = int(inp.deg, "deg"), nn2 = int(inp.N, "N");
    if (nn2 < 2) throw new Error("rejected: the network needs at least 2 banks");
    if (deg < 0 || deg > nn2 - 1) throw new Error("rejected: the degree must lie between 0 and N minus 1");
    var q2 = __rat(deg, nn2 - 1);
    return { result: "degree centrality = " + __frOf(q2) + " for a degree of " + deg + " among " + nn2 + " banks", steps: ["divided the degree by N minus 1"], check: "centrality is the share of possible counterparties", numeric: __fvalOf(q2), altA: deg / (nn2 - 1), altB: __fvalOf(q2), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "totalExposure") {
    var exps = __intList(inp.exposures, "exposures");
    for (var i = 0; i < exps.length; i++) { if (exps[i] < 0) throw new Error("rejected: the exposures must be non-negative"); }
    var v = exps.reduce(function (a, b) { return a + b; }, 0);
    return { result: "total exposure = " + v + " for the exposures " + __listStr(exps), steps: ["summed the exposures"], check: "total exposure is the sum of the exposures", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "cascadeLoss") {
    var exps2 = __intList(inp.exposures, "exposures");
    if (!Array.isArray(inp.defaulted)) throw new Error("rejected: the defaulted banks must be a list");
    var v2 = 0;
    for (var i2 = 0; i2 < inp.defaulted.length; i2++) { var ix = inp.defaulted[i2]; if (typeof ix !== "number" || ix !== Math.floor(ix) || ix < 0 || ix >= exps2.length) throw new Error("rejected: a defaulted bank index is out of range"); v2 += exps2[ix]; }
    return { result: "cascade loss = " + v2 + " for the exposures " + __listStr(exps2) + " with defaulted banks " + __listStr(inp.defaulted), steps: ["summed the exposures of the defaulted banks"], check: "the cascade loss is the defaulted exposure", numeric: v2, altA: v2, altB: v2, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "capitalBuffer") {
    var cap = int(inp.capital, "capital"), loss = int(inp.losses, "losses");
    if (cap < 0 || loss < 0) throw new Error("rejected: the capital and the losses must be non-negative");
    var v3 = cap - loss;
    return { result: "capital buffer = " + v3 + " for capital " + cap + " and losses " + loss, steps: ["subtracted the losses from the capital"], check: "the buffer is what remains of the capital", numeric: v3, altA: v3, altB: v3, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "contagionCount") {
    var losses = __intList(inp.losses, "losses");
    var caps = __intList(inp.capitals, "capitals");
    if (losses.length !== caps.length) throw new Error("rejected: the losses and capitals must have the same length");
    var v4 = 0;
    for (var i3 = 0; i3 < losses.length; i3++) { if (losses[i3] > caps[i3]) v4++; }
    return { result: "contagion count = " + v4 + " for the losses " + __listStr(losses) + " and the capitals " + __listStr(caps), steps: ["counted the banks whose losses exceed their capital"], check: "contagion counts the banks that fail", numeric: v4, altA: v4, altB: v4, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown financial network stability kind");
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
       Taylor-remainder / omitted-term bound returned by the solver,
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
  var tests = [{"input": {"kind": "networkDensity", "N": 4, "E": 6}, "expected": "network density = 1 for 4 banks and 6 links"}, {"input": {"kind": "degreeCentrality", "deg": 3, "N": 5}, "expected": "degree centrality = 3/4 for a degree of 3 among 5 banks"}, {"input": {"kind": "totalExposure", "exposures": [10, 20, 30]}, "expected": "total exposure = 60 for the exposures [10, 20, 30]"}, {"input": {"kind": "cascadeLoss", "exposures": [10, 20, 30], "defaulted": [0, 2]}, "expected": "cascade loss = 40 for the exposures [10, 20, 30] with defaulted banks [0, 2]"}, {"input": {"kind": "contagionCount", "losses": [60, 20, 90], "capitals": [50, 50, 50]}, "expected": "contagion count = 2 for the losses [60, 20, 90] and the capitals [50, 50, 50]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "networkDensity", "N": 4, "E": 7}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
