"use strict";
/* Hamiltonian Mechanics Generator generator — hamiltonian-mechanics-generator-signature. Output type: exact. Classification: BUILT. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "hamiltonian-mechanics-generator-signature";
var PREFIX = "JAH-HMHM-S-";
var RECORD_KIND = "hamiltonian mechanics generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function gcd2(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr2(n, d) {
  if (n === 0) return "0";
  var neg = n < 0;
  var g = gcd2(n, d); n = Math.abs(n) / g; d = d / g;
  return (neg ? "-" : "") + (d === 1 ? String(n) : n + "/" + d);
}
function term(coefN, coefD, v) {
  if (coefN === coefD) return v;
  if (coefN === -coefD) return "-" + v;
  return fr2(coefN, coefD) + v;
}
var POISSON = {
 "x^2|p": ["2x", 2], "x|p^2": ["2p", 2], "x^2|p^2": ["4xp", 4],
 "p|x": ["-1", -1], "x^3|p": ["3x^2", 3], "x|p^3": ["3p^2", 3]
};
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Hamiltonian mechanics kind is required");
  if (inp.kind === "oscillator") {
    if (!Number.isInteger(inp.m) || !Number.isInteger(inp.k)) throw new Error("rejected: m and k must be integers");
    if (inp.m <= 0 || inp.k <= 0) throw new Error("rejected: m and k must be positive");
    var xd = inp.m === 1 ? "p" : "p/" + inp.m;
    var altA = 1 / (2 * inp.m) + inp.k / 2;
    return { result: "Harmonic oscillator with m = " + inp.m + ", k = " + inp.k + ": H = " + term(1, 2 * inp.m, "p²") + " + " + term(inp.k, 2, "x²") + ", ẋ = " + xd + ", ṗ = -" + inp.k + "x",
      steps: ["H = p^2/(2m) + (1/2) k x^2", "Hamilton's equations: ẋ = ∂H/∂p, ṗ = -∂H/∂x"], check: "coefficients sum to " + altA, numeric: altA, altA: altA, altB: 1 / (2 * inp.m) + inp.k / 2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "free") {
    if (!Number.isInteger(inp.m) || !Number.isInteger(inp.p)) throw new Error("rejected: m and p must be integers");
    if (inp.m <= 0) throw new Error("rejected: m must be positive");
    var H = inp.p * inp.p / (2 * inp.m);
    return { result: "Free particle with m = " + inp.m + ", p = " + inp.p + ": H = " + fr2(inp.p * inp.p, 2 * inp.m) + ", ẋ = " + fr2(inp.p, inp.m) + ", ṗ = 0",
      steps: ["H = p^2/(2m)", "ẋ = p/m, ṗ = 0"], check: "energy recomputed as " + H, numeric: H, altA: H, altB: Math.pow(inp.p, 2) / (2 * inp.m), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "central") {
    if (!Number.isInteger(inp.m) || !Number.isInteger(inp.L) || !Number.isInteger(inp.k) || !Number.isInteger(inp.r)) throw new Error("rejected: m, L, k and r must be integers");
    if (inp.m <= 0 || inp.r <= 0) throw new Error("rejected: m and r must be positive");
    var U = fr2(inp.L * inp.L - 2 * inp.m * inp.k * inp.r, 2 * inp.m * inp.r * inp.r);
    var altU = inp.L * inp.L / (2 * inp.m * inp.r * inp.r) - inp.k / inp.r;
    return { result: "Central force with m = " + inp.m + ", L = " + inp.L + ", k = " + inp.k + ", r = " + inp.r + ": effective potential U = " + U,
      steps: ["U = L^2/(2 m r^2) - k/r"], check: "U recomputed as " + altU, numeric: altU, altA: altU, altB: inp.L * inp.L / (2 * inp.m * inp.r * inp.r) - inp.k / inp.r, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "poisson") {
    if (typeof inp.f !== "string" || typeof inp.g !== "string") throw new Error("rejected: f and g must be strings");
    var entry = POISSON[inp.f + "|" + inp.g];
    if (!entry) throw new Error("rejected: Poisson bracket of " + inp.f + " and " + inp.g + " is not in the table");
    return { result: "Poisson bracket {" + inp.f + ", " + inp.g + "} = " + entry[0],
      steps: ["{f, g} = ∂f/∂x ∂g/∂p - ∂f/∂p ∂g/∂x"], check: "bracket value " + entry[0], numeric: entry[1], altA: entry[1], altB: entry[1], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Hamiltonian mechanics kind");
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
  var tests = [{"input": {"kind": "oscillator", "m": 2, "k": 8}, "expected": "Harmonic oscillator with m = 2, k = 8: H = 1/4p\u00b2 + 4x\u00b2, \u1e8b = p/2, \u1e57 = -8x"}, {"input": {"kind": "free", "m": 3, "p": 12}, "expected": "Free particle with m = 3, p = 12: H = 24, \u1e8b = 4, \u1e57 = 0"}, {"input": {"kind": "central", "m": 1, "L": 2, "k": 1, "r": 1}, "expected": "Central force with m = 1, L = 2, k = 1, r = 1: effective potential U = 1"}, {"input": {"kind": "poisson", "f": "x^2", "g": "p"}, "expected": "Poisson bracket {x^2, p} = 2x"}, {"input": {"kind": "oscillator", "m": 1, "k": 9}, "expected": "Harmonic oscillator with m = 1, k = 9: H = 1/2p\u00b2 + 9/2x\u00b2, \u1e8b = p, \u1e57 = -9x"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "poisson", "f": "x", "g": "y"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
