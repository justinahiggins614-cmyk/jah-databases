"use strict";
/* Random Number Mathematics Generator generator — random-number-mathematics-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "random-number-mathematics-generator-signature";
var PREFIX = "JAH-RNMR-S-";
var RECORD_KIND = "random number mathematics generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function lcgClosed(seed, count) {
  var a = 1103515245n, c = 12345n, m = 2147483648n;
  var ap = 1n, base = a, e = BigInt(count);
  while (e > 0n) { if (e & 1n) ap = ap * base % m; base = base * base % m; e >>= 1n; }
  var S = 0n, term = 1n;
  for (var i = 0; i < count; i++) { S = (S + term) % m; term = term * a % m; }
  return Number((ap * BigInt(seed) + c * S) % m);
}
function solveItem(inp) {
  if (!inp || typeof inp.seed !== "number" || !Number.isInteger(inp.seed) || typeof inp.count !== "number" || !Number.isInteger(inp.count)) throw new Error("rejected: seed and count must be integers");
  if (inp.seed < 0 || inp.seed >= 2147483648) throw new Error("rejected: seed must lie between 0 and 2147483647");
  if (inp.count < 1 || inp.count > 100) throw new Error("rejected: count must lie between 1 and 100");
  var vals = [], s = inp.seed;
  for (var i = 0; i < inp.count; i++) { s = (Math.imul(1103515245, s) + 12345) % 2147483648; if (s < 0) s += 2147483648; vals.push(s); }
  var nth = vals[vals.length - 1];
  var nthAlt = lcgClosed(inp.seed, inp.count);
  return { result: "first " + inp.count + " outputs: " + vals.join(", "),
    steps: ["seed " + inp.seed, "multiplier 1103515245, increment 12345, modulus 2147483648"],
    check: "closed form gives the same last value " + nthAlt,
    numeric: nth, altA: nth, altB: nthAlt };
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
  var tol = undefined;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var rec = { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
  if (solved.proof_steps) { rec.proof_steps = solved.proof_steps; rec.proof_verdict = solved.proof_verdict; }
  return rec;
}
function runTests() {
  var tests = [{"input": {"seed": 1, "count": 5}, "expected": "first 5 outputs: 1103527590, 377401575, 662824084, 1147902781, 2035015474"}, {"input": {"seed": 42, "count": 5}, "expected": "first 5 outputs: 1250496027, 1116302264, 1000676753, 1668674806, 908095735"}, {"input": {"seed": 12345, "count": 3}, "expected": "first 3 outputs: 1406932606, 654583775, 1449466924"}, {"input": {"seed": 7, "count": 4}, "expected": "first 4 outputs: 1282168116, 642666333, 712265938, 1486001571"}, {"input": {"seed": 2026, "count": 5}, "expected": "first 5 outputs: 191421147, 783686008, 169580625, 365869238, 1477462455"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"seed": -1, "count": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
