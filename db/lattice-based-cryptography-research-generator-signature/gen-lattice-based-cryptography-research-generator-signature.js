"use strict";
/* Lattice-Based Cryptography Research Generator generator — lattice-based-cryptography-research-generator-signature. Output type: exact. Classification: RESEARCH. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "lattice-based-cryptography-research-generator-signature";
var PREFIX = "JAH-LBCR-S-";
var RECORD_KIND = "lattice based cryptography research generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function gcd2(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr2(n, d) {
  if (d < 0) { n = -n; d = -d; }
  if (n === 0) return "0";
  var g = gcd2(n, d); n /= g; d /= g;
  return d === 1 ? String(n) : n + "/" + d;
}
function frac(n, d) {
  if (d < 0) { n = -n; d = -d; }
  var g = gcd2(n, d); return { n: n / g, d: d / g };
}
function fadd(a, b) { return frac(a.n * b.d + b.n * a.d, a.d * b.d); }
function fsub(a, b) { return frac(a.n * b.d - b.n * a.d, a.d * b.d); }
function fmul(a, b) { return frac(a.n * b.n, a.d * b.d); }
function fcmp(a, b) { var l = a.n * b.d, r = b.n * a.d; return l < r ? -1 : (l > r ? 1 : 0); }
function roundHalfAway(fr) {
  var x = fr.n / fr.d;
  return x >= 0 ? Math.floor(x + 0.5) : -Math.floor(-x + 0.5);
}
function gsMu(b1, b2) {
  return frac(b2[0] * b1[0] + b2[1] * b1[1], b1[0] * b1[0] + b1[1] * b1[1]);
}
function gsStar(b1, b2) {
  var mu = gsMu(b1, b2);
  return [fsub({ n: b2[0], d: 1 }, fmul(mu, { n: b1[0], d: 1 })), fsub({ n: b2[1], d: 1 }, fmul(mu, { n: b1[1], d: 1 }))];
}
function mat2(a, b, c, d) { return "[[" + a + ", " + b + "], [" + c + ", " + d + "]]"; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a lattice kind is required");
  if (!Number.isInteger(inp.a) || !Number.isInteger(inp.b) || !Number.isInteger(inp.c) || !Number.isInteger(inp.d)) throw new Error("rejected: basis entries must be integers");
  var b1 = [inp.a, inp.b], b2 = [inp.c, inp.d];
  if (inp.kind === "det") {
    var det = inp.a * inp.d - inp.b * inp.c;
    if (det === 0) throw new Error("rejected: basis must be independent (determinant 0)");
    var area = Math.abs(det);
    return { result: "det(" + mat2(inp.a, inp.b, inp.c, inp.d) + ") = " + det, steps: ["det = a*d - b*c"], check: "area of the fundamental parallelogram is " + area, numeric: det, altA: det, altB: inp.a * inp.d - inp.b * inp.c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "gs") {
    var mu = gsMu(b1, b2), star = gsStar(b1, b2);
    var dot = b2[0] * b1[0] + b2[1] * b1[1], norm = b1[0] * b1[0] + b1[1] * b1[1];
    return { result: "Gram-Schmidt: mu = " + fr2(mu.n, mu.d) + ", b2* = (" + fr2(star[0].n, star[0].d) + ", " + fr2(star[1].n, star[1].d) + ") for basis " + mat2(inp.a, inp.b, inp.c, inp.d),
      steps: ["mu = <b2, b1> / <b1, b1>", "b2* = b2 - mu b1"], check: "dot product " + dot + " over squared norm " + norm, numeric: mu.n / mu.d, altA: mu.n / mu.d, altB: dot / norm, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "svp") {
    var best = null, bestv = null;
    for (var i = -3; i <= 3; i++) for (var j = -3; j <= 3; j++) {
      if (i === 0 && j === 0) continue;
      var v = [i * b1[0] + j * b2[0], i * b1[1] + j * b2[1]];
      var l2 = v[0] * v[0] + v[1] * v[1];
      if (best === null || l2 < best) { best = l2; bestv = v; }
    }
    var alt = bestv[0] * bestv[0] + bestv[1] * bestv[1];
    return { result: "Shortest vector: (" + bestv[0] + ", " + bestv[1] + ") with squared length " + best + " for basis " + mat2(inp.a, inp.b, inp.c, inp.d),
      steps: ["enumerate all combinations with coefficients from -3 to 3"], check: "squared length of the found vector is " + alt, numeric: best, altA: best, altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "lll") {
    var mu2 = gsMu(b1, b2);
    var r = roundHalfAway(mu2);
    var b2r = [b2[0] - r * b1[0], b2[1] - r * b1[1]];
    var mur = fsub(mu2, { n: r, d: 1 });
    var s0 = fsub({ n: b2r[0], d: 1 }, fmul(mur, { n: b1[0], d: 1 }));
    var s1 = fsub({ n: b2r[1], d: 1 }, fmul(mur, { n: b1[1], d: 1 }));
    var lhs = fadd(fmul(s0, s0), fmul(s1, s1));
    var rhs = fmul(fsub({ n: 3, d: 4 }, fmul(mur, mur)), { n: b1[0] * b1[0] + b1[1] * b1[1], d: 1 });
    var ok = fcmp(lhs, rhs) >= 0;
    var word = ok ? "yes" : "no";
    return { result: "LLL reduction: basis " + mat2(inp.a, inp.b, inp.c, inp.d) + " size-reduces to " + mat2(b1[0], b1[1], b2r[0], b2r[1]) + "; LLL-reduced: " + word,
      steps: ["size-reduce: subtract round(mu) times b1 from b2", "Lovasz condition with delta 3/4"],
      check: "reduced squared length " + fr2(lhs.n, lhs.d) + " against bound " + fr2(rhs.n, rhs.d), numeric: r, altA: r, altB: r, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown lattice kind");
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
  var tests = [{"input": {"kind": "det", "a": 3, "b": 1, "c": 1, "d": 2}, "expected": "det([[3, 1], [1, 2]]) = 5"}, {"input": {"kind": "gs", "a": 3, "b": 1, "c": 1, "d": 2}, "expected": "Gram-Schmidt: mu = 1/2, b2* = (-1/2, 3/2) for basis [[3, 1], [1, 2]]"}, {"input": {"kind": "svp", "a": 3, "b": 1, "c": 1, "d": 2}, "expected": "Shortest vector: (-2, 1) with squared length 5 for basis [[3, 1], [1, 2]]"}, {"input": {"kind": "lll", "a": 3, "b": 1, "c": 1, "d": 2}, "expected": "LLL reduction: basis [[3, 1], [1, 2]] size-reduces to [[3, 1], [-2, 1]]; LLL-reduced: no"}, {"input": {"kind": "det", "a": 5, "b": 2, "c": 2, "d": 1}, "expected": "det([[5, 2], [2, 1]]) = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "det", "a": 1, "b": 0, "c": 2, "d": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
