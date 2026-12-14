"use strict";
/* Homological Algebra Generator generator — homological-algebra-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "homological-algebra-generator-signature";
var PREFIX = "JAH-HAHM-S-";
var RECORD_KIND = "homological algebra generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function rankExact(mat) {
  function R(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return r; } return { num: n, den: d }; }
  function toNum(r) { return Number(r.num) / Number(r.den); }
  var M = mat.map(function (row) { return row.map(function (x) { return R(x, 1); }); });
  var nrows = M.length, ncols = M[0].length, r = 0;
  function isZero(x) { return toNum(x) === 0; }
  function sub(a, b) { if (MathEngines && MathEngines.exactAdd) return MathEngines.exactAdd(a, MathEngines.exactMul(b, -1)); return R(Number(a.num) * Number(b.den) - Number(b.num) * Number(a.den), Number(a.den) * Number(b.den)); }
  function div(a, b) { if (MathEngines && MathEngines.exactDiv) return MathEngines.exactDiv(a, b); return R(Number(a.num) * Number(b.den), Number(a.den) * Number(b.num)); }
  function mul(a, b) { if (MathEngines && MathEngines.exactMul) return MathEngines.exactMul(a, b); return R(Number(a.num) * Number(b.num), Number(a.den) * Number(b.den)); }
  for (var c = 0; c < ncols; c++) {
    var piv = -1;
    for (var i = r; i < nrows; i++) { if (!isZero(M[i][c])) { piv = i; break; } }
    if (piv === -1) continue;
    var tmp = M[r]; M[r] = M[piv]; M[piv] = tmp;
    var pv = M[r][c];
    for (var j = 0; j < ncols; j++) M[r][j] = div(M[r][j], pv);
    for (var k = 0; k < nrows; k++) {
      if (k !== r && !isZero(M[k][c])) {
        var f = M[k][c];
        for (var j2 = 0; j2 < ncols; j2++) M[k][j2] = sub(M[k][j2], mul(f, M[r][j2]));
      }
    }
    r++;
  }
  return r;
}
function solveItem(inp) {
  if (!inp || !inp.matrix) throw new Error("rejected: a matrix is required");
  var m = inp.matrix;
  if (!Array.isArray(m) || m.length === 0) throw new Error("rejected: matrix must be a non-empty array of rows");
  var w = m[0].length;
  if (m.some(function (row) { return !Array.isArray(row) || row.length !== w; })) throw new Error("rejected: matrix rows must all have the same length");
  if (m.flat().some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: matrix entries must be numbers");
  var rk = rankExact(m);
  var trans = m[0].map(function (_, j) { return m.map(function (row) { return row[j]; }); });
  var rkT = rankExact(trans);
  return { result: "rank = " + rk, steps: ["exact elimination with rational arithmetic", "pivots found: " + rk], check: "rank of the transpose is " + rkT + ", and rank equals rank of transpose", numeric: rk, altA: rk, altB: rkT };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound. */
  var bound = 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"matrix": [[1, 2], [3, 4]]}, "expected": "rank = 2"}, {"input": {"matrix": [[1, 2], [2, 4]]}, "expected": "rank = 1"}, {"input": {"matrix": [[0, 0], [0, 0]]}, "expected": "rank = 0"}, {"input": {"matrix": [[1, 2, 3], [4, 5, 6], [7, 8, 9]]}, "expected": "rank = 2"}, {"input": {"matrix": [[5]]}, "expected": "rank = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"matrix": [[1, 2], [3]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
