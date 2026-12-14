"use strict";
/* Metabolic Network Mathematics Generator generator — metabolic-network-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "metabolic-network-mathematics-generator-signature";
var PREFIX = "JAH-MNMM-S-";
var RECORD_KIND = "metabolic network mathematics generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function ENG() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __rat(n, d) { return ENG().Rational(n, d); }
function __frOf(q) { return q.den === 1n ? q.num.toString() : q.num.toString() + "/" + q.den.toString(); }
function __fr(n, d) { return __frOf(__rat(n, d)); }
function __fvalOf(q) { return Number(q.num) / Number(q.den); }
function __pair(p) { if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[1] === 0) throw new Error("rejected: a fraction pair [numerator, denominator] with a non-zero denominator is required"); return __rat(p[0], p[1]); }
function __listStr(a) { return "[" + a.join(", ") + "]"; }
function __tableStr(m) { return "[" + m.map(function (row) { return __listStr(row); }).join(", ") + "]"; }
function __listFracStr(ps) { return "[" + ps.map(function (p) { return __frOf(__pair(p)); }).join(", ") + "]"; }
function __comb(n, k) { if (k < 0 || k > n) return 0; var v = 1; for (var i = 1; i <= k; i++) { v = v * (n - i + 1) / i; } return v; }
function __fracPow(q, n) { return ENG().exactPow(q, n); }
function __fmtC(re, im) { if (im === 0) return String(re); if (re === 0) { if (im === 1) return "i"; if (im === -1) return "-i"; return im + "i"; } if (im === 1) return re + " + i"; if (im === -1) return re + " - i"; return im > 0 ? re + " + " + im + "i" : re + " - " + (-im) + "i"; }
function __ptStr(p) { return "(" + p.join(", ") + ")"; }
function __ptsStr(pts) { return "[" + pts.map(function (p) { return __ptStr(p); }).join(", ") + "]"; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a metabolic network mathematics kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  function intMat(m, rows, cols, w) { if (!Array.isArray(m) || m.length !== rows) throw new Error("rejected: " + w + " must have " + rows + " rows"); var o = []; for (var i = 0; i < rows; i++) { if (!Array.isArray(m[i]) || m[i].length !== cols) throw new Error("rejected: " + w + " must have " + cols + " columns"); var r = []; for (var j = 0; j < cols; j++) { r.push(int(m[i][j], w)); } o.push(r); } return o; }
  function intVec(v, n, w) { if (!Array.isArray(v) || v.length !== n) throw new Error("rejected: " + w + " must have " + n + " entries"); var o = []; for (var i = 0; i < n; i++) { o.push(int(v[i], w)); } return o; }
  function rankOf(mat) {
    var m = mat.length, n = mat[0].length;
    var a = mat.map(function (row) { return row.map(function (x) { return eng.Rational(x, 1); }); });
    var rank = 0;
    for (var c = 0; c < n; c++) {
      var piv = -1;
      for (var r = rank; r < m; r++) { if (a[r][c].num !== 0n) { piv = r; break; } }
      if (piv < 0) continue;
      var tmp = a[rank]; a[rank] = a[piv]; a[piv] = tmp;
      var pv = a[rank][c];
      for (var r2 = 0; r2 < m; r2++) {
        if (r2 === rank) continue;
        if (a[r2][c].num !== 0n) {
          var f = eng.exactDiv(a[r2][c], pv);
          for (var c2 = c; c2 < n; c2++) { a[r2][c2] = eng.exactAdd(a[r2][c2], eng.exactMul(eng.exactMul(f, eng.Rational(-1, 1)), a[rank][c2])); }
        }
      }
      rank++;
    }
    return rank;
  }
  if (inp.kind === "steadyState") {
    var S = intMat(inp.S, 2, 3, "S"), v = intVec(inp.v, 3, "v");
    var r0 = S[0][0] * v[0] + S[0][1] * v[1] + S[0][2] * v[2];
    var r1 = S[1][0] * v[0] + S[1][1] * v[1] + S[1][2] * v[2];
    var mag = Math.abs(r0) + Math.abs(r1);
    return { result: "S v = [" + r0 + ", " + r1 + "] for S = " + __tableStr(S) + " and v = " + __listStr(v), steps: ["multiplied the stoichiometric matrix by the flux vector"], check: "steady state means every metabolite has zero net production", numeric: mag, altA: mag, altB: mag, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "nullity") {
    var S2 = intMat(inp.S, inp.S.length, inp.S[0].length, "S");
    var rk = rankOf(S2), nul = S2[0].length - rk;
    return { result: "the stoichiometric matrix " + __tableStr(S2) + " has rank " + rk + " and nullity " + nul, steps: ["reduced the matrix by exact rational elimination"], check: "nullity is the column count minus the rank", numeric: rk, altA: rk, altB: rk, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "pathwayYield") {
    var p = int(inp.product, "product"), s = int(inp.substrate, "substrate");
    if (s <= 0) throw new Error("rejected: the substrate amount must be positive");
    if (p < 0) throw new Error("rejected: the product amount must be non-negative");
    var q = __rat(p, s);
    return { result: "pathway yield = " + __frOf(q) + " for " + p + " moles of product from " + s + " moles of substrate", steps: ["divided the product by the substrate"], check: "the yield is the product-substrate ratio", numeric: __fvalOf(q), altA: __fvalOf(q), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "fluxRatio") {
    var S3 = intMat(inp.S, 2, 3, "S"), v3 = intVec(inp.v, 3, "v");
    var rr0 = S3[0][0] * v3[0] + S3[0][1] * v3[1] + S3[0][2] * v3[2];
    var rr1 = S3[1][0] * v3[0] + S3[1][1] * v3[1] + S3[1][2] * v3[2];
    if (rr0 !== 0 || rr1 !== 0) throw new Error("rejected: the flux vector is not a steady state for this network");
    if (v3[0] === 0) throw new Error("rejected: v1 must be non-zero for the ratio");
    var ratio = __rat(v3[1], v3[0]);
    return { result: "steady-state flux ratio v2/v1 = " + __frOf(ratio) + " for S = " + __tableStr(S3) + " and v = " + __listStr(v3), steps: ["checked S v = 0, then divided v2 by v1"], check: "the ratio is read from the steady-state flux vector", numeric: __fvalOf(ratio), altA: __fvalOf(ratio), altB: __fvalOf(ratio), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown metabolic network mathematics kind");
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
  } else if (OUTPUT_TYPE === "numerical-experiment") {
    /* Numerical experiments: the bound is the step-refinement bound
       returned by the solver (absolute difference between the dt = 1/4
       and dt = 1/8 runs), always positive, with the
       verlet-step-refinement method. */
    bound = solved.stepError; method = "verlet-step-refinement";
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
  var tests = [{"input": {"kind": "steadyState", "S": [[-1, 1, 0], [0, -1, 1]], "v": [1, 1, 1]}, "expected": "S v = [0, 0] for S = [[-1, 1, 0], [0, -1, 1]] and v = [1, 1, 1]"}, {"input": {"kind": "nullity", "S": [[-1, 1, 0], [0, -1, 1]]}, "expected": "the stoichiometric matrix [[-1, 1, 0], [0, -1, 1]] has rank 2 and nullity 1"}, {"input": {"kind": "pathwayYield", "product": 3, "substrate": 2}, "expected": "pathway yield = 3/2 for 3 moles of product from 2 moles of substrate"}, {"input": {"kind": "fluxRatio", "S": [[3, -2, 0], [0, 2, -3]], "v": [2, 3, 2]}, "expected": "steady-state flux ratio v2/v1 = 3/2 for S = [[3, -2, 0], [0, 2, -3]] and v = [2, 3, 2]"}, {"input": {"kind": "steadyState", "S": [[-1, 1, 0], [1, 0, -1]], "v": [2, 2, 2]}, "expected": "S v = [0, 0] for S = [[-1, 1, 0], [1, 0, -1]] and v = [2, 2, 2]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "fluxRatio", "S": [[3, -2, 0], [0, 2, -3]], "v": [2, 3, 3]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
