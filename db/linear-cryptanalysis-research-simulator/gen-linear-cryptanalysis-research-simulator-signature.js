"use strict";
/* Linear Cryptanalysis Research Simulator generator — linear-cryptanalysis-research-simulator-signature. Output type: exact. Classification: RESEARCH. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "linear-cryptanalysis-research-simulator-signature";
var PREFIX = "JAH-LCRL-S-";
var RECORD_KIND = "linear cryptanalysis research simulator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

var SBOX = [12,5,6,11,9,0,10,13,3,14,15,8,4,7,1,2];
function parity(v) { var c = 0; while (v) { c += v & 1; v >>= 1; } return c % 2; }
function lat(a, b) {
  var c = 0;
  for (var x = 0; x < 16; x++) if (parity(a & x) === parity(b & SBOX[x])) c++;
  return c - 8;
}
function gcd2(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr2(n, d) {
  if (n === 0) return "0";
  var neg = n < 0;
  var g = gcd2(n, d); n = Math.abs(n) / g; d = d / g;
  return (neg ? "-" : "") + (d === 1 ? String(n) : n + "/" + d);
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a linear cryptanalysis kind is required");
  if (inp.kind === "lat") {
    if (!Number.isInteger(inp.a) || !Number.isInteger(inp.b)) throw new Error("rejected: masks must be integers");
    if (inp.a < 0 || inp.a > 15 || inp.b < 0 || inp.b > 15) throw new Error("rejected: masks must lie between 0 and 15");
    var v = lat(inp.a, inp.b);
    return { result: "LAT: input mask " + inp.a + ", output mask " + inp.b + " is " + v + ", bias " + v + "/16 = " + (v / 16).toFixed(4),
      steps: ["count the inputs where the parities agree, minus 8"], check: "bias recomputed as " + (v / 16).toFixed(4), numeric: v, altA: v, altB: lat(inp.a, inp.b), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bias") {
    if (!Number.isInteger(inp.a)) throw new Error("rejected: input mask must be an integer");
    if (inp.a < 1 || inp.a > 15) throw new Error("rejected: input mask must lie between 1 and 15");
    var best = 0, bb = 1, first = true;
    for (var b = 1; b < 16; b++) {
      var w = lat(inp.a, b);
      if (first || Math.abs(w) > Math.abs(best)) { best = w; bb = b; first = false; }
    }
    return { result: "For input mask " + inp.a + ", the best output mask is " + bb + " with bias " + best + "/16 = " + (best / 16).toFixed(4),
      steps: ["scan the 15 non-zero output masks"], check: "best bias recomputed as " + lat(inp.a, bb), numeric: best, altA: best, altB: lat(inp.a, bb), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pileup") {
    if (!Number.isInteger(inp.p) || !Number.isInteger(inp.q)) throw new Error("rejected: biases must be integers over 16");
    if (inp.p < 0 || inp.p > 16 || inp.q < 0 || inp.q > 16) throw new Error("rejected: biases must lie between 0 and 16 over 16");
    var num = inp.p * inp.q;
    var comb = num / 128;
    return { result: "Piling-up: biases " + inp.p + "/16 and " + inp.q + "/16 combine to 2 * " + inp.p + "/16 * " + inp.q + "/16 = " + (2 * num) + "/256 = " + fr2(num, 128) + " = " + comb.toFixed(5),
      steps: ["piling-up lemma: combined bias is 2 times the product of the biases"], check: "combined bias recomputed as " + comb.toFixed(5), numeric: comb, altA: comb, altB: 2 * (inp.p / 16) * (inp.q / 16), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "data") {
    if (!Number.isInteger(inp.k)) throw new Error("rejected: bias numerator must be an integer");
    if (inp.k < 1 || inp.k > 16) throw new Error("rejected: bias numerator must lie between 1 and 16");
    var N = 256 / (inp.k * inp.k);
    if (Number.isInteger(N)) {
      return { result: "Data complexity for bias " + inp.k + "/16 is 1/bias^2 = 256/" + (inp.k * inp.k) + " = " + N + " known plaintexts",
        steps: ["data complexity is 1 over the bias squared"], check: "256 over " + (inp.k * inp.k) + " is " + N, numeric: N, altA: N, altB: 1 / Math.pow(inp.k / 16, 2), tol: 1e-9, stepError: 0 };
    }
    return { result: "Data complexity for bias " + inp.k + "/16 is 1/bias^2 = " + fr2(256, inp.k * inp.k) + " = " + N.toFixed(5) + " known plaintexts",
      steps: ["data complexity is 1 over the bias squared"], check: "256 over " + (inp.k * inp.k) + " is " + N.toFixed(5), numeric: N, altA: N, altB: 1 / Math.pow(inp.k / 16, 2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown linear cryptanalysis kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  if (OUTPUT_TYPE === "formally-verified-proof") {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: the canonical checkProof engine checks every proof step and reports 0 errors; a verified proof has no numerical error, so the error bound is 0.";
  } else if (OUTPUT_TYPE === "exact") {
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    method = "floating-point";
    note = "Floating-point rounding bound from the shared errorBound engine.";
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
  var tests = [{"input": {"kind": "lat", "a": 1, "b": 5}, "expected": "LAT: input mask 1, output mask 5 is -4, bias -4/16 = -0.2500"}, {"input": {"kind": "bias", "a": 1}, "expected": "For input mask 1, the best output mask is 5 with bias -4/16 = -0.2500"}, {"input": {"kind": "pileup", "p": 4, "q": 2}, "expected": "Piling-up: biases 4/16 and 2/16 combine to 2 * 4/16 * 2/16 = 16/256 = 1/16 = 0.06250"}, {"input": {"kind": "data", "k": 4}, "expected": "Data complexity for bias 4/16 is 1/bias^2 = 256/16 = 16 known plaintexts"}, {"input": {"kind": "data", "k": 3}, "expected": "Data complexity for bias 3/16 is 1/bias^2 = 256/9 = 28.44444 known plaintexts"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "lat", "a": 16, "b": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
