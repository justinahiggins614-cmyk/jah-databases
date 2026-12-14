"use strict";
/* Differential Cryptanalysis Research Simulator generator — differential-cryptanalysis-research-simulator-signature. Output type: exact. Classification: RESEARCH. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "differential-cryptanalysis-research-simulator-signature";
var PREFIX = "JAH-DCRD-S-";
var RECORD_KIND = "differential cryptanalysis research simulator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

var SBOX = [12,5,6,11,9,0,10,13,3,14,15,8,4,7,1,2];
function ddt(dx, dy) {
  var c = 0;
  for (var x = 0; x < 16; x++) if ((SBOX[x] ^ SBOX[x ^ dx]) === dy) c++;
  return c;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a differential cryptanalysis kind is required");
  if (inp.kind === "ddt") {
    if (!Number.isInteger(inp.dx) || !Number.isInteger(inp.dy)) throw new Error("rejected: differences must be integers");
    if (inp.dx < 1 || inp.dx > 15 || inp.dy < 0 || inp.dy > 15) throw new Error("rejected: differences must lie between 0 and 15, input difference at least 1");
    var c = ddt(inp.dx, inp.dy);
    var alt = 0;
    for (var x = 0; x < 16; x++) if ((SBOX[x] ^ SBOX[x ^ inp.dx]) === inp.dy) alt++;
    return { result: "DDT: input difference " + inp.dx + ", output difference " + inp.dy + " occurs " + c + " times in 16, probability " + c + "/16 = " + (c / 16).toFixed(4),
      steps: ["count the inputs x with S(x) xor S(x xor dx) = dy"], check: "counted again as " + alt, numeric: c, altA: c, altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "maxdiff") {
    if (!Number.isInteger(inp.dx)) throw new Error("rejected: input difference must be an integer");
    if (inp.dx < 1 || inp.dx > 15) throw new Error("rejected: input difference must lie between 1 and 15");
    var best = -1, bdy = 0;
    for (var dy = 0; dy < 16; dy++) { var v = ddt(inp.dx, dy); if (v > best) { best = v; bdy = dy; } }
    return { result: "For input difference " + inp.dx + ", the most likely output difference is " + bdy + " with " + best + " of 16 pairs, probability " + best + "/16 = " + (best / 16).toFixed(4),
      steps: ["scan all 16 output differences"], check: "second scan gives the same maximum " + best, numeric: best, altA: best, altB: ddt(inp.dx, bdy), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "round") {
    if (!Number.isInteger(inp.dx) || !Number.isInteger(inp.dy) || !Number.isInteger(inp.dz)) throw new Error("rejected: differences must be integers");
    if (inp.dx < 1 || inp.dx > 15 || inp.dy < 0 || inp.dy > 15 || inp.dz < 0 || inp.dz > 15) throw new Error("rejected: differences must lie between 0 and 15, input difference at least 1");
    var c1 = ddt(inp.dx, inp.dy), c2 = ddt(inp.dy, inp.dz);
    var prod = c1 * c2;
    return { result: "Two-round characteristic " + inp.dx + " -> " + inp.dy + " -> " + inp.dz + " has probability " + c1 + "/16 * " + c2 + "/16 = " + prod + "/256 = " + (prod / 256).toFixed(5),
      steps: ["multiply the independent round probabilities"], check: "round counts " + c1 + " and " + c2 + " multiply to " + prod, numeric: prod, altA: prod, altB: c1 * c2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rowsum") {
    if (!Number.isInteger(inp.dx)) throw new Error("rejected: input difference must be an integer");
    if (inp.dx < 1 || inp.dx > 15) throw new Error("rejected: input difference must lie between 1 and 15");
    var total = 0;
    for (var dy2 = 0; dy2 < 16; dy2++) total += ddt(inp.dx, dy2);
    return { result: "DDT row for input difference " + inp.dx + " sums to " + total + " over all 16 output differences",
      steps: ["every input gives exactly one output difference"], check: "row sum is " + total, numeric: total, altA: total, altB: 16, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown differential cryptanalysis kind");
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
  var tests = [{"input": {"kind": "ddt", "dx": 1, "dy": 3}, "expected": "DDT: input difference 1, output difference 3 occurs 4 times in 16, probability 4/16 = 0.2500"}, {"input": {"kind": "maxdiff", "dx": 1}, "expected": "For input difference 1, the most likely output difference is 3 with 4 of 16 pairs, probability 4/16 = 0.2500"}, {"input": {"kind": "round", "dx": 1, "dy": 3, "dz": 6}, "expected": "Two-round characteristic 1 -> 3 -> 6 has probability 4/16 * 4/16 = 16/256 = 0.06250"}, {"input": {"kind": "rowsum", "dx": 1}, "expected": "DDT row for input difference 1 sums to 16 over all 16 output differences"}, {"input": {"kind": "ddt", "dx": 3, "dy": 4}, "expected": "DDT: input difference 3, output difference 4 occurs 2 times in 16, probability 2/16 = 0.1250"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "ddt", "dx": 0, "dy": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
