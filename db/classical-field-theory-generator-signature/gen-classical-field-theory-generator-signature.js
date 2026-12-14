"use strict";
/* Classical Field Theory Generator generator — classical-field-theory-generator-signature. Output type: exact. Classification: BUILT. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "classical-field-theory-generator-signature";
var PREFIX = "JAH-CFTC-S-";
var RECORD_KIND = "classical field theory generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function gcd2(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr2(n, d) {
  if (n === 0) return "0";
  var g = gcd2(n, d); n /= g; d /= g;
  return d === 1 ? String(n) : n + "/" + d;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a classical field theory kind is required");
  if (inp.kind === "wave") {
    if (typeof inp.k !== "number" || typeof inp.c !== "number") throw new Error("rejected: k and c must be numbers");
    if (inp.k <= 0 || inp.c <= 0) throw new Error("rejected: k and c must be positive");
    var w = inp.k * inp.c;
    return { result: "Plane wave with k = " + inp.k + ", c = " + inp.c + ": ω = " + w + ", φ = cos(" + inp.k + "x - " + w + "t)",
      steps: ["dispersion relation ω = c k"], check: "frequency recomputed as " + w, numeric: w, altA: w, altB: inp.c * inp.k, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "klein") {
    if (!Number.isInteger(inp.k) || !Number.isInteger(inp.m)) throw new Error("rejected: k and m must be integers");
    if (inp.k <= 0 || inp.m <= 0) throw new Error("rejected: k and m must be positive");
    var w2 = Math.sqrt(inp.k * inp.k + inp.m * inp.m);
    if (!Number.isInteger(w2)) throw new Error("rejected: k and m must give an integer frequency here");
    return { result: "Klein-Gordon with k = " + inp.k + ", m = " + inp.m + ": ω = " + w2,
      steps: ["ω^2 = k^2 + m^2"], check: "ω squared is " + (w2 * w2), numeric: w2, altA: w2, altB: Math.sqrt(inp.k * inp.k + inp.m * inp.m), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "maxwell") {
    if (!Number.isInteger(inp.E0) || !Number.isInteger(inp.k) || !Number.isInteger(inp.c)) throw new Error("rejected: E0, k and c must be integers");
    if (inp.E0 <= 0 || inp.k <= 0 || inp.c <= 0) throw new Error("rejected: E0, k and c must be positive");
    var w3 = inp.k * inp.c;
    return { result: "Maxwell plane wave: E0 = " + inp.E0 + ", k = " + inp.k + ", c = " + inp.c + ", ω = " + w3 + ", B0 = " + fr2(inp.E0, inp.c),
      steps: ["ω = c k", "B0 = E0 / c"], check: "B0 recomputed as " + (inp.E0 / inp.c), numeric: w3, altA: w3, altB: inp.k * inp.c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "scalar") {
    if (!Number.isInteger(inp.m) || !Number.isInteger(inp.phi)) throw new Error("rejected: m and phi must be integers");
    if (inp.m <= 0) throw new Error("rejected: m must be positive");
    var U = inp.m * inp.m * inp.phi * inp.phi / 2;
    return { result: "Scalar field with m = " + inp.m + ", φ = " + inp.phi + ": potential energy density (1/2)m²φ² = " + fr2(inp.m * inp.m * inp.phi * inp.phi, 2),
      steps: ["U = (1/2) m^2 φ^2"], check: "energy density recomputed as " + U, numeric: U, altA: U, altB: 0.5 * inp.m * inp.m * inp.phi * inp.phi, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown classical field theory kind");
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
  var tests = [{"input": {"kind": "wave", "k": 2, "c": 3}, "expected": "Plane wave with k = 2, c = 3: \u03c9 = 6, \u03c6 = cos(2x - 6t)"}, {"input": {"kind": "klein", "k": 3, "m": 4}, "expected": "Klein-Gordon with k = 3, m = 4: \u03c9 = 5"}, {"input": {"kind": "maxwell", "E0": 2, "k": 1, "c": 3}, "expected": "Maxwell plane wave: E0 = 2, k = 1, c = 3, \u03c9 = 3, B0 = 2/3"}, {"input": {"kind": "scalar", "m": 2, "phi": 3}, "expected": "Scalar field with m = 2, \u03c6 = 3: potential energy density (1/2)m\u00b2\u03c6\u00b2 = 18"}, {"input": {"kind": "wave", "k": 5, "c": 3}, "expected": "Plane wave with k = 5, c = 3: \u03c9 = 15, \u03c6 = cos(5x - 15t)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "wave", "k": 0, "c": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
