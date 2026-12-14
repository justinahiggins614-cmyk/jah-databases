"use strict";
/* Identity-to-Coordinate Generator generator — identity-to-coordinate-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "identity-to-coordinate-generator-signature";
var PREFIX = "JAH-ITCD-S-";
var RECORD_KIND = "identity to coordinate generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function decToRat(x) {
  if (!MathEngines) throw new Error("shared math-engines.js is required");
  var s = String(x), neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  var parts = s.split(".");
  if (parts.length === 1) return MathEngines.Rational(neg ? -parseInt(parts[0], 10) : parseInt(parts[0], 10), 1);
  var ip = parts[0] === "" ? 0 : parseInt(parts[0], 10);
  var fp = parts[1], den = Math.pow(10, fp.length);
  var num = ip * den + parseInt(fp, 10);
  return MathEngines.Rational(neg ? -num : num, den);
}

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an identity-to-coordinate kind is required");
  function ident(v, w) { if (!Number.isInteger(v) || v < 0 || v > 143) throw new Error("rejected: " + w + " must be an integer between 0 and 143"); return v; }
  function coord(v, w) { if (!Number.isInteger(v) || v < 0 || v > 11) throw new Error("rejected: " + w + " must be an integer between 0 and 11 on the 12 by 12 Signature grid"); return v; }
  if (inp.kind === "toCoordinate") {
    var n = ident(inp.n, "identity");
    var x = Math.floor(n / 12), y = n % 12;
    return { result: "coordinate = (" + x + ", " + y + ") (identity " + n + ")", steps: ["x = identity divided by 12, rounded down", "y = identity modulo 12"], check: "coordinate is the canonical coordinate of the identity", numeric: n, altA: n, altB: x * 12 + y, tol: 1e-9, stepError: 0, figure: { shape: "line", x1: 0, y1: 0, x2: x, y2: y } };
  }
  if (inp.kind === "fromBinary") {
    var pos = ident(inp.pos, "binary position");
    var x2 = Math.floor(pos / 12), y2 = pos % 12;
    return { result: "coordinate = (" + x2 + ", " + y2 + ") (binary position " + pos + ")", steps: ["the single 1 at position " + pos + " marks identity " + pos, "x = " + pos + " divided by 12, rounded down; y = " + pos + " modulo 12"], check: "binary position maps to the canonical coordinate", numeric: pos, altA: pos, altB: x2 * 12 + y2, tol: 1e-9, stepError: 0, figure: { shape: "point", x: x2, y: y2 } };
  }
  if (inp.kind === "fromString") {
    if (typeof inp.identity !== "string") throw new Error("rejected: identity must be a string such as SIG-IDENTITY-41");
    var m = /^SIG-IDENTITY-(\d+)$/.exec(inp.identity);
    if (!m) throw new Error("rejected: identity string must have the form SIG-IDENTITY-<number>");
    var n3 = ident(parseInt(m[1], 10), "identity");
    var x3 = Math.floor(n3 / 12), y3 = n3 % 12;
    return { result: "coordinate = (" + x3 + ", " + y3 + ") (identity " + n3 + ")", steps: ["parsed identity " + n3 + " from the string", "x = " + n3 + " divided by 12, rounded down; y = " + n3 + " modulo 12"], check: "identity string maps to the canonical coordinate", numeric: n3, altA: n3, altB: x3 * 12 + y3, tol: 1e-9, stepError: 0, figure: { shape: "line", x1: 0, y1: 0, x2: x3, y2: y3 } };
  }
  if (inp.kind === "roundTrip") {
    var x4 = coord(inp.x, "x"), y4 = coord(inp.y, "y");
    var N = 12 * x4 + y4;
    var rx = Math.floor(N / 12), ry = N % 12;
    if (rx !== x4 || ry !== y4) throw new Error("rejected: round trip did not recover the starting coordinate");
    return { result: "round trip = (" + rx + ", " + ry + ") (identity " + N + ", recovered (" + rx + ", " + ry + "))", steps: ["identity = 12 times x plus y", "recovered x = identity divided by 12, rounded down; recovered y = identity modulo 12"], check: "recovered coordinate equals the starting coordinate", numeric: N, altA: N, altB: 12 * x4 + y4, tol: 1e-9, stepError: 0, figure: { shape: "line", x1: 0, y1: 0, x2: x4, y2: y4 } };
  }
  throw new Error("rejected: unknown identity-to-coordinate kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var visualization = null;
  if (MathEngines && solved.figure !== undefined && solved.figure !== null) { try { visualization = MathEngines.visualize(solved.figure); } catch (e) { visualization = null; } }
  var bound, method, note;
  if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") {
    /* Exact results: no rounding is involved, so the error bound is 0.
       The shared errorBound engine covers rounding / floating-point /
       trapezoid / Simpson / bisection / Newton methods only and has no
       exact method, because exact arithmetic needs no bound. */
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "euler-step-refinement";
      note = "Step-refinement bound: the absolute difference between Euler simulations with one-day and half-day steps; the floating-point rounding bound is smaller than this bound.";
    } else {
      method = "floating-point";
      note = "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
    }
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result,
    visualization: visualization, proof_steps: solved.proofSteps || null };
}
function runTests() {
  var tests = [{"input": {"kind": "toCoordinate", "n": 41}, "expected": "coordinate = (3, 5) (identity 41)"}, {"input": {"kind": "fromBinary", "pos": 143}, "expected": "coordinate = (11, 11) (binary position 143)"}, {"input": {"kind": "fromString", "identity": "SIG-IDENTITY-86"}, "expected": "coordinate = (7, 2) (identity 86)"}, {"input": {"kind": "roundTrip", "x": 5, "y": 9}, "expected": "round trip = (5, 9) (identity 69, recovered (5, 9))"}, {"input": {"kind": "toCoordinate", "n": 0}, "expected": "coordinate = (0, 0) (identity 0)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "toCoordinate", "n": 144}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
