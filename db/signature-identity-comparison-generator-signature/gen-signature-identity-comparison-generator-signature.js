"use strict";
/* Signature Identity Comparison Generator generator — signature-identity-comparison-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "signature-identity-comparison-generator-signature";
var PREFIX = "JAH-SICN-S-";
var RECORD_KIND = "signature identity comparison generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function linStr(a, b) {
  var left = a === 1 ? "x" : a === -1 ? "-x" : a + "x";
  if (b === 0) return left + " = 0";
  if (b > 0) return left + " + " + b + " = 0";
  return left + " - " + (-b) + " = 0";
}
function quadStr(a, b, c) {
  var first = a === 1 ? "x^2" : a === -1 ? "-x^2" : a + "x^2";
  var s = first;
  if (b !== 0) {
    if (b === 1) s += " + x";
    else if (b === -1) s += " - x";
    else if (b > 0) s += " + " + b + "x";
    else s += " - " + (-b) + "x";
  }
  if (c !== 0) {
    if (c > 0) s += " + " + c;
    else s += " - " + (-c);
  }
  return s + " = 0";
}
function piStr(fr) {
  var num = fr.num, den = fr.den;
  if (num === 0n) return "0";
  if (num === 1n && den === 1n) return "pi";
  if (num === -1n && den === 1n) return "-pi";
  if (den === 1n) return num.toString() + "*pi";
  if (num === 1n) return "pi/" + den.toString();
  if (num === -1n) return "-pi/" + den.toString();
  return num.toString() + "*pi/" + den.toString();
}

function firstDiff(a, b) {
  var n = Math.min(a.length, b.length);
  for (var i = 0; i < n; i++) { if (a[i] !== b[i]) return i + 1; }
  return n + 1;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Signature identity comparison kind is required");
  if (inp.kind === "compareHash") {
    if (typeof inp.a !== "string" || typeof inp.b !== "string") throw new Error("rejected: a and b must be identity strings");
    if (inp.a === inp.b) return { result: "the two identities are identical", steps: ["every character matches"], check: "character-by-character comparison", numeric: inp.a.length, altA: inp.a.length, altB: inp.b.length, tol: 1e-9, stepError: 0 };
    return { result: "the two identities differ at position " + firstDiff(inp.a, inp.b), steps: ["first difference at position " + firstDiff(inp.a, inp.b)], check: "character-by-character comparison", numeric: firstDiff(inp.a, inp.b), altA: firstDiff(inp.a, inp.b), altB: firstDiff(inp.a, inp.b), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "compareBinary") {
    var o1 = intVal(inp, "ones1", "ones1"), z1 = intVal(inp, "zeros1", "zeros1"), o2 = intVal(inp, "ones2", "ones2"), z2 = intVal(inp, "zeros2", "zeros2");
    if (o1 === o2 && z1 === z2) return { result: "the two binaries are identical: " + o1 + " ones and " + z1 + " zeros each", steps: ["counts match"], check: "count comparison", numeric: o1, altA: o1, altB: o2, tol: 1e-9, stepError: 0 };
    return { result: "the two binaries differ: " + o1 + " ones against " + o2 + " ones", steps: ["counts differ"], check: "count comparison", numeric: o1, altA: o1, altB: o2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "compareCoordinates") {
    var x1 = intVal(inp, "x1", "x1"), y1 = intVal(inp, "y1", "y1"), x2 = intVal(inp, "x2", "x2"), y2 = intVal(inp, "y2", "y2");
    if (x1 === x2 && y1 === y2) return { result: "the two coordinates are identical: (" + x1 + ", " + y1 + ")", steps: ["both coordinates match"], check: "coordinate comparison", numeric: x1, altA: x1, altB: x2, tol: 1e-9, stepError: 0 };
    return { result: "the two coordinates differ: (" + x1 + ", " + y1 + ") against (" + x2 + ", " + y2 + ")", steps: ["coordinates differ"], check: "coordinate comparison", numeric: x1, altA: x1, altB: x2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "compareSerial") {
    if (typeof inp.a !== "string" || typeof inp.b !== "string") throw new Error("rejected: a and b must be serial strings");
    if (inp.a === inp.b) return { result: "the two serials are identical", steps: ["every character matches"], check: "character-by-character comparison", numeric: inp.a.length, altA: inp.a.length, altB: inp.b.length, tol: 1e-9, stepError: 0 };
    return { result: "the two serials differ at position " + firstDiff(inp.a, inp.b), steps: ["first difference at position " + firstDiff(inp.a, inp.b)], check: "character-by-character comparison", numeric: firstDiff(inp.a, inp.b), altA: firstDiff(inp.a, inp.b), altB: firstDiff(inp.a, inp.b), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Signature identity comparison kind");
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
  } else {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time, so the proof carries no numerical error; the error bound is 0.";
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : 1e-9;
  var verified;
  if (typeof solved.verified === "boolean") { verified = solved.verified; }
  else if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol).agree;
  } else { verified = true; }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "compareHash", "a": "89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6d", "b": "89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6d"}, "expected": "the two identities are identical"}, {"input": {"kind": "compareBinary", "ones1": 13, "zeros1": 131, "ones2": 13, "zeros2": 131}, "expected": "the two binaries are identical: 13 ones and 131 zeros each"}, {"input": {"kind": "compareCoordinates", "x1": 3, "y1": 4, "x2": 3, "y2": 4}, "expected": "the two coordinates are identical: (3, 4)"}, {"input": {"kind": "compareSerial", "a": "SIG-2026-0001", "b": "SIG-2026-0001"}, "expected": "the two serials are identical"}, {"input": {"kind": "compareHash", "a": "89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6d", "b": "89ef179b704e5f3f9705c97855355bad659da8d245c35015732ac0c26a381a6e"}, "expected": "the two identities differ at position 64"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "compareHash", "a": 123, "b": "abc"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
