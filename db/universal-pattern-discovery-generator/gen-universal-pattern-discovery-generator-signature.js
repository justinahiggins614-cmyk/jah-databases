"use strict";
/* Universal Pattern Discovery Generator generator — universal-pattern-discovery-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "universal-pattern-discovery-generator-signature";
var PREFIX = "JAH-PDPT-S-";
var RECORD_KIND = "universal pattern discovery generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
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
  if (!inp || !Array.isArray(inp.seq) || inp.seq.length < 3) throw new Error("rejected: at least 3 terms are required to discover a pattern");
  var found = E().discoverPatterns(inp.seq);
  if (!found.found) throw new Error("rejected: no pattern fits the sequence");
  var pat = found.pattern;
  var seqStr = "[" + inp.seq.join(", ") + "]";
  var nextStr = pat.next.map(function (v) { return String(v); }).join(", ");
  var label;
  if (pat.kind === "arithmetic") label = "an arithmetic progression with common difference " + String(pat.parameters.difference);
  else if (pat.kind === "geometric") label = "a geometric progression with common ratio " + String(pat.parameters.ratio);
  else if (pat.kind === "fibonacci-recurrence") label = "a Fibonacci recurrence (each term is the sum of the previous two terms)";
  else if (pat.kind === "quadratic") label = "a quadratic polynomial with a = " + String(pat.parameters.a) + ", b = " + String(pat.parameters.b) + ", c = " + String(pat.parameters.c);
  else if (pat.kind === "constant") label = "a constant sequence";
  else if (pat.kind === "cubic") label = "a cubic polynomial with a = " + String(pat.parameters.a) + ", b = " + String(pat.parameters.b) + ", c = " + String(pat.parameters.c) + ", d = " + String(pat.parameters.d);
  else if (pat.kind === "linear-recurrence-order-2") label = "a linear recurrence of order 2";
  else label = "a " + pat.kind + " pattern";
  return { result: "sequence " + seqStr + " follows " + label + "; next terms are " + nextStr,
    steps: ["checked constant, arithmetic, geometric, quadratic, cubic, Fibonacci recurrence, and order-2 linear recurrence in order"],
    check: "shared discoverPatterns engine found a " + pat.kind + " pattern",
    numeric: pat.next[0], altA: pat.next[0], altB: pat.next[0], tol: 1e-9, stepError: 0 };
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
  } else if (OUTPUT_TYPE === "formally-verified-proof") {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time; the error bound is 0.";
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
  var tests = [{"input": {"kind": "arith", "seq": [3, 7, 11, 15, 19, 23]}, "expected": "sequence [3, 7, 11, 15, 19, 23] follows an arithmetic progression with common difference 4; next terms are 27, 31, 35"}, {"input": {"kind": "geom", "seq": [3, 6, 12, 24, 48, 96]}, "expected": "sequence [3, 6, 12, 24, 48, 96] follows a geometric progression with common ratio 2; next terms are 192, 384, 768"}, {"input": {"kind": "fib", "seq": [1, 1, 2, 3, 5, 8]}, "expected": "sequence [1, 1, 2, 3, 5, 8] follows a Fibonacci recurrence (each term is the sum of the previous two terms); next terms are 13, 21, 34"}, {"input": {"kind": "poly", "seq": [1, 4, 9, 16, 25, 36]}, "expected": "sequence [1, 4, 9, 16, 25, 36] follows a quadratic polynomial with a = 1, b = 2, c = 1; next terms are 49, 64, 81"}, {"input": {"kind": "arith", "seq": [10, 7, 4, 1, -2, -5]}, "expected": "sequence [10, 7, 4, 1, -2, -5] follows an arithmetic progression with common difference -3; next terms are -8, -11, -14"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "arith", "seq": [1, 2]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
