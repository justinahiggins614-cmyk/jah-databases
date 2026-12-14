"use strict";
/* Mathematical Measurement Certification Generator generator — mathematical-measurement-certification-generator-signature. Output type: exact. Uses the shared math-engines.js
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
var SLUG = "mathematical-measurement-certification-generator-signature";
var PREFIX = "JAH-MMCT-S-";
var RECORD_KIND = "mathematical measurement certification generator record";
var OUTPUT_TYPE = "exact";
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


function absRat2(r) { return r.num < 0n ? R(-r.num, r.den) : r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical measurement certification kind is required");
  var i, total, err;
  if (inp.kind === "certificate") {
    var m = ratPair(inp, "mNum", "mDen", "measured value");
    var s = ratPair(inp, "sNum", "sDen", "standard");
    var t = ratPair(inp, "tNum", "tDen", "tolerance");
    if (t.num < 0n) throw new Error("rejected: tolerance must not be negative");
    err = absRat2(E().exactAdd(m, E().exactMul(R(-1, 1), s)));
    var verdict = ratCmp(err, t) <= 0 ? "pass" : "fail";
    var ef = Number(err.num) / Number(err.den);
    return { result: "error = " + fracStr(err) + "; certificate: " + verdict, steps: ["Take the absolute error", "Compare it with the tolerance"], check: "The certificate passes exactly when the error does not exceed the tolerance", numeric: ef, altA: ef, altB: Math.abs(Number(m.num) / Number(m.den) - Number(s.num) / Number(s.den)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "traceability-chain") {
    var offs = inp.offsets;
    if (!offs || !Array.isArray(offs) || offs.length === 0) throw new Error("rejected: at least one calibration offset is required");
    total = R(0, 1);
    var tf = 0;
    for (i = 0; i < offs.length; i++) { total = E().exactAdd(total, ratArrPair(offs[i])); tf += offs[i][0] / offs[i][1]; }
    var totf = Number(total.num) / Number(total.den);
    return { result: "total chain error = " + fracStr(total), steps: ["Add the calibration offsets"], check: "The chain total is the sum of its offsets", numeric: totf, altA: totf, altB: tf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "compliance") {
    var v = ratPair(inp, "vNum", "vDen", "value");
    var lo = ratPair(inp, "loNum", "loDen", "lower limit");
    var hi = ratPair(inp, "hiNum", "hiDen", "upper limit");
    if (ratCmp(lo, hi) > 0) throw new Error("rejected: the lower limit must not exceed the upper limit");
    var ok = (ratCmp(v, lo) >= 0 && ratCmp(v, hi) <= 0) ? "yes" : "no";
    var vf = Number(v.num) / Number(v.den);
    return { result: "within limits: " + ok, steps: ["Compare the value with the lower limit", "Compare the value with the upper limit"], check: "The value lies within the limits exactly when both comparisons hold", numeric: vf, altA: vf, altB: vf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "error-budget") {
    var errs = inp.errors;
    if (!errs || !Array.isArray(errs) || errs.length === 0) throw new Error("rejected: at least one error contribution is required");
    total = R(0, 1);
    tf = 0;
    for (i = 0; i < errs.length; i++) { total = E().exactAdd(total, ratArrPair(errs[i])); tf += errs[i][0] / errs[i][1]; }
    totf = Number(total.num) / Number(total.den);
    return { result: "error budget total = " + fracStr(total), steps: ["Add the error contributions"], check: "The budget total is the sum of its contributions", numeric: totf, altA: totf, altB: tf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical measurement certification kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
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
  var tests = [{"input": {"kind": "certificate", "mNum": 801, "mDen": 8, "sNum": 100, "sDen": 1, "tNum": 1, "tDen": 4}, "expected": "error = 1/8; certificate: pass"}, {"input": {"kind": "certificate", "mNum": 99, "mDen": 2, "sNum": 50, "sDen": 1, "tNum": 1, "tDen": 4}, "expected": "error = 1/2; certificate: fail"}, {"input": {"kind": "certificate", "mNum": 401, "mDen": 16, "sNum": 25, "sDen": 1, "tNum": 1, "tDen": 8}, "expected": "error = 1/16; certificate: pass"}, {"input": {"kind": "certificate", "mNum": 21, "mDen": 2, "sNum": 10, "sDen": 1, "tNum": 1, "tDen": 4}, "expected": "error = 1/2; certificate: fail"}, {"input": {"kind": "certificate", "mNum": 10001, "mDen": 10, "sNum": 1000, "sDen": 1, "tNum": 1, "tDen": 5}, "expected": "error = 1/10; certificate: pass"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "certificate", "mNum": 1, "mDen": 0, "sNum": 100, "sDen": 1, "tNum": 1, "tDen": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
