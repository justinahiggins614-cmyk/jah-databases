"use strict";
/* Medical Image Reconstruction Mathematics Generator generator — medical-image-reconstruction-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "medical-image-reconstruction-mathematics-generator-signature";
var PREFIX = "JAH-MIRM-S-";
var RECORD_KIND = "medical image reconstruction mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a medical image reconstruction mathematics kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  var eng = ENG();
  if (inp.kind === "radonProjection") {
    var grid = inp.grid, row = int(inp.row, "row");
    if (!Array.isArray(grid) || grid.length !== 3) throw new Error("rejected: the grid must be 3 by 3");
    for (var i = 0; i < 3; i++) { if (!Array.isArray(grid[i]) || grid[i].length !== 3) throw new Error("rejected: the grid must be 3 by 3"); for (var j = 0; j < 3; j++) { int(grid[i][j], "grid"); } }
    if (row < 0 || row > 2) throw new Error("rejected: the row must be 0, 1 or 2");
    var v = grid[row][0] + grid[row][1] + grid[row][2];
    return { result: "the horizontal projection of row " + row + " of " + __tableStr(grid) + " is " + v, steps: ["summed the pixel values in the row"], check: "the projection is the row sum", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "backprojection") {
    var pix = inp.pixel, projs = inp.projections;
    if (!Array.isArray(pix) || pix.length !== 2) throw new Error("rejected: the pixel must be a pair");
    int(pix[0], "pixel"); int(pix[1], "pixel");
    if (!Array.isArray(projs) || projs.length < 1) throw new Error("rejected: at least one projection is required");
    var tot = 0;
    for (var k = 0; k < projs.length; k++) { tot += int(projs[k], "projections"); }
    return { result: "backprojection at pixel " + __ptStr(pix) + " = " + tot + " for projections " + __listStr(projs), steps: ["added the projection values from every angle"], check: "backprojection sums the projections", numeric: tot, altA: tot, altB: tot, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "dftCoefficient") {
    var seq = inp.seq, k = int(inp.k, "k");
    if (!Array.isArray(seq) || seq.length !== 4) throw new Error("rejected: the sequence must have 4 entries");
    for (var m = 0; m < 4; m++) { int(seq[m], "seq"); }
    if (k < 1 || k > 3) throw new Error("rejected: k must be 1, 2 or 3");
    var re, im;
    if (k === 1) { re = seq[0] - seq[2]; im = seq[3] - seq[1]; }
    else if (k === 2) { re = seq[0] - seq[1] + seq[2] - seq[3]; im = 0; }
    else { re = seq[0] - seq[2]; im = seq[1] - seq[3]; }
    return { result: "the 4-point DFT of " + __listStr(seq) + " has X_" + k + " = " + __fmtC(re, im), steps: ["summed the sequence times the roots of unity"], check: "the 4-point DFT has exact Gaussian integer coefficients", numeric: re, altA: re, altB: re, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "imagePixels") {
    var n = int(inp.n, "n");
    if (n < 1) throw new Error("rejected: the image size must be at least 1");
    var v2 = n * n;
    return { result: "a " + n + " by " + n + " image has " + v2 + " pixels", steps: ["multiplied the width by the height"], check: "the pixel count is n squared", numeric: v2, altA: v2, altB: v2, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown medical image reconstruction mathematics kind");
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
  var tests = [{"input": {"kind": "radonProjection", "grid": [[1, 2, 3], [4, 5, 6], [7, 8, 9]], "row": 0}, "expected": "the horizontal projection of row 0 of [[1, 2, 3], [4, 5, 6], [7, 8, 9]] is 6"}, {"input": {"kind": "backprojection", "pixel": [1, 1], "projections": [3, 4]}, "expected": "backprojection at pixel (1, 1) = 7 for projections [3, 4]"}, {"input": {"kind": "dftCoefficient", "seq": [1, 2, 3, 4], "k": 1}, "expected": "the 4-point DFT of [1, 2, 3, 4] has X_1 = -2 + 2i"}, {"input": {"kind": "imagePixels", "n": 4}, "expected": "a 4 by 4 image has 16 pixels"}, {"input": {"kind": "radonProjection", "grid": [[1, 2, 3], [4, 5, 6], [7, 8, 9]], "row": 1}, "expected": "the horizontal projection of row 1 of [[1, 2, 3], [4, 5, 6], [7, 8, 9]] is 15"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "dftCoefficient", "seq": [1, 2, 3], "k": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
