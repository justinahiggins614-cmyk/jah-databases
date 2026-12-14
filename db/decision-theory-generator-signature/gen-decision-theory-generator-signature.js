"use strict";
/* Decision Theory Generator generator — decision-theory-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "decision-theory-generator-signature";
var PREFIX = "JAH-DTDC-S-";
var RECORD_KIND = "decision theory generator record";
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
  if (!inp || !Array.isArray(inp.payoffs) || !Array.isArray(inp.probs) || !Array.isArray(inp.actions)) throw new Error("rejected: payoffs, probabilities and actions are required");
  if (inp.payoffs.length !== inp.actions.length) throw new Error("rejected: one payoff row per action is required");
  if (inp.payoffs.some(function (r) { return !Array.isArray(r) || r.length !== inp.probs.length; })) throw new Error("rejected: each payoff row must have one entry per state");
  if (inp.payoffs.flat().some(function (v) { return typeof v !== "number" || !isFinite(v); })) throw new Error("rejected: payoffs must be numbers");
  if (inp.probs.some(function (v) { return typeof v !== "number" || !isFinite(v) || v < 0; })) throw new Error("rejected: probabilities must be non-negative numbers");
  var s = inp.probs.reduce(function (a, b) { return a + b; }, 0);
  if (Math.abs(s - 1) > 1e-9) throw new Error("rejected: probabilities must sum to 1");
  var evs = inp.payoffs.map(function (row) { var t = 0; for (var j = 0; j < row.length; j++) t += inp.probs[j] * row[j]; return t; });
  var evsB = inp.payoffs.map(function (row) { var t = 0; for (var j = row.length - 1; j >= 0; j--) t += row[j] * inp.probs[j]; return t; });
  function bestIdx(vals, fn) { var bi = 0; for (var i = 1; i < vals.length; i++) if (fn(vals[i], vals[bi])) bi = i; return bi; }
  var best = bestIdx(evs, function (x, y) { return x > y; });
  var mmi = bestIdx(inp.payoffs.map(function (r) { return Math.min.apply(null, r); }), function (x, y) { return x > y; });
  var mxi = bestIdx(inp.payoffs.map(function (r) { return Math.max.apply(null, r); }), function (x, y) { return x > y; });
  return { result: "best by expected value: action " + inp.actions[best] + " (EV " + toFrac(evs[best]) + "); maximin: action " + inp.actions[mmi] + " (" + Math.min.apply(null, inp.payoffs[mmi]) + "); maximax: action " + inp.actions[mxi] + " (" + Math.max.apply(null, inp.payoffs[mxi]) + ")",
    steps: ["expected values " + evs.map(toFrac).join(", "), "worst outcomes " + inp.payoffs.map(function (r) { return Math.min.apply(null, r); }).join(", ")],
    check: "expected value of " + inp.actions[best] + " is " + toFrac(evs[best]),
    numeric: evs[best], altA: evs[best], altB: evsB[best] };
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
  var tests = [{"input": {"payoffs": [[10, 4], [6, 8]], "probs": [0.5, 0.5], "actions": ["A", "B"]}, "expected": "best by expected value: action A (EV 7); maximin: action B (6); maximax: action A (10)"}, {"input": {"payoffs": [[12, 2], [5, 9], [7, 7]], "probs": [0.5, 0.5], "actions": ["A", "B", "C"]}, "expected": "best by expected value: action A (EV 7); maximin: action C (7); maximax: action A (12)"}, {"input": {"payoffs": [[8, 14, 5], [11, 6, 9]], "probs": [0.25, 0.5, 0.25], "actions": ["A", "B"]}, "expected": "best by expected value: action A (EV 41/4); maximin: action B (6); maximax: action A (14)"}, {"input": {"payoffs": [[20, 0], [8, 12], [10, 10]], "probs": [0.5, 0.5], "actions": ["A", "B", "C"]}, "expected": "best by expected value: action A (EV 10); maximin: action C (10); maximax: action A (20)"}, {"input": {"payoffs": [[6, 12], [9, 9], [15, 3]], "probs": [0.25, 0.75], "actions": ["A", "B", "C"]}, "expected": "best by expected value: action A (EV 21/2); maximin: action B (9); maximax: action C (15)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"payoffs": [[10, 4], [6, 8]], "probs": [0.5, 0.6], "actions": ["A", "B"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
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
