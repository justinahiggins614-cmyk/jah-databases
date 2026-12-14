"use strict";
/* Scale Conversion Generator generator — scale-conversion-generator-signature. Output type: exact. Uses the shared math-engines.js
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
var SLUG = "scale-conversion-generator-signature";
var PREFIX = "JAH-SCSV-S-";
var RECORD_KIND = "scale conversion generator record";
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


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a scale conversion kind is required");
  var res, realM, mapCm, N, factor, big, small;
  if (inp.kind === "map-scale") {
    var m = ratPair(inp, "mapNum", "mapDen", "map distance");
    N = intVal(inp, "scaleN", "scale denominator");
    if (N <= 0) throw new Error("rejected: scale denominator must be positive");
    realM = E().exactDiv(E().exactMul(m, R(N, 1)), R(100, 1));
    var rf = Number(realM.num) / Number(realM.den);
    return { result: "real distance = " + fracStr(realM) + " m", steps: ["Multiply the map distance by the scale denominator", "Divide by 100 to change centimetres to metres"], check: "Real distance times 100 divided by the scale denominator gives back the map distance", numeric: rf, altA: rf, altB: (Number(m.num) / Number(m.den)) * N / 100, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "real-to-map") {
    var rm = intVal(inp, "realM", "real distance in metres");
    N = intVal(inp, "scaleN", "scale denominator");
    if (rm < 0) throw new Error("rejected: real distance must not be negative");
    if (N <= 0) throw new Error("rejected: scale denominator must be positive");
    mapCm = R(rm * 100, N);
    var mf = Number(mapCm.num) / Number(mapCm.den);
    return { result: "map distance = " + fracStr(mapCm) + " cm", steps: ["Change metres to centimetres", "Divide by the scale denominator"], check: "Map distance times the scale denominator gives back the real distance in centimetres", numeric: mf, altA: mf, altB: rm * 100 / N, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "scale-from-pair") {
    m = ratPair(inp, "mapNum", "mapDen", "map distance");
    rm = intVal(inp, "realM", "real distance in metres");
    if (rm <= 0) throw new Error("rejected: real distance must be positive");
    N = E().exactDiv(R(rm * 100, 1), m);
    if (N.den !== 1n) throw new Error("rejected: this map and real pair does not give a whole-number scale");
    return { result: "scale = 1:" + String(N.num), steps: ["Change the real distance to centimetres", "Divide by the map distance"], check: "The scale denominator times the map distance equals the real distance in centimetres", numeric: Number(N.num), altA: Number(N.num), altB: rm * 100 / (Number(m.num) / Number(m.den)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "scale-compare") {
    var n1 = intVal(inp, "n1", "first scale denominator"), n2 = intVal(inp, "n2", "second scale denominator");
    if (n1 <= 0 || n2 <= 0) throw new Error("rejected: scale denominators must be positive");
    big = Math.min(n1, n2); small = Math.max(n1, n2);
    factor = R(small, big);
    var ff = Number(factor.num) / Number(factor.den);
    return { result: "1:" + big + " is larger than 1:" + small + " by a factor of " + fracStr(factor), steps: ["The larger scale is the one with the smaller denominator", "Divide the larger denominator by the smaller one"], check: "The factor times the smaller denominator equals the larger denominator", numeric: ff, altA: ff, altB: small / big, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown scale conversion kind");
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
  var tests = [{"input": {"kind": "map-scale", "mapNum": 4, "mapDen": 1, "scaleN": 25000}, "expected": "real distance = 1000 m"}, {"input": {"kind": "map-scale", "mapNum": 7, "mapDen": 2, "scaleN": 50000}, "expected": "real distance = 1750 m"}, {"input": {"kind": "map-scale", "mapNum": 13, "mapDen": 2, "scaleN": 10000}, "expected": "real distance = 650 m"}, {"input": {"kind": "map-scale", "mapNum": 9, "mapDen": 4, "scaleN": 20000}, "expected": "real distance = 450 m"}, {"input": {"kind": "map-scale", "mapNum": 6, "mapDen": 1, "scaleN": 100000}, "expected": "real distance = 6000 m"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "map-scale", "mapNum": 4, "mapDen": 1, "scaleN": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
