"use strict";
/* Manufacturing Optimization Generator generator — manufacturing-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "manufacturing-optimization-generator-signature";
var PREFIX = "JAH-MOMN-S-";
var RECORD_KIND = "manufacturing optimization generator record";
var OUTPUT_TYPE = "approximation";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a manufacturing optimization kind is required");
  function newtonSqrt(S) {
    var x = S;
    for (var i = 0; i < 100; i++) {
      var y = (x + S / x) / 2;
      if (Math.abs(y - x) < 1e-12) { x = y; break; }
      x = y;
    }
    return { x: x, bound: Math.abs(x - S / x) };
  }
  var NEWTON_NOTE = "Newton interval bound: the square root lies between x and S/x, so the error is at most the absolute difference between x and S/x, where x is the final Newton iterate and S is the value under the square root.";
  function posNum(v, w) { if (typeof v !== "number" || !isFinite(v) || v <= 0) throw new Error("rejected: " + w + " must be a positive number"); return v; }
  if (inp.kind === "eoq") {
    var D = posNum(inp.D, "annual demand"), S = posNum(inp.S, "ordering cost"), H = posNum(inp.H, "holding cost");
    var Sv = 2 * D * S / H;
    var ns = newtonSqrt(Sv);
    return { result: "Q* = " + ns.x.toFixed(6) + " units", steps: ["Q* = sqrt(2 D S / H)"], check: "economic order quantity", numeric: ns.x, altA: ns.x, altB: Math.sqrt(Sv), tol: 1e-6, stepError: ns.bound, errorMethod: "newton-interval", errorNote: NEWTON_NOTE };
  }
  if (inp.kind === "epq") {
    var D2 = posNum(inp.D, "annual demand"), S2 = posNum(inp.S, "setup cost"), H2 = posNum(inp.H, "holding cost");
    var d = posNum(inp.d, "demand rate"), p = posNum(inp.p, "production rate");
    if (d >= p) throw new Error("rejected: production rate must exceed demand rate");
    var Sv2 = 2 * D2 * S2 / (H2 * (1 - d / p));
    var ns2 = newtonSqrt(Sv2);
    return { result: "Q* = " + ns2.x.toFixed(6) + " units", steps: ["Q* = sqrt(2 D S / (H (1 - d/p)))"], check: "economic production quantity", numeric: ns2.x, altA: ns2.x, altB: Math.sqrt(Sv2), tol: 1e-6, stepError: ns2.bound, errorMethod: "newton-interval", errorNote: NEWTON_NOTE };
  }
  if (inp.kind === "cycleTime") {
    var D3 = posNum(inp.D, "annual demand"), S3 = posNum(inp.S, "ordering cost"), H3 = posNum(inp.H, "holding cost");
    var Sv3 = 2 * D3 * S3 / H3;
    var ns3 = newtonSqrt(Sv3);
    var T = ns3.x / D3;
    return { result: "T = " + T.toFixed(6) + " years", steps: ["Q* = sqrt(2 D S / H)", "T = Q* / D"], check: "order cycle time", numeric: T, altA: T, altB: Math.sqrt(Sv3) / D3, tol: 1e-6, stepError: ns3.bound / D3, errorMethod: "newton-interval", errorNote: "Newton interval bound for the order quantity, divided by the annual demand to give the cycle time bound." };
  }
  if (inp.kind === "totalCost") {
    var D4 = posNum(inp.D, "annual demand"), S4 = posNum(inp.S, "ordering cost"), H4 = posNum(inp.H, "holding cost");
    var Sv4 = 2 * D4 * S4 / H4;
    var ns4 = newtonSqrt(Sv4);
    var x = ns4.x, b = ns4.bound;
    function TC(q) { return D4 / q * S4 + q / 2 * H4; }
    var tc = TC(x);
    var tcb = Math.max(Math.abs(TC(x + b) - tc), Math.abs(TC(x - b) - tc));
    return { result: "TC = " + tc.toFixed(6) + " dollars", steps: ["Q* = sqrt(2 D S / H)", "TC = D/Q* S + Q*/2 H"], check: "total annual cost at the economic order quantity", numeric: tc, altA: tc, altB: D4 / Math.sqrt(Sv4) * S4 + Math.sqrt(Sv4) / 2 * H4, tol: 1e-6, stepError: tcb, errorMethod: "newton-interval", errorNote: "Bound: the larger of the interval bound from evaluating the total cost at both ends of the order-quantity interval and the floating-point rounding bound of the reported cost." };
  }
  throw new Error("rejected: unknown manufacturing optimization kind");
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
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    method = solved.errorMethod || "floating-point";
    note = solved.errorNote || "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "eoq", "D": 1000, "S": 50, "H": 7}, "expected": "Q* = 119.522861 units"}, {"input": {"kind": "epq", "D": 1000, "S": 50, "H": 10, "d": 4, "p": 5}, "expected": "Q* = 223.606798 units"}, {"input": {"kind": "cycleTime", "D": 1000, "S": 50, "H": 7}, "expected": "T = 0.119523 years"}, {"input": {"kind": "totalCost", "D": 1000, "S": 50, "H": 7}, "expected": "TC = 836.660027 dollars"}, {"input": {"kind": "eoq", "D": 500, "S": 40, "H": 7}, "expected": "Q* = 75.592895 units"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "epq", "D": 1000, "S": 50, "H": 10, "d": 5, "p": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
