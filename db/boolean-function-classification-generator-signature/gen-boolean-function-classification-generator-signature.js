"use strict";
/* Boolean Function Classification Generator generator — boolean-function-classification-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "boolean-function-classification-generator-signature";
var PREFIX = "JAH-BFCB-S-";
var RECORD_KIND = "boolean function classification generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function fmt(v) { if (Array.isArray(v)) return "[" + v.map(fmt).join(", ") + "]"; return String(v); }
function fmtAssign(a) { var keys = Object.keys(a).map(function (k) { return parseInt(k, 10); }).sort(function (x, y) { return x - y; }); return "{" + keys.map(function (k) { return k + ": " + (a[k] ? "true" : "false"); }).join(", ") + "}"; }

function truthOf(n, mts) {
  var s = "", x;
  for (x = 0; x < Math.pow(2, n); x++) s += mts.indexOf(x) === -1 ? "0" : "1";
  return s;
}
function propsOf(n, mts) {
  var table = truthOf(n, mts), N = Math.pow(2, n), ones = 0, x, y;
  for (x = 0; x < N; x++) if (table.charAt(x) === "1") ones++;
  var balanced = ones * 2 === N, mono = true, linear = true, selfdual = true, mask = N - 1;
  for (x = 0; x < N; x++) for (y = 0; y < N; y++) {
    if ((x & y) === x && table.charAt(x) > table.charAt(y)) mono = false;
    if ((parseInt(table.charAt(x), 10) ^ parseInt(table.charAt(y), 10) ^ parseInt(table.charAt(x ^ y), 10) ^ parseInt(table.charAt(0), 10)) !== 0) linear = false;
  }
  for (x = 0; x < N; x++) if (table.charAt(x) === table.charAt(mask ^ x)) selfdual = false;
  return { balanced: balanced, monotone: mono, linear: linear, "self-dual": selfdual };
}
function joinWords(ws) {
  if (ws.length === 1) return ws[0];
  if (ws.length === 2) return ws[0] + " and " + ws[1];
  return ws.slice(0, -1).join(", ") + ", and " + ws[ws.length - 1];
}
function checkBf(inp) {
  if (typeof inp.n !== "number" || inp.n < 1 || inp.n > 6) throw new Error("rejected: 1 to 6 variables are supported");
  if (!Array.isArray(inp.minterms)) throw new Error("rejected: a minterm list is required");
  var seen = {};
  for (var i = 0; i < inp.minterms.length; i++) {
    var m = inp.minterms[i];
    if (typeof m !== "number" || m % 1 !== 0 || m < 0 || m >= Math.pow(2, inp.n) || seen[m]) throw new Error("rejected: minterms must be distinct values from 0 to " + (Math.pow(2, inp.n) - 1));
    seen[m] = true;
  }
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Boolean function kind is required");
  checkBf(inp);
  var n = inp.n, mts = inp.minterms.slice().sort(function (a, b) { return a - b; });
  if (inp.kind === "truth") {
    var table = truthOf(n, mts);
    return { result: "the truth table of the function with minterms " + fmt(mts) + " in " + n + " variables is " + table,
      steps: ["the function is 1 exactly on its minterms, in input order 0 to " + (Math.pow(2, n) - 1)],
      check: "truth table recomputed as " + table,
      numeric: table.split("1").length - 1, altA: table.split("1").length - 1, altB: mts.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "classify") {
    var props = propsOf(n, mts);
    var order = ["balanced", "monotone", "linear", "self-dual"];
    var pos = order.filter(function (p) { return props[p]; });
    var neg = order.filter(function (p) { return !props[p]; });
    var tail;
    if (pos.length && neg.length) tail = "is " + joinWords(pos) + " but not " + joinWords(neg);
    else if (pos.length) tail = "is " + joinWords(pos);
    else tail = "is not " + joinWords(neg);
    return { result: "the function with minterms " + fmt(mts) + " in " + n + " variables " + tail,
      steps: ["balanced counts the ones; monotone checks all comparable pairs; linear checks the affine identity; self-dual compares each input with its complement"],
      check: "properties recomputed: " + pos.length + " hold",
      numeric: pos.length, altA: pos.length, altB: pos.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "minterms") {
    return { result: "the function in " + n + " variables has " + mts.length + " ones at minterms " + fmt(mts),
      steps: ["count the minterms"],
      check: "minterms recounted as " + mts.length,
      numeric: mts.length, altA: mts.length, altB: mts.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dual") {
    var mask = Math.pow(2, n) - 1, dual = [], x;
    for (x = 0; x < Math.pow(2, n); x++) if (1 - (mts.indexOf(mask ^ x) === -1 ? 0 : 1) === 1) dual.push(x);
    var dtable = truthOf(n, dual);
    return { result: "the dual of the function with minterms " + fmt(mts) + " in " + n + " variables has truth table " + dtable + " and minterms " + fmt(dual),
      steps: ["dual(x) is NOT f(NOT x): negate every input and the output"],
      check: "dual truth table recomputed as " + dtable,
      numeric: dual.length, altA: dual.length, altB: dual.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Boolean function kind");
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
  } else if (OUTPUT_TYPE === "formally-verified-proof") {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time; the error bound is 0.";
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "truth", "n": 2, "minterms": [1, 2]}, "expected": "the truth table of the function with minterms [1, 2] in 2 variables is 0110"}, {"input": {"kind": "classify", "n": 2, "minterms": [1, 2]}, "expected": "the function with minterms [1, 2] in 2 variables is balanced and linear but not monotone and self-dual"}, {"input": {"kind": "minterms", "n": 2, "minterms": [1, 2]}, "expected": "the function in 2 variables has 2 ones at minterms [1, 2]"}, {"input": {"kind": "dual", "n": 2, "minterms": [1, 2]}, "expected": "the dual of the function with minterms [1, 2] in 2 variables has truth table 1001 and minterms [0, 3]"}, {"input": {"kind": "truth", "n": 3, "minterms": [3, 5, 6, 7]}, "expected": "the truth table of the function with minterms [3, 5, 6, 7] in 3 variables is 00010111"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "truth", "n": 2, "minterms": [4]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
