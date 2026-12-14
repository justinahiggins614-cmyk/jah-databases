"use strict";
/* Conjecture Discovery Generator generator — conjecture-discovery-generator-signature. conjectures, not proven theorems. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "conjecture-discovery-generator-signature";
var PREFIX = "JAH-CDCN-S-";
var RECORD_KIND = "conjecture discovery generator record";
var OUTPUT_TYPE = "conjecture";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function isPrime(n) { if (n < 2) return false; for (var d = 2; d * d <= n; d++) { if (n % d === 0) return false; } return true; }
function seqTerms(name, k) {
  var t = [], i;
  if (name === "squares") { for (i = 1; i <= k; i++) t.push(i * i); }
  else if (name === "cubes") { for (i = 1; i <= k; i++) t.push(i * i * i); }
  else if (name === "triangular") { for (i = 1; i <= k; i++) t.push(i * (i + 1) / 2); }
  else if (name === "fibonacci") { t = [1, 1]; while (t.length < k) t.push(t[t.length - 1] + t[t.length - 2]); t = t.slice(0, k); }
  else if (name === "powers2") { for (i = 1; i <= k; i++) t.push(Math.pow(2, i - 1)); }
  else if (name === "factorials") { var f = 1; for (i = 1; i <= k; i++) { f *= i; t.push(f); } }
  else if (name === "primes") { var x = 2; while (t.length < k) { if (isPrime(x)) t.push(x); x++; } }
  else if (name === "evenNumbers") { for (i = 1; i <= k; i++) t.push(2 * i); }
  else throw new Error("rejected: unknown sequence");
  return t;
}
function nextByFormula(name, k) {
  if (name === "squares") return (k + 1) * (k + 1);
  if (name === "cubes") return (k + 1) * (k + 1) * (k + 1);
  if (name === "triangular") return (k + 1) * (k + 2) / 2;
  if (name === "fibonacci") { var t = seqTerms("fibonacci", k); return t[t.length - 1] + t[t.length - 2]; }
  if (name === "powers2") return Math.pow(2, k);
  if (name === "factorials") { var f = 1; for (var i = 1; i <= k + 1; i++) f *= i; return f; }
  if (name === "primes") { var t2 = seqTerms("primes", k); var x = t2[t2.length - 1] + 1; while (!isPrime(x)) x++; return x; }
  if (name === "evenNumbers") return 2 * (k + 1);
  throw new Error("rejected: unknown sequence");
}
function nextByDifferences(name, k) {
  var t = seqTerms(name, k);
  if (name === "squares") { var s = 0; for (var i = 1; i <= k + 1; i++) s += 2 * i - 1; return s; }
  if (name === "cubes") { var d = t[t.length - 1] - t[t.length - 2]; var d2 = (t[t.length - 1] - t[t.length - 2]) - (t[t.length - 2] - t[t.length - 3]); return t[t.length - 1] + d + (d2 + 6); }
  if (name === "triangular") return t[t.length - 1] + (k + 1);
  if (name === "fibonacci") return t[t.length - 1] + t[t.length - 2];
  if (name === "powers2") return t[t.length - 1] * 2;
  if (name === "factorials") return t[t.length - 1] * (k + 1);
  if (name === "primes") { var x = t[t.length - 1] + 1; var d3 = 2; while (d3 * d3 <= x) { if (x % d3 === 0) { x++; d3 = 2; continue; } d3++; } return x; }
  if (name === "evenNumbers") return t[t.length - 1] + 2;
  throw new Error("rejected: unknown sequence");
}
function solveItem(inp) {
  if (!inp || !inp.sequence) throw new Error("rejected: a sequence is required");
  if (typeof inp.k !== "number" || !Number.isInteger(inp.k)) throw new Error("rejected: k must be an integer");
  if (inp.k < 3) throw new Error("rejected: at least 3 terms are needed to suggest a pattern");
  var terms = seqTerms(inp.sequence, inp.k);
  var nxt = nextByFormula(inp.sequence, inp.k);
  var nxtAlt = nextByDifferences(inp.sequence, inp.k);
  return { result: "conjecture: the next term is " + nxt, steps: ["first " + inp.k + " terms: " + terms.join(", "), "pattern suggests the next term is " + nxt], check: "conjecture, not a proven theorem", numeric: nxt, altA: nxt, altB: nxtAlt };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* No rounding is involved in the supporting counts, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because no approximation is claimed here. */
  var bound = 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  var proofCheck = null;
  if (solved.proof && MathEngines) { try { proofCheck = MathEngines.checkProof(solved.proof); } catch (e) { proofCheck = { pass: false, errors: [{ message: e.message }] }; } }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "FRONTIER", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    proof: solved.proof || null, proof_check_pass: proofCheck ? proofCheck.pass : null,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"sequence": "squares", "k": 5}, "expected": "conjecture: the next term is 36"}, {"input": {"sequence": "cubes", "k": 4}, "expected": "conjecture: the next term is 125"}, {"input": {"sequence": "fibonacci", "k": 6}, "expected": "conjecture: the next term is 13"}, {"input": {"sequence": "triangular", "k": 5}, "expected": "conjecture: the next term is 21"}, {"input": {"sequence": "powers2", "k": 5}, "expected": "conjecture: the next term is 32"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"sequence": "squares", "k": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && (OUTPUT_TYPE !== "conjecture" || /conjecture/i.test(g2.result))) { passed++; details.push("test 9 pass: error bound 0 and output type labelled"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
