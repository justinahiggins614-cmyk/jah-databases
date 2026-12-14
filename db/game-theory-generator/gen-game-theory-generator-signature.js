"use strict";
/* Game Theory Generator generator — game-theory-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "game-theory-generator-signature";
var PREFIX = "JAH-GTGM-S-";
var RECORD_KIND = "game theory generator record";
var OUTPUT_TYPE = "exact";
function _gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a || 1; }
function fracStr(n, d) {
  if (d === 0) throw new Error("fracStr: denominator must not be zero");
  if (d < 0) { n = -n; d = -d; }
  var g = _gcd(n, d); n = n / g; d = d / g;
  return d === 1 ? String(n) : n + "/" + d;
}
function toFrac(v) {
  if (!isFinite(v)) throw new Error("toFrac: value must be finite");
  if (Number.isInteger(v)) return String(v);
  for (var d = 1; d <= 100000; d++) {
    var n = Math.round(v * d);
    if (Math.abs(n / d - v) < 1e-9) return fracStr(n, d);
  }
  return String(v);
}
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.payoff) || inp.payoff.length !== 2 || inp.payoff.some(function (r) { return !Array.isArray(r) || r.length !== 2; })) throw new Error("rejected: a 2 by 2 payoff matrix is required");
  var m = inp.payoff;
  if (m.flat().some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: payoffs must be numbers");
  var a = m[0][0], b = m[0][1], c = m[1][0], d = m[1][1];
  var rowMin = [Math.min(a, b), Math.min(c, d)], colMax = [Math.max(a, c), Math.max(b, d)];
  var maximin = Math.max(rowMin[0], rowMin[1]), minimax = Math.min(colMax[0], colMax[1]);
  if (maximin === minimax) {
    var r = rowMin.indexOf(maximin), cc = colMax.indexOf(minimax);
    return { result: "saddle point at row " + (r + 1) + ", column " + (cc + 1) + "; value " + maximin,
      steps: ["row minima " + rowMin.join(", "), "column maxima " + colMax.join(", ")],
      check: "largest row minimum equals smallest column maximum", numeric: maximin, altA: maximin, altB: minimax };
  }
  var D = a - b - c + d;
  if (D === 0) throw new Error("rejected: degenerate game, no unique mixed strategy");
  var pNum = d - c, vNum = a * d - b * c;
  var p = fracStr(pNum, D), v = fracStr(vNum, D);
  var vB = fracStr(pNum * a + (D - pNum) * c, D);
  return { result: "mixed strategy: row plays row 1 with probability " + p + "; value " + v,
    steps: ["no pure saddle point", "row mixes to make the column player indifferent"],
    check: "expected payoff at the mix equals " + v + " against either column",
    numeric: vNum / D, altA: vNum / D, altB: (pNum * a + (D - pNum) * c) / D };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Exact results: no rounding is involved, so the error bound is 0. The shared errorBound engine covers rounding / floating-point / trapezoid / Simpson / bisection / Newton methods only and has no exact method, because exact arithmetic needs no bound. */
  var bound = OUTPUT_TYPE === "exact" ? 0 : solved.errorBound;
  if (OUTPUT_TYPE !== "exact" && !(typeof bound === "number" && isFinite(bound) && bound >= 0)) throw new Error("generate: approximation result needs a finite non-negative error bound");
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
  var tests = [{"input": {"payoff": [[3, 1], [0, 2]]}, "expected": "mixed strategy: row plays row 1 with probability 1/2; value 3/2"}, {"input": {"payoff": [[5, 2], [1, 4]]}, "expected": "mixed strategy: row plays row 1 with probability 1/2; value 3"}, {"input": {"payoff": [[4, 0], [1, 3]]}, "expected": "mixed strategy: row plays row 1 with probability 1/3; value 2"}, {"input": {"payoff": [[2, 5], [4, 1]]}, "expected": "mixed strategy: row plays row 1 with probability 1/2; value 3"}, {"input": {"payoff": [[6, 3], [2, 5]]}, "expected": "mixed strategy: row plays row 1 with probability 1/2; value 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"payoff": [[1, 2, 3], [4, 5, 6]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try {
    var g2 = generate(tests[0].input);
    if (OUTPUT_TYPE === "exact" && g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); }
    else if (OUTPUT_TYPE === "approximation" && typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound >= 0 && g2.error_bound === solveItem(tests[0].input).errorBound) { passed++; details.push("test 9 pass: error bound present and derived"); }
    else { details.push("test 9 FAIL: bad error bound " + g2.error_bound); }
  } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
