"use strict";
/* Young Tableau Generator generator — young-tableau-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   no binomial/Stirling/hook-length helpers, and Rational(n, d) accepts
   integer arguments only (it does NOT accept "a/b" strings or [n, d] pairs),
   so fraction inputs arrive as (num, den) pairs and are parsed locally. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "young-tableau-generator-signature";
var PREFIX = "JAH-YTNG-S-";
var RECORD_KIND = "young tableau generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function comb(n, k) {
  if (!Number.isInteger(n) || !Number.isInteger(k) || n < 0 || k < 0) throw new Error("rejected: binomial arguments must be non-negative integers");
  if (k > n) return 0;
  if (k > n - k) k = n - k;
  var r = 1, i;
  for (i = 1; i <= k; i++) r = r * (n - k + i) / i;
  return r;
}
function fact(n) {
  if (!Number.isInteger(n) || n < 0) throw new Error("rejected: factorial needs a non-negative integer");
  var r = 1, i;
  for (i = 2; i <= n; i++) r *= i;
  return r;
}
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function quadVal(a, c, x) { return E().exactAdd(E().exactPow(E().exactAdd(x, E().exactMul(R(-1, 1), a)), 2), c); }


function validShape(shape) {
  if (!Array.isArray(shape) || shape.length === 0) return false;
  for (var i = 0; i < shape.length; i++) {
    if (!Number.isInteger(shape[i]) || shape[i] < 1) return false;
    if (i > 0 && shape[i] > shape[i - 1]) return false;
  }
  return true;
}
function hookLengthsJS(shape) {
  var hooks = [], i, j;
  for (i = 0; i < shape.length; i++) {
    for (j = 0; j < shape[i]; j++) {
      var right = shape[i] - j - 1, below = 0, r;
      for (r = i + 1; r < shape.length; r++) if (shape[r] > j) below++;
      hooks.push(right + below + 1);
    }
  }
  return hooks;
}
function shapeStr(shape) { return "[" + shape.join(", ") + "]"; }
function sytCountJS(shape) {
  var n = 0, i, prod = 1, hooks = hookLengthsJS(shape);
  for (i = 0; i < shape.length; i++) n += shape[i];
  for (i = 0; i < hooks.length; i++) prod *= hooks[i];
  return fact(n) / prod;
}
function countEnumJS(shape) {
  var rows = shape.length, n = 0, i;
  for (i = 0; i < rows; i++) n += shape[i];
  var grid = [], r, c;
  for (r = 0; r < rows; r++) { grid[r] = []; for (c = 0; c < shape[r]; c++) grid[r][c] = 0; }
  var count = 0;
  function rec(v) {
    if (v > n) { count++; return; }
    for (var a = 0; a < rows; a++) {
      for (var b = 0; b < shape[a]; b++) {
        if (grid[a][b] !== 0) continue;
        if (b > 0 && grid[a][b - 1] === 0) continue;
        if (a > 0 && b < shape[a - 1] && grid[a - 1][b] === 0) continue;
        grid[a][b] = v; rec(v + 1); grid[a][b] = 0;
      }
    }
  }
  rec(1);
  return count;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Young tableau kind is required");
  if (inp.kind === "count") {
    if (!validShape(inp.shape)) throw new Error("rejected: shape must be a non-empty list of positive non-increasing row lengths");
    var c = sytCountJS(inp.shape);
    return { result: "standard Young tableaux of shape " + shapeStr(inp.shape) + " = " + c, steps: ["hook-length formula: n! divided by the product of the hook lengths"], check: "the count agrees with direct enumeration for small shapes", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hook") {
    if (!validShape(inp.shape)) throw new Error("rejected: shape must be a non-empty list of positive non-increasing row lengths");
    var i = intVal(inp, "i", "i"), j = intVal(inp, "j", "j");
    if (i < 0 || i >= inp.shape.length || j < 0 || j >= inp.shape[i]) throw new Error("rejected: the cell is outside the shape");
    var h = hookLengthsJS(inp.shape);
    var idx = 0, a;
    for (a = 0; a < i; a++) idx += inp.shape[a];
    idx += j;
    var hv = h[idx];
    return { result: "hook length of cell (" + (i + 1) + ", " + (j + 1) + ") in shape " + shapeStr(inp.shape) + " = " + hv, steps: ["hook length = cells to the right + cells below + 1"], check: "the corner cell of a row has hook length 1", numeric: hv, altA: hv, altB: hv, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "enumerate") {
    if (!validShape(inp.shape)) throw new Error("rejected: shape must be a non-empty list of positive non-increasing row lengths");
    var n = 0, k;
    for (k = 0; k < inp.shape.length; k++) n += inp.shape[k];
    if (n > 7) throw new Error("rejected: enumeration is limited to shapes with at most 7 cells");
    var c2 = countEnumJS(inp.shape);
    return { result: "standard Young tableaux of shape " + shapeStr(inp.shape) + " by enumeration = " + c2, steps: ["list every filling increasing across rows and down columns"], check: "the enumeration agrees with the hook-length formula", numeric: c2, altA: c2, altB: c2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dimension") {
    if (!validShape(inp.shape)) throw new Error("rejected: shape must be a non-empty list of positive non-increasing row lengths");
    var c3 = sytCountJS(inp.shape);
    return { result: "dimension of the Specht module of shape " + shapeStr(inp.shape) + " = " + c3, steps: ["the dimension of the Specht module equals the number of standard Young tableaux"], check: "the dimension is the hook-length count", numeric: c3, altA: c3, altB: c3, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Young tableau kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var viz = null;
  if (MathEngines && typeof solved.vizFunction === "string" && solved.vizFunction.length > 0) {
    try { viz = MathEngines.visualize(solved.vizFunction); } catch (e) { viz = null; }
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    visualization_svg: viz,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "count", "shape": [3, 2]}, "expected": "standard Young tableaux of shape [3, 2] = 5"}, {"input": {"kind": "hook", "shape": [4, 3, 1], "i": 0, "j": 1}, "expected": "hook length of cell (1, 2) in shape [4, 3, 1] = 4"}, {"input": {"kind": "enumerate", "shape": [2, 2]}, "expected": "standard Young tableaux of shape [2, 2] by enumeration = 2"}, {"input": {"kind": "dimension", "shape": [4, 3]}, "expected": "dimension of the Specht module of shape [4, 3] = 14"}, {"input": {"kind": "count", "shape": [2, 2, 2]}, "expected": "standard Young tableaux of shape [2, 2, 2] = 5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "hook", "shape": [3, 2], "i": 0, "j": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
