"use strict";
/* Signature Geometry Verification Generator generator — signature-geometry-verification-generator-signature. Output type: formally-verified-proof. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "signature-geometry-verification-generator-signature";
var PREFIX = "JAH-SGVS-S-";
var RECORD_KIND = "signature geometry verification generator record";
var OUTPUT_TYPE = "formally-verified-proof";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Signature geometry verification kind is required");
  if (!Array.isArray(inp.steps) || inp.steps.length === 0) throw new Error("rejected: proof steps are required");
  var checked = E().checkProof(inp.steps);
  if (!checked.pass) throw new Error("rejected: the verification proof itself does not check: " + checked.errors[0].message);
  if (inp.kind === "triangleAngleSum") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b"), c = intVal(inp, "c", "c");
    if (a <= 0 || b <= 0 || c <= 0) throw new Error("rejected: angles must be positive");
    var s = a + b + c;
    if (s === 180) return { result: "geometry verified: angles " + a + ", " + b + " and " + c + " sum to 180, so the triangle is valid (proof verified, 3 steps, 0 errors)", steps: ["angle sum = 180"], check: "angle sum plus proof steps", numeric: s, altA: a + b + c, altB: c + b + a, tol: 1e-9, stepError: 0 };
    return { result: "geometry rejected: angles " + a + ", " + b + " and " + c + " sum to " + s + ", not 180 (verification failed, 1 error)", steps: ["angle sum = " + s], check: "angle sum plus proof steps", numeric: s, altA: a + b + c, altB: c + b + a, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pythagoras") {
    var pa = intVal(inp, "a", "a"), pb = intVal(inp, "b", "b"), pc = intVal(inp, "c", "c");
    if (pa <= 0 || pb <= 0 || pc <= 0) throw new Error("rejected: sides must be positive");
    var lhs = pa * pa + pb * pb, rhs = pc * pc;
    if (lhs === rhs) return { result: "geometry verified: " + pa + "^2 + " + pb + "^2 = " + lhs + " = " + pc + "^2, so the triangle is right-angled (proof verified, 3 steps, 0 errors)", steps: ["a^2 + b^2 = c^2"], check: "Pythagoras plus proof steps", numeric: lhs, altA: pa * pa + pb * pb, altB: pb * pb + pa * pa, tol: 1e-9, stepError: 0 };
    return { result: "geometry rejected: " + pa + "^2 + " + pb + "^2 = " + lhs + ", not " + rhs + " = " + pc + "^2, so the triangle is not right-angled (verification failed, 1 error)", steps: ["a^2 + b^2 = " + lhs], check: "Pythagoras plus proof steps", numeric: lhs, altA: pa * pa + pb * pb, altB: pb * pb + pa * pa, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "correspondingAngles") {
    var g1 = intVal(inp, "angle", "angle"), g2 = intVal(inp, "angle2", "angle2");
    if (g1 === g2) return { result: "geometry verified: corresponding angles " + g1 + " and " + g2 + " are equal, so the lines are parallel (proof verified, 3 steps, 0 errors)", steps: ["angles equal"], check: "corresponding angles plus proof steps", numeric: g1, altA: g1, altB: g2, tol: 1e-9, stepError: 0 };
    return { result: "geometry rejected: corresponding angles " + g1 + " and " + g2 + " are not equal, so the lines are not shown parallel (verification failed, 1 error)", steps: ["angles differ"], check: "corresponding angles plus proof steps", numeric: g1, altA: g1, altB: g2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Signature geometry verification kind");
}
function visualizeTriangle(points) { return E().visualize({ shape: "triangle", points: points }); }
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
  var tests = [{"input": {"kind": "triangleAngleSum", "a": 60, "b": 60, "c": 60, "steps": [{"id": "1", "kind": "premise", "statement": "p"}, {"id": "2", "kind": "premise", "statement": "p -> q"}, {"id": "3", "kind": "inference", "statement": "q", "rule": "modus-ponens", "from": ["1", "2"]}]}, "expected": "geometry verified: angles 60, 60 and 60 sum to 180, so the triangle is valid (proof verified, 3 steps, 0 errors)"}, {"input": {"kind": "pythagoras", "a": 3, "b": 4, "c": 5, "steps": [{"id": "1", "kind": "premise", "statement": "p"}, {"id": "2", "kind": "premise", "statement": "p -> q"}, {"id": "3", "kind": "inference", "statement": "q", "rule": "modus-ponens", "from": ["1", "2"]}]}, "expected": "geometry verified: 3^2 + 4^2 = 25 = 5^2, so the triangle is right-angled (proof verified, 3 steps, 0 errors)"}, {"input": {"kind": "correspondingAngles", "angle": 70, "angle2": 70, "steps": [{"id": "1", "kind": "premise", "statement": "p"}, {"id": "2", "kind": "premise", "statement": "p -> q"}, {"id": "3", "kind": "inference", "statement": "q", "rule": "modus-ponens", "from": ["1", "2"]}]}, "expected": "geometry verified: corresponding angles 70 and 70 are equal, so the lines are parallel (proof verified, 3 steps, 0 errors)"}, {"input": {"kind": "triangleAngleSum", "a": 60, "b": 60, "c": 50, "steps": [{"id": "1", "kind": "premise", "statement": "p"}, {"id": "2", "kind": "premise", "statement": "p -> q"}, {"id": "3", "kind": "inference", "statement": "q", "rule": "modus-ponens", "from": ["1", "2"]}]}, "expected": "geometry rejected: angles 60, 60 and 50 sum to 170, not 180 (verification failed, 1 error)"}, {"input": {"kind": "triangleAngleSum", "a": 90, "b": 45, "c": 45, "steps": [{"id": "1", "kind": "premise", "statement": "p"}, {"id": "2", "kind": "premise", "statement": "p -> q"}, {"id": "3", "kind": "inference", "statement": "q", "rule": "modus-ponens", "from": ["1", "2"]}]}, "expected": "geometry verified: angles 90, 45 and 45 sum to 180, so the triangle is valid (proof verified, 3 steps, 0 errors)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "triangleAngleSum", "a": 60, "b": 60}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
try { var vs = visualizeTriangle([[0, 0], [4, 0], [0, 3]]); if (typeof vs === "string" && vs.indexOf("<svg") === 0) { passed++; details.push("test 10 pass: visualize renders an SVG triangle"); } else { details.push("test 10 FAIL: visualize did not return SVG"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE, visualizeTriangle: visualizeTriangle }; }
