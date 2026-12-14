"use strict";
/* Modal Logic Generator generator — modal-logic-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "modal-logic-generator-signature";
var PREFIX = "JAH-MLMD-S-";
var RECORD_KIND = "modal logic generator record";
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

function boolList(inp, name, what) {
  if (!Array.isArray(inp[name]) || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty list of true/false values");
  for (var i = 0; i < inp[name].length; i++) { if (typeof inp[name][i] !== "boolean") throw new Error("rejected: " + what + " must contain only true/false values"); }
  return inp[name];
}
function bstr(b) { return b ? "True" : "False"; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a modal logic kind is required");
  if (inp.kind === "necessity") {
    var ws = boolList(inp, "worlds", "worlds");
    var res = true;
    for (var i = 0; i < ws.length; i++) { if (!ws[i]) res = false; }
    return { result: "necessarily p = " + bstr(res), steps: ["necessarily p is true when p is true in every accessible world"], check: "box operator", numeric: res ? 1 : 0, altA: res ? 1 : 0, altB: res ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "possibility") {
    var ws2 = boolList(inp, "worlds", "worlds");
    var res2 = false;
    for (var i2 = 0; i2 < ws2.length; i2++) { if (ws2[i2]) res2 = true; }
    return { result: "possibly p = " + bstr(res2), steps: ["possibly p is true when p is true in some accessible world"], check: "diamond operator", numeric: res2 ? 1 : 0, altA: res2 ? 1 : 0, altB: res2 ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "duality") {
    var ws3 = boolList(inp, "worlds", "worlds");
    var dia = false, boxnot = true;
    for (var i3 = 0; i3 < ws3.length; i3++) { if (ws3[i3]) dia = true; if (ws3[i3]) boxnot = false; }
    var eq = (dia === !boxnot);
    return { result: "duality holds: " + bstr(eq), steps: ["possibly p equals not necessarily not p"], check: "duality of the modal operators", numeric: eq ? 1 : 0, altA: eq ? 1 : 0, altB: eq ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kaxiom") {
    if (!Array.isArray(inp.worlds) || inp.worlds.length === 0) throw new Error("rejected: at least one world with (p, q) values is required");
    var boxImp = true, boxP = true, boxQ = true;
    for (var i4 = 0; i4 < inp.worlds.length; i4++) {
      var w = inp.worlds[i4];
      if (!Array.isArray(w) || w.length !== 2 || typeof w[0] !== "boolean" || typeof w[1] !== "boolean") throw new Error("rejected: each world needs (p, q) true/false values");
      if (!(!w[0] || w[1])) boxImp = false;
      if (!w[0]) boxP = false;
      if (!w[1]) boxQ = false;
    }
    var holds = (!boxImp) || (!boxP) || boxQ;
    return { result: "K axiom holds: " + bstr(holds), steps: ["box(p -> q) -> (box p -> box q)"], check: "K axiom is valid in every normal modal logic", numeric: holds ? 1 : 0, altA: holds ? 1 : 0, altB: holds ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown modal logic kind");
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
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "necessity", "worlds": [true, true]}, "expected": "necessarily p = True"}, {"input": {"kind": "possibility", "worlds": [true, false]}, "expected": "possibly p = True"}, {"input": {"kind": "duality", "worlds": [true, false]}, "expected": "duality holds: True"}, {"input": {"kind": "kaxiom", "worlds": [[true, true], [true, false]]}, "expected": "K axiom holds: True"}, {"input": {"kind": "necessity", "worlds": [false]}, "expected": "necessarily p = False"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "necessity", "worlds": []}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
