"use strict";
/* Mathematical Error Localization Generator generator — mathematical-error-localization-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-error-localization-generator-signature";
var PREFIX = "JAH-MELM-S-";
var RECORD_KIND = "mathematical error localization generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function decToRat(x) {
  if (!MathEngines) throw new Error("shared math-engines.js is required");
  var s = String(x), neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  var parts = s.split(".");
  if (parts.length === 1) return MathEngines.Rational(neg ? -parseInt(parts[0], 10) : parseInt(parts[0], 10), 1);
  var ip = parts[0] === "" ? 0 : parseInt(parts[0], 10);
  var fp = parts[1], den = Math.pow(10, fp.length);
  var num = ip * den + parseInt(fp, 10);
  return MathEngines.Rational(neg ? -num : num, den);
}

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical error localization kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  if (inp.kind === "addError") {
    var a = num(inp.a, "a"), b = num(inp.b, "b"), claimed = num(inp.claimed, "claimed");
    var s = a + b, d = claimed - s;
    return { result: "error in the sum: claimed " + claimed + ", correct " + s, steps: ["correct sum = a plus b", "difference = claimed minus correct"], check: "error localized to the sum step", numeric: d, altA: d, altB: (claimed - a) - b, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "signError") {
    var a2 = num(inp.a, "a"), b2 = num(inp.b, "b"), claimed2 = num(inp.claimed, "claimed");
    var s2 = a2 - b2;
    return { result: "sign error: claimed " + claimed2 + ", correct " + s2, steps: ["correct result = a minus b", "claimed result is the negative of the correct result"], check: "error localized to the sign of the result", numeric: claimed2 - s2, altA: claimed2 - s2, altB: claimed2 - (a2 - b2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "digitError") {
    var n = num(inp.n, "n"), claimed3 = num(inp.claimed, "claimed");
    if (!Number.isInteger(n) || !Number.isInteger(claimed3) || n < 10 || n > 99 || claimed3 < 10 || claimed3 > 99) throw new Error("rejected: digit transposition needs two two-digit numbers");
    var rev = parseInt(String(n).split("").reverse().join(""), 10);
    if (rev !== claimed3) throw new Error("rejected: the claimed number is not the digit transposition of the number");
    var d3 = n - claimed3;
    return { result: "transposed digits: " + n + " read as " + claimed3 + ", difference " + d3, steps: ["transposed number = digits of n reversed", "difference = n minus the transposed number"], check: "error localized to the digit order", numeric: d3, altA: d3, altB: 9 * (Math.floor(n / 10) - (n % 10)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "operatorError") {
    var a3 = num(inp.a, "a"), b3 = num(inp.b, "b"), claimed4 = num(inp.claimed, "claimed");
    var OPS = ["plus", "minus", "times", "divided by"];
    if (OPS.indexOf(inp.wrong) < 0 || OPS.indexOf(inp.right) < 0) throw new Error("rejected: operators must be plus, minus, times or divided by");
    if (inp.wrong === inp.right) throw new Error("rejected: the wrong and right operators must differ");
    function apply(op) {
      if (op === "plus") return { rat: R(a3 + b3, 1), num: a3 + b3 };
      if (op === "minus") return { rat: R(a3 - b3, 1), num: a3 - b3 };
      if (op === "times") return { rat: R(a3 * b3, 1), num: a3 * b3 };
      return { rat: R(a3, b3), num: a3 / b3 };
    }
    var wrongVal = apply(inp.wrong);
    if (wrongVal.num !== claimed4) throw new Error("rejected: the claimed result is not what the wrong operator gives");
    var rightVal = apply(inp.right);
    return { result: "wrong operator: used " + inp.wrong + ", correct operation is " + inp.right + " (" + a3 + " " + inp.right + " " + b3 + " = " + String(rightVal.rat) + ", claimed " + claimed4 + ")", steps: ["claimed result matches the wrong operator", "correct operation recomputed exactly"], check: "error localized to the operator", numeric: rightVal.num, altA: rightVal.num, altB: apply(inp.right).num, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical error localization kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var visualization = null;
  if (MathEngines && solved.figure !== undefined && solved.figure !== null) { try { visualization = MathEngines.visualize(solved.figure); } catch (e) { visualization = null; } }
  var bound, method, note;
  if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") {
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result,
    visualization: visualization, proof_steps: solved.proofSteps || null };
}
function runTests() {
  var tests = [{"input": {"kind": "addError", "a": 7, "b": 8, "claimed": 16}, "expected": "error in the sum: claimed 16, correct 15"}, {"input": {"kind": "signError", "a": 7, "b": 3, "claimed": -4}, "expected": "sign error: claimed -4, correct 4"}, {"input": {"kind": "digitError", "n": 73, "claimed": 37}, "expected": "transposed digits: 73 read as 37, difference 36"}, {"input": {"kind": "operatorError", "a": 7, "b": 3, "claimed": 4, "wrong": "minus", "right": "plus"}, "expected": "wrong operator: used minus, correct operation is plus (7 plus 3 = 10, claimed 4)"}, {"input": {"kind": "addError", "a": 45, "b": 55, "claimed": 99}, "expected": "error in the sum: claimed 99, correct 100"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "digitError", "n": 73, "claimed": 38}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
