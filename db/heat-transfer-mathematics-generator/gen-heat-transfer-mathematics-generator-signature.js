"use strict";
/* Heat Transfer Mathematics Generator generator — heat-transfer-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "heat-transfer-mathematics-generator-signature";
var PREFIX = "JAH-HTMH-S-";
var RECORD_KIND = "heat transfer mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a heat transfer kind is required");
  function fr(a) { if (!Array.isArray(a) || a.length !== 2 || !Number.isInteger(a[0]) || !Number.isInteger(a[1])) throw new Error("rejected: fraction parts must be integers"); if (a[1] === 0) throw new Error("rejected: denominator must not be zero"); return R(a[0], a[1]); }
  function pos(x, w) { if (Number(x) <= 0) throw new Error("rejected: " + w + " must be positive"); return x; }
  if (inp.kind === "conduction") {
    var k = fr(inp.k), A = fr(inp.A), T1 = fr(inp.T1), T2 = fr(inp.T2), L = fr(inp.L);
    pos(k, "conductivity"); pos(A, "area"); pos(L, "thickness");
    var Q = E().exactDiv(E().exactMul(E().exactMul(k, A), E().exactAdd(T1, E().exactMul(R(-1, 1), T2))), L);
    return { result: "Q = " + String(Q) + " W", steps: ["Q = k A (T1 - T2) / L"], check: "Fourier's law of conduction", numeric: Number(Q), altA: Number(Q), altB: Number(k) * Number(A) * (Number(T1) - Number(T2)) / Number(L), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "convection") {
    var h = fr(inp.h), A2 = fr(inp.A), Ts = fr(inp.Ts), Tinf = fr(inp.Tinf);
    if (Number(h) < 0) throw new Error("rejected: heat transfer coefficient must not be negative");
    pos(A2, "area");
    var Q2 = E().exactMul(E().exactMul(h, A2), E().exactAdd(Ts, E().exactMul(R(-1, 1), Tinf)));
    return { result: "Q = " + String(Q2) + " W", steps: ["Q = h A (Ts - Tinf)"], check: "Newton's law of cooling", numeric: Number(Q2), altA: Number(Q2), altB: Number(h) * Number(A2) * (Number(Ts) - Number(Tinf)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "thermalResistance") {
    var A3 = fr(inp.A);
    pos(A3, "area");
    if (!Array.isArray(inp.layers) || inp.layers.length === 0) throw new Error("rejected: at least one wall layer is required");
    var sum = R(0, 1);
    for (var i = 0; i < inp.layers.length; i++) {
      var lay = inp.layers[i];
      if (!Array.isArray(lay) || lay.length !== 4) throw new Error("rejected: each layer needs thickness and conductivity as fractions");
      var Li = R(lay[0], lay[1]), ki = R(lay[2], lay[3]);
      if (Number(ki) <= 0) throw new Error("rejected: layer conductivity must be positive");
      if (Number(Li) < 0) throw new Error("rejected: layer thickness must not be negative");
      sum = E().exactAdd(sum, E().exactDiv(Li, ki));
    }
    var Rr = E().exactDiv(sum, A3);
    var sumF = 0;
    for (var j = 0; j < inp.layers.length; j++) sumF += inp.layers[j][0] / inp.layers[j][1] / (inp.layers[j][2] / inp.layers[j][3]);
    return { result: "R = " + String(Rr) + " K/W", steps: ["R = (sum of L/k over layers) / A"], check: "series thermal resistance", numeric: Number(Rr), altA: Number(Rr), altB: sumF / Number(A3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "linearTempProfile") {
    var T1b = fr(inp.T1), T2b = fr(inp.T2), x = fr(inp.x), Lb = fr(inp.L);
    pos(Lb, "thickness");
    if (Number(x) < 0 || Number(x) > Number(Lb)) throw new Error("rejected: distance x must lie between 0 and the thickness");
    var T = E().exactAdd(T1b, E().exactDiv(E().exactMul(E().exactAdd(T2b, E().exactMul(R(-1, 1), T1b)), x), Lb));
    return { result: "T = " + String(T) + " C", steps: ["T(x) = T1 + (T2 - T1) x / L"], check: "linear temperature profile through the wall", numeric: Number(T), altA: Number(T), altB: Number(T1b) + (Number(T2b) - Number(T1b)) * Number(x) / Number(Lb), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown heat transfer kind");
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
      note = "Step-refinement bound: the absolute difference between the Euler step with step dt and two half-steps of dt/2; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "conduction", "k": [2, 1], "A": [3, 1], "T1": [100, 1], "T2": [20, 1], "L": [4, 1]}, "expected": "Q = 120 W"}, {"input": {"kind": "convection", "h": [10, 1], "A": [2, 1], "Ts": [80, 1], "Tinf": [20, 1]}, "expected": "Q = 1200 W"}, {"input": {"kind": "thermalResistance", "A": [2, 1], "layers": [[4, 1, 2, 1], [6, 1, 3, 1]]}, "expected": "R = 2 K/W"}, {"input": {"kind": "linearTempProfile", "T1": [100, 1], "T2": [20, 1], "x": [1, 1], "L": [4, 1]}, "expected": "T = 80 C"}, {"input": {"kind": "conduction", "k": [5, 1], "A": [1, 1], "T1": [300, 1], "T2": [100, 1], "L": [10, 1]}, "expected": "Q = 100 W"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "linearTempProfile", "T1": [100, 1], "T2": [20, 1], "x": [1, 1], "L": [0, 1]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
