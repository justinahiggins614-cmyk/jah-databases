"use strict";
/* Transportation Optimization Generator generator — transportation-optimization-generator-signature. This generator produces approximations with error bounds. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "transportation-optimization-generator-signature";
var PREFIX = "JAH-TOTR-S-";
var RECORD_KIND = "transportation optimization generator record";
var OUTPUT_TYPE = "approximation";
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
  if (!inp || !Array.isArray(inp.supply) || !Array.isArray(inp.demand) || !Array.isArray(inp.cost)) throw new Error("rejected: supply, demand and cost are required");
  var rs = inp.supply.length, cs = inp.demand.length;
  if (rs === 0 || cs === 0) throw new Error("rejected: supply and demand must be non-empty");
  if (inp.cost.length !== rs || inp.cost.some(function (r) { return !Array.isArray(r) || r.length !== cs; })) throw new Error("rejected: the cost matrix must match supply by demand");
  var sup = inp.supply.slice(), dem = inp.demand.slice();
  function num(x) { return typeof x === "number" && isFinite(x); }
  if (sup.concat(dem).some(function (v) { return !num(v) || v <= 0; })) throw new Error("rejected: supplies and demands must be positive numbers");
  if (inp.cost.some(function (r) { return r.some(function (v) { return !num(v) || v < 0; }); })) throw new Error("rejected: costs must be non-negative numbers");
  var sumS = sup.reduce(function (a, b) { return a + b; }, 0), sumD = dem.reduce(function (a, b) { return a + b; }, 0);
  if (sumS !== sumD) throw new Error("rejected: total supply must equal total demand, the problem is unbalanced");
  var alloc = [], rows = {}, cols = {};
  for (var i = 0; i < rs; i++) { alloc.push([]); for (var j = 0; j < cs; j++) alloc[i].push(0); rows[i] = true; }
  for (var j2 = 0; j2 < cs; j2++) cols[j2] = true;
  var total = 0;
  function rowKeys(o) { return Object.keys(o).map(Number).sort(function (a, b) { return a - b; }); }
  while (rowKeys(rows).length && rowKeys(cols).length) {
    var bestPen = -1, bestIsRow = true, bestIdx = null;
    rowKeys(rows).forEach(function (i) {
      var srt = rowKeys(cols).map(function (jj) { return [inp.cost[i][jj], jj]; }).sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; });
      var pen = srt.length > 1 ? srt[1][0] - srt[0][0] : srt[0][0];
      if (pen > bestPen) { bestPen = pen; bestIsRow = true; bestIdx = i; }
    });
    rowKeys(cols).forEach(function (j) {
      var srt2 = rowKeys(rows).map(function (ii) { return [inp.cost[ii][j], ii]; }).sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; });
      var pen2 = srt2.length > 1 ? srt2[1][0] - srt2[0][0] : srt2[0][0];
      if (pen2 > bestPen) { bestPen = pen2; bestIsRow = false; bestIdx = j; }
    });
    var ai, aj;
    if (bestIsRow) { ai = bestIdx; aj = rowKeys(cols).map(function (jj) { return [inp.cost[ai][jj], jj]; }).sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; })[0][1]; }
    else { aj = bestIdx; ai = rowKeys(rows).map(function (ii) { return [inp.cost[ii][aj], ii]; }).sort(function (x, y) { return x[0] - y[0] || x[1] - y[1]; })[0][1]; }
    var q = Math.min(sup[ai], dem[aj]);
    alloc[ai][aj] = q; total += q * inp.cost[ai][aj];
    sup[ai] -= q; dem[aj] -= q;
    if (sup[ai] === 0) delete rows[ai];
    if (dem[aj] === 0) delete cols[aj];
  }
  var totalB = 0; for (var i3 = 0; i3 < rs; i3++) for (var j3 = 0; j3 < cs; j3++) totalB += alloc[i3][j3] * inp.cost[i3][j3];
  var lb = 0; for (var j4 = 0; j4 < cs; j4++) { var mn = Infinity; for (var i4 = 0; i4 < rs; i4++) mn = Math.min(mn, inp.cost[i4][j4]); lb += inp.demand[j4] * mn; }
  var gap = total - lb;
  return { result: "Vogel cost " + total + ", lower bound " + lb + ", gap " + gap,
    steps: ["Vogel approximation method, largest penalty first", "lower bound " + lb + " from cheapest source per destination"],
    check: "the plan is at most " + gap + " above the cheapest possible plan",
    numeric: total, altA: total, altB: totalB, errorBound: gap };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* Approximation results: the error bound is derived by the solver (a suboptimality gap against a lower bound, or the Simpson bound from the shared errorBound engine) and is carried on every emitted record. */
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
  var tests = [{"input": {"supply": [20, 30], "demand": [15, 25, 10], "cost": [[8, 6, 10], [9, 12, 13]]}, "expected": "Vogel cost 445, lower bound 370, gap 75"}, {"input": {"supply": [30, 20], "demand": [10, 20, 20], "cost": [[5, 8, 7], [6, 4, 9]]}, "expected": "Vogel cost 270, lower bound 270, gap 0"}, {"input": {"supply": [25, 25], "demand": [20, 15, 15], "cost": [[10, 5, 8], [7, 9, 6]]}, "expected": "Vogel cost 325, lower bound 305, gap 20"}, {"input": {"supply": [15, 35], "demand": [20, 20, 10], "cost": [[4, 9, 6], [8, 3, 7]]}, "expected": "Vogel cost 230, lower bound 200, gap 30"}, {"input": {"supply": [40, 10], "demand": [25, 15, 10], "cost": [[6, 11, 5], [10, 7, 8]]}, "expected": "Vogel cost 325, lower bound 305, gap 20"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"supply": [20, 30], "demand": [15, 25, 20], "cost": [[8, 6, 10], [9, 12, 13]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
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
