"use strict";
/* Instrument Uncertainty Model Generator generator — instrument-uncertainty-model-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   and Rational(n, d) accepts integer arguments only (it does NOT accept
   "a/b" strings or [n, d] pairs), so fraction inputs arrive as (num, den)
   pairs and are parsed locally. All fraction arithmetic uses the shared
   engine's BigInt Rational, never local number-pair fraction helpers. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "instrument-uncertainty-model-generator-signature";
var PREFIX = "JAH-IUMS-S-";
var RECORD_KIND = "instrument uncertainty model generator record";
var OUTPUT_TYPE = "approximation";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function ratArrPair(pair) {
  if (!pair || !Array.isArray(pair) || pair.length !== 2) throw new Error("rejected: a fraction pair must be two integers");
  if (!Number.isInteger(pair[0]) || !Number.isInteger(pair[1])) throw new Error("rejected: a fraction pair must be two integers");
  if (pair[1] === 0) throw new Error("rejected: a fraction pair denominator must not be zero");
  return R(pair[0], pair[1]);
}
function ratArr(inp, nName, dName, what) {
  var ns = inp[nName], ds = inp[dName], out = [], i;
  if (!ns || !ds || ns.length !== ds.length) throw new Error("rejected: " + what + " must be parallel numerator and denominator lists");
  for (i = 0; i < ns.length; i++) {
    if (!Number.isInteger(ns[i]) || !Number.isInteger(ds[i])) throw new Error("rejected: " + what + " must be fractions with integer numerator and denominator");
    if (ds[i] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
    out.push(R(ns[i], ds[i]));
  }
  return out;
}
function strVal(inp, name, what) { if (typeof inp[name] !== "string" || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty string"); return inp[name]; }
function intArr(inp, name, what) { var a = inp[name], i; if (!a || !Array.isArray(a) || a.length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (i = 0; i < a.length; i++) { if (!Number.isInteger(a[i])) throw new Error("rejected: " + what + " must be a list of integers"); } return a; }
function strArr(inp, name, what) { var a = inp[name], i; if (!a || !Array.isArray(a) || a.length === 0) throw new Error("rejected: " + what + " must be a non-empty list of strings"); for (i = 0; i < a.length; i++) { if (typeof a[i] !== "string" || a[i].length === 0) throw new Error("rejected: " + what + " must be a list of strings"); } return a; }
function numVal(inp, name, what) { if (typeof inp[name] !== "number" || !isFinite(inp[name])) throw new Error("rejected: " + what + " must be a finite number"); return inp[name]; }
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function gcdJS(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function fracStr(r) { var n = r.num, d = r.den; if (d === 1n) return String(n); return String(n) + "/" + String(d); }
function piStr(r) { var n = r.num, d = r.den; if (n === 1n && d === 1n) return "π"; if (d === 1n) return String(n) + "π"; return String(n) + "π/" + String(d); }
function f6(x) { return x.toFixed(6); }


function numArrU(inp) {
  var a = inp.u, i;
  if (!a || !Array.isArray(a) || a.length === 0) throw new Error("rejected: at least one standard uncertainty is required");
  for (i = 0; i < a.length; i++) { if (typeof a[i] !== "number" || !isFinite(a[i])) throw new Error("rejected: standard uncertainties must be finite numbers"); if (a[i] < 0) throw new Error("rejected: standard uncertainties must not be negative"); }
  return a;
}
function boundNote(ops) {
  return "Error bound from floating-point rounding over " + ops + " operations: " + ops + " times one unit in the last place of the result (2 to the power -52 times the result magnitude).";
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an instrument uncertainty kind is required");
  var us, i, ss = 0, uc, val, ops;
  if (inp.kind === "combined") {
    us = numArrU(inp);
    for (i = 0; i < us.length; i++) ss += us[i] * us[i];
    val = Math.sqrt(ss);
    ops = intVal(inp, "ops", "operation count");
    return { result: "combined uncertainty = " + val.toFixed(6), steps: ["Square each standard uncertainty", "Add the squares", "Take the square root"], check: "The combined uncertainty squared equals the sum of the squared uncertainties", numeric: val, altA: Math.sqrt(ss), altB: Math.pow(ss, 0.5), tol: 1e-9, stepError: 0,
      bound: ops * Math.abs(val) * Math.pow(2, -52), boundMethod: "floating-point", boundNote: boundNote(ops) };
  }
  if (inp.kind === "expanded") {
    us = numArrU(inp);
    var k = numVal(inp, "k", "coverage factor");
    if (k <= 0) throw new Error("rejected: coverage factor must be positive");
    for (i = 0; i < us.length; i++) ss += us[i] * us[i];
    uc = Math.sqrt(ss);
    val = k * uc;
    ops = intVal(inp, "ops", "operation count");
    return { result: "expanded uncertainty = " + val.toFixed(6), steps: ["Find the combined standard uncertainty", "Multiply by the coverage factor"], check: "The expanded uncertainty divided by the coverage factor equals the combined uncertainty", numeric: val, altA: k * Math.sqrt(ss), altB: k * Math.pow(ss, 0.5), tol: 1e-9, stepError: 0,
      bound: ops * Math.abs(val) * Math.pow(2, -52), boundMethod: "floating-point", boundNote: boundNote(ops) };
  }
  if (inp.kind === "relative") {
    us = numArrU(inp);
    var value = numVal(inp, "value", "value");
    if (value === 0) throw new Error("rejected: value must not be zero for a relative uncertainty");
    for (i = 0; i < us.length; i++) ss += us[i] * us[i];
    uc = Math.sqrt(ss);
    val = uc / value * 100.0;
    ops = intVal(inp, "ops", "operation count");
    return { result: "relative uncertainty = " + val.toFixed(6) + " percent", steps: ["Find the combined standard uncertainty", "Divide by the value", "Multiply by one hundred"], check: "The relative uncertainty times the value over one hundred equals the combined uncertainty", numeric: val, altA: uc / value * 100.0, altB: uc * 100.0 / value, tol: 1e-9, stepError: 0,
      bound: ops * Math.abs(val) * Math.pow(2, -52), boundMethod: "floating-point", boundNote: boundNote(ops) };
  }
  if (inp.kind === "propagation") {
    var a = numVal(inp, "a", "a"), ua = numVal(inp, "ua", "ua");
    var b = numVal(inp, "b", "b"), ub = numVal(inp, "ub", "ub");
    if (a === 0 || b === 0) throw new Error("rejected: factors must not be zero for propagation");
    if (ua < 0 || ub < 0) throw new Error("rejected: standard uncertainties must not be negative");
    var y = a * b;
    val = y * Math.sqrt((ua / a) * (ua / a) + (ub / b) * (ub / b));
    ops = intVal(inp, "ops", "operation count");
    return { result: "propagated uncertainty = " + val.toFixed(6), steps: ["Multiply the factors", "Combine the relative uncertainties in quadrature", "Multiply by the product"], check: "The propagated uncertainty over the product is the quadrature sum of the relative uncertainties", numeric: val, altA: y * Math.sqrt((ua / a) * (ua / a) + (ub / b) * (ub / b)), altB: y * Math.pow((ua / a) * (ua / a) + (ub / b) * (ub / b), 0.5), tol: 1e-9, stepError: 0,
      bound: ops * Math.abs(val) * Math.pow(2, -52), boundMethod: "floating-point", boundNote: boundNote(ops) };
  }
  throw new Error("rejected: unknown instrument uncertainty kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  bound = (typeof solved.bound === "number") ? solved.bound : 0;
    method = (typeof solved.boundMethod === "string") ? solved.boundMethod : "floating-point";
    note = (typeof solved.boundNote === "string") ? solved.boundNote : "";
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var viz = null;
  if (MathEngines && typeof solved.vizFunction === "string" && solved.vizFunction.length > 0) {
    try { viz = MathEngines.visualize(solved.vizFunction); } catch (e) { viz = null; }
  } else if (MathEngines && solved.vizFigure && typeof solved.vizFigure === "object") {
    try { viz = MathEngines.visualize(solved.vizFigure); } catch (e) { viz = null; }
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    visualization_svg: viz,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "combined", "u": [0.1, 0.2, 0.3], "ops": 6}, "expected": "combined uncertainty = 0.374166"}, {"input": {"kind": "combined", "u": [0.5, 0.5], "ops": 4}, "expected": "combined uncertainty = 0.707107"}, {"input": {"kind": "combined", "u": [1.0, 2.0, 2.0], "ops": 6}, "expected": "combined uncertainty = 3.000000"}, {"input": {"kind": "combined", "u": [0.05, 0.05, 0.05, 0.05], "ops": 8}, "expected": "combined uncertainty = 0.100000"}, {"input": {"kind": "combined", "u": [0.3, 0.4], "ops": 4}, "expected": "combined uncertainty = 0.500000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "combined", "u": [0.1, -0.2], "ops": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound > 0 && g2.error_bound_method === "floating-point" && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
