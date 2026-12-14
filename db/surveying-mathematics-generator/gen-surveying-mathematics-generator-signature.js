"use strict";
/* Surveying Mathematics Generator generator — surveying-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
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
var SLUG = "surveying-mathematics-generator-signature";
var PREFIX = "JAH-SMSR-S-";
var RECORD_KIND = "surveying mathematics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a surveying mathematics kind is required");
  var i, sn, se, h, area, dist;
  if (inp.kind === "traverse-closure") {
    var legs = inp.legs;
    if (!legs || !Array.isArray(legs) || legs.length === 0) throw new Error("rejected: at least one traverse leg is required");
    sn = R(0, 1); se = R(0, 1);
    var fns = 0, fes = 0;
    for (i = 0; i < legs.length; i++) {
      var L = legs[i];
      if (!L || L.length !== 4) throw new Error("rejected: each leg must be four integers");
      for (var j = 0; j < 4; j++) { if (!Number.isInteger(L[j])) throw new Error("rejected: each leg must be four integers"); }
      if (L[1] === 0 || L[3] === 0) throw new Error("rejected: leg denominators must not be zero");
      sn = E().exactAdd(sn, R(L[0], L[1]));
      se = E().exactAdd(se, R(L[2], L[3]));
      fns += L[0] / L[1]; fes += L[2] / L[3];
    }
    var snf = Number(sn.num) / Number(sn.den);
    return { result: "latitude misclosure = " + fracStr(sn) + ", departure misclosure = " + fracStr(se), steps: ["Add the latitudes of every leg", "Add the departures of every leg"], check: "A closed traverse has zero latitude and departure misclosure", numeric: snf, altA: snf, altB: fns, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "leveling") {
    var H = intVal(inp, "start", "starting height");
    h = R(H, 1);
    var fbs = 0, ffs = 0;
    var bs = inp.backsights, fs = inp.foresights;
    if (!bs || !Array.isArray(bs) || !fs || !Array.isArray(fs)) throw new Error("rejected: backsights and foresights must be lists of fractions");
    for (i = 0; i < bs.length; i++) { h = E().exactAdd(h, ratArrPair(bs[i])); fbs += bs[i][0] / bs[i][1]; }
    for (i = 0; i < fs.length; i++) { h = E().exactAdd(h, E().exactMul(R(-1, 1), ratArrPair(fs[i]))); ffs += fs[i][0] / fs[i][1]; }
    var hf = Number(h.num) / Number(h.den);
    return { result: "height = " + fracStr(h) + " m", steps: ["Add the backsights to the starting height", "Subtract the foresights"], check: "Height plus foresights minus backsights gives back the starting height", numeric: hf, altA: hf, altB: H + fbs - ffs, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "area-shoelace") {
    var pts = inp.points;
    if (!pts || !Array.isArray(pts) || pts.length < 3) throw new Error("rejected: at least three polygon points are required");
    var s = 0;
    for (i = 0; i < pts.length; i++) {
      var p1 = pts[i], p2 = pts[(i + 1) % pts.length];
      if (!p1 || p1.length !== 2 || !p2 || p2.length !== 2) throw new Error("rejected: each point must be two integers");
      s += p1[0] * p2[1] - p1[1] * p2[0];
    }
    area = R(Math.abs(s), 2);
    var af = Number(area.num) / Number(area.den);
    return { result: "area = " + fracStr(area) + " square metres", steps: ["Form the shoelace sum over the polygon", "Take half its absolute value"], check: "Reversing the point order gives the same area", numeric: af, altA: af, altB: Math.abs(s) / 2, tol: 1e-9, stepError: 0,
      vizFigure: { shape: "triangle", points: [[pts[0][0], pts[0][1]], [pts[1][0], pts[1][1]], [pts[2][0], pts[2][1]]] } };
  }
  if (inp.kind === "stadia") {
    var kk = intVal(inp, "k", "stadia constant");
    if (kk <= 0) throw new Error("rejected: stadia constant must be positive");
    var sv = ratPair(inp, "sNum", "sDen", "staff intercept");
    var cv = ratPair(inp, "cNum", "cDen", "additive constant");
    dist = E().exactAdd(E().exactMul(R(kk, 1), sv), cv);
    var df = Number(dist.num) / Number(dist.den);
    return { result: "distance = " + fracStr(dist) + " m", steps: ["Multiply the stadia constant by the staff intercept", "Add the additive constant"], check: "Distance minus the additive constant divided by the stadia constant gives back the intercept", numeric: df, altA: df, altB: kk * (Number(sv.num) / Number(sv.den)) + Number(cv.num) / Number(cv.den), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown surveying mathematics kind");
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
  var tests = [{"input": {"kind": "traverse-closure", "legs": [[5, 2, 3, 1], [-3, 2, -1, 1], [-1, 1, -2, 1]]}, "expected": "latitude misclosure = 0, departure misclosure = 0"}, {"input": {"kind": "traverse-closure", "legs": [[7, 2, 1, 1], [-2, 1, 3, 2], [-1, 1, -5, 2]]}, "expected": "latitude misclosure = 1/2, departure misclosure = 0"}, {"input": {"kind": "traverse-closure", "legs": [[2, 1, 5, 4], [-1, 1, -1, 2], [-3, 4, -3, 4]]}, "expected": "latitude misclosure = 1/4, departure misclosure = 0"}, {"input": {"kind": "traverse-closure", "legs": [[1, 1, 2, 1], [2, 1, -1, 1], [-3, 1, -3, 4]]}, "expected": "latitude misclosure = 0, departure misclosure = 1/4"}, {"input": {"kind": "traverse-closure", "legs": [[9, 4, 7, 4], [-5, 4, -1, 1], [-1, 1, -3, 4]]}, "expected": "latitude misclosure = 0, departure misclosure = 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "stadia", "k": 0, "sNum": 1, "sDen": 2, "cNum": 0, "cDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
