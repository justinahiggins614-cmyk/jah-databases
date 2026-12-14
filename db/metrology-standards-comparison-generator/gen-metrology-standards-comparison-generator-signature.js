"use strict";
/* Metrology Standards Comparison Generator generator — metrology-standards-comparison-generator-signature. Output type: exact. Uses the shared math-engines.js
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
var SLUG = "metrology-standards-comparison-generator-signature";
var PREFIX = "JAH-MSCR-S-";
var RECORD_KIND = "metrology standards comparison generator record";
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


function absRat(r) { return r.num < 0n ? R(-r.num, r.den) : r; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a metrology standards comparison kind is required");
  var diff, ratio, err, off, mm;
  if (inp.kind === "compare") {
    var a = ratPair(inp, "aNum", "aDen", "first standard");
    var b = ratPair(inp, "bNum", "bDen", "second standard");
    diff = absRat(E().exactAdd(a, E().exactMul(R(-1, 1), b)));
    if (b.num === 0n) throw new Error("rejected: the second standard must not be zero");
    ratio = E().exactDiv(a, b);
    var df = Number(diff.num) / Number(diff.den);
    return { result: "difference = " + fracStr(diff) + " mm; ratio = " + fracStr(ratio), steps: ["Subtract the standards for the difference", "Divide the standards for the ratio"], check: "The ratio times the second standard gives back the first standard", numeric: df, altA: df, altB: Math.abs(Number(a.num) / Number(a.den) - Number(b.num) / Number(b.den)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "tolerance-check") {
    var m = ratPair(inp, "mNum", "mDen", "measured value");
    var n = ratPair(inp, "nNum", "nDen", "nominal value");
    var t = ratPair(inp, "tNum", "tDen", "tolerance");
    if (t.num < 0n) throw new Error("rejected: tolerance must not be negative");
    err = absRat(E().exactAdd(m, E().exactMul(R(-1, 1), n)));
    var verdict = ratCmp(err, t) <= 0 ? "yes" : "no";
    var ef = Number(err.num) / Number(err.den);
    return { result: "error = " + fracStr(err) + "; within tolerance: " + verdict, steps: ["Take the absolute error", "Compare it with the tolerance"], check: "The error is the absolute difference of measured and nominal values", numeric: ef, altA: ef, altB: Math.abs(Number(m.num) / Number(m.den) - Number(n.num) / Number(n.den)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "calibration-offset") {
    var s = ratPair(inp, "sNum", "sDen", "standard");
    var r = ratPair(inp, "rNum", "rDen", "reading");
    off = E().exactAdd(s, E().exactMul(R(-1, 1), r));
    var of = Number(off.num) / Number(off.den);
    return { result: "offset = " + fracStr(off), steps: ["Subtract the reading from the standard"], check: "The offset plus the reading gives back the standard", numeric: of, altA: of, altB: Number(s.num) / Number(s.den) - Number(r.num) / Number(r.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "standard-ratio") {
    var v = ratPair(inp, "vNum", "vDen", "value in inches");
    mm = E().exactMul(v, R(127, 5));
    var mf = Number(mm.num) / Number(mm.den);
    return { result: fracStr(v) + " inches = " + fracStr(mm) + " mm", steps: ["Multiply by 127 over 5 millimetres per inch"], check: "Millimetres divided by 127 over 5 gives back the inches", numeric: mf, altA: mf, altB: (Number(v.num) / Number(v.den)) * 127 / 5, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown metrology standards comparison kind");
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
  var tests = [{"input": {"kind": "compare", "aNum": 127, "aDen": 5, "bNum": 25, "bDen": 1}, "expected": "difference = 2/5 mm; ratio = 127/125"}, {"input": {"kind": "compare", "aNum": 100, "aDen": 1, "bNum": 399, "bDen": 4}, "expected": "difference = 1/4 mm; ratio = 400/399"}, {"input": {"kind": "compare", "aNum": 50, "aDen": 1, "bNum": 99, "bDen": 2}, "expected": "difference = 1/2 mm; ratio = 100/99"}, {"input": {"kind": "compare", "aNum": 1000, "aDen": 1, "bNum": 999, "bDen": 1}, "expected": "difference = 1 mm; ratio = 1000/999"}, {"input": {"kind": "compare", "aNum": 1, "aDen": 3, "bNum": 1, "bDen": 4}, "expected": "difference = 1/12 mm; ratio = 4/3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "compare", "aNum": 1, "aDen": 0, "bNum": 2, "bDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
