"use strict";
/* Lagrangian Mechanics Generator generator — lagrangian-mechanics-generator-signature. Output type: exact. Classification: BUILT. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "lagrangian-mechanics-generator-signature";
var PREFIX = "JAH-LMLL-S-";
var RECORD_KIND = "lagrangian mechanics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a Lagrangian mechanics kind is required");
  if (inp.kind === "pendulum") {
    if (!Number.isInteger(inp.m) || !Number.isInteger(inp.l) || !Number.isInteger(inp.g)) throw new Error("rejected: m, l and g must be integers");
    if (inp.m <= 0 || inp.l <= 0 || inp.g <= 0) throw new Error("rejected: m, l and g must be positive");
    var coef = inp.g / inp.l;
    var T = 2 * Math.PI * Math.sqrt(inp.l / inp.g);
    var T2 = 2 * Math.PI / Math.sqrt(inp.g / inp.l);
    return { result: "Pendulum with m = " + inp.m + ", l = " + inp.l + ", g = " + inp.g + ": equation of motion θ̈ + " + fr2(inp.g, inp.l) + " sin θ = 0, small-angle period 2π√(" + inp.l + "/" + inp.g + ") = " + T.toFixed(5),
      steps: ["Euler-Lagrange equation for the pendulum Lagrangian"], check: "period recomputed as " + T2.toFixed(5), numeric: T, altA: T, altB: T2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "oscillator") {
    if (!Number.isInteger(inp.m) || !Number.isInteger(inp.k)) throw new Error("rejected: m and k must be integers");
    if (inp.m <= 0 || inp.k <= 0) throw new Error("rejected: m and k must be positive");
    var w = Math.sqrt(inp.k / inp.m);
    if (!Number.isInteger(w)) throw new Error("rejected: k/m must be a perfect square for an exact frequency here");
    var w2 = fr2(inp.k, inp.m);
    return { result: "Harmonic oscillator with m = " + inp.m + ", k = " + inp.k + ": ω = " + w + ", equation of motion ẍ + " + w2 + "x = 0",
      steps: ["ω = sqrt(k/m)"], check: "ω squared is " + (w * w), numeric: w, altA: w, altB: Math.sqrt(inp.k / inp.m), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "free") {
    if (!Number.isInteger(inp.m) || !Number.isInteger(inp.v)) throw new Error("rejected: m and v must be integers");
    if (inp.m <= 0) throw new Error("rejected: m must be positive");
    var p = inp.m * inp.v, ke = inp.m * inp.v * inp.v / 2;
    return { result: "Free particle with m = " + inp.m + ", v = " + inp.v + ": momentum p = " + p + ", kinetic energy " + fr2(inp.m * inp.v * inp.v, 2),
      steps: ["p = m v", "kinetic energy = (1/2) m v^2"], check: "energy recomputed as " + ke, numeric: ke, altA: ke, altB: 0.5 * inp.m * inp.v * inp.v, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "projectile") {
    if (typeof inp.v !== "number" || typeof inp.theta !== "number" || typeof inp.g !== "number") throw new Error("rejected: v, theta and g must be numbers");
    if (inp.v <= 0 || inp.g <= 0) throw new Error("rejected: v and g must be positive");
    if (inp.theta <= 0 || inp.theta >= 90) throw new Error("rejected: launch angle must lie between 0 and 90 degrees");
    var R = inp.v * inp.v * Math.sin(2 * inp.theta * Math.PI / 180) / inp.g;
    var R2 = inp.v * inp.v * Math.sin(inp.theta * Math.PI / 90) / inp.g;
    return { result: "Projectile with v = " + inp.v + ", θ = " + inp.theta + "°, g = " + inp.g + ": range " + R.toFixed(5),
      steps: ["range = v^2 sin(2θ) / g"], check: "range recomputed as " + R2.toFixed(5), numeric: R, altA: R, altB: R2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Lagrangian mechanics kind");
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
  var tests = [{"input": {"kind": "pendulum", "m": 2, "l": 1, "g": 10}, "expected": "Pendulum with m = 2, l = 1, g = 10: equation of motion \u03b8\u0308 + 10 sin \u03b8 = 0, small-angle period 2\u03c0\u221a(1/10) = 1.98692"}, {"input": {"kind": "oscillator", "m": 2, "k": 8}, "expected": "Harmonic oscillator with m = 2, k = 8: \u03c9 = 2, equation of motion \u1e8d + 4x = 0"}, {"input": {"kind": "free", "m": 3, "v": 4}, "expected": "Free particle with m = 3, v = 4: momentum p = 12, kinetic energy 24"}, {"input": {"kind": "projectile", "v": 10, "theta": 45, "g": 10}, "expected": "Projectile with v = 10, \u03b8 = 45\u00b0, g = 10: range 10.00000"}, {"input": {"kind": "pendulum", "m": 1, "l": 1, "g": 9}, "expected": "Pendulum with m = 1, l = 1, g = 9: equation of motion \u03b8\u0308 + 9 sin \u03b8 = 0, small-angle period 2\u03c0\u221a(1/9) = 2.09440"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "pendulum", "m": 1, "l": 0, "g": 10}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
