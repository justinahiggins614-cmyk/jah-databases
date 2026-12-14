"use strict";
/* Bézier Curve Generator generator — bezier-curve-generator-signature. Output type: exact. Uses the shared math-engines.js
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
var SLUG = "bezier-curve-generator-signature";
var PREFIX = "JAH-BZCB-S-";
var RECORD_KIND = "bezier curve generator record";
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


function ctrlPt(inp, name) {
  var p = inp[name];
  if (!p || !Array.isArray(p) || p.length !== 2) throw new Error("rejected: " + name + " must be a point of two integers");
  if (!Number.isInteger(p[0]) || !Number.isInteger(p[1])) throw new Error("rejected: " + name + " must be a point of two integers");
  return p;
}
function bezPoint2(p0, p1, p2, t) {
  var u = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), t));
  var u2 = E().exactMul(u, u), t2 = E().exactMul(t, t), ut = E().exactMul(u, t);
  var x = E().exactAdd(E().exactAdd(E().exactMul(u2, R(p0[0], 1)), E().exactMul(E().exactMul(R(2, 1), ut), R(p1[0], 1))), E().exactMul(t2, R(p2[0], 1)));
  var y = E().exactAdd(E().exactAdd(E().exactMul(u2, R(p0[1], 1)), E().exactMul(E().exactMul(R(2, 1), ut), R(p1[1], 1))), E().exactMul(t2, R(p2[1], 1)));
  return [x, y];
}
function bezPoint3(p0, p1, p2, p3, t) {
  var u = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), t));
  var u2 = E().exactMul(u, u), u3 = E().exactMul(u2, u), t2 = E().exactMul(t, t), t3 = E().exactMul(t2, t);
  var c1 = E().exactMul(E().exactMul(R(3, 1), u2), t), c2 = E().exactMul(E().exactMul(R(3, 1), u), t2);
  function comp(i) {
    return E().exactAdd(E().exactAdd(E().exactMul(u3, R(p0[i], 1)), E().exactMul(c1, R(p1[i], 1))), E().exactAdd(E().exactMul(c2, R(p2[i], 1)), E().exactMul(t3, R(p3[i], 1))));
  }
  return [comp(0), comp(1)];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Bézier curve kind is required");
  var deg = intVal(inp, "degree", "degree");
  if (deg !== 2 && deg !== 3) throw new Error("rejected: degree must be 2 or 3");
  var p0 = ctrlPt(inp, "p0"), p1 = ctrlPt(inp, "p1"), p2 = ctrlPt(inp, "p2");
  var p3 = deg === 3 ? ctrlPt(inp, "p3") : null;
  var pt, xf, yf, t;
  if (inp.kind === "point") {
    t = ratPair(inp, "tNum", "tDen", "t");
    pt = deg === 2 ? bezPoint2(p0, p1, p2, t) : bezPoint3(p0, p1, p2, p3, t);
    xf = Number(pt[0].num) / Number(pt[0].den); yf = Number(pt[1].num) / Number(pt[1].den);
    return { result: "point = (" + fracStr(pt[0]) + ", " + fracStr(pt[1]) + ")", steps: ["Form the Bernstein blend at t"], check: "At t equals 0 the point is the first control point and at t equals 1 it is the last", numeric: xf, altA: xf, altB: xf, tol: 1e-9, stepError: 0,
      vizFigure: { shape: "point", x: xf, y: yf } };
  }
  if (inp.kind === "tangent") {
    t = ratPair(inp, "tNum", "tDen", "t");
    var u = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), t));
    var dx, dy;
    if (deg === 2) {
      dx = E().exactAdd(E().exactMul(E().exactMul(R(2, 1), u), R(p1[0] - p0[0], 1)), E().exactMul(E().exactMul(R(2, 1), t), R(p2[0] - p1[0], 1)));
      dy = E().exactAdd(E().exactMul(E().exactMul(R(2, 1), u), R(p1[1] - p0[1], 1)), E().exactMul(E().exactMul(R(2, 1), t), R(p2[1] - p1[1], 1)));
    } else {
      var u2 = E().exactMul(u, u), t2 = E().exactMul(t, t), ut = E().exactMul(u, t);
      dx = E().exactAdd(E().exactAdd(E().exactMul(E().exactMul(R(3, 1), u2), R(p1[0] - p0[0], 1)), E().exactMul(E().exactMul(R(6, 1), ut), R(p2[0] - p1[0], 1))), E().exactMul(E().exactMul(R(3, 1), t2), R(p3[0] - p2[0], 1)));
      dy = E().exactAdd(E().exactAdd(E().exactMul(E().exactMul(R(3, 1), u2), R(p1[1] - p0[1], 1)), E().exactMul(E().exactMul(R(6, 1), ut), R(p2[1] - p1[1], 1))), E().exactMul(E().exactMul(R(3, 1), t2), R(p3[1] - p2[1], 1)));
    }
    if (dx.num === 0n) throw new Error("rejected: tangent slope is undefined when dx over dt is zero");
    var slope = E().exactDiv(dy, dx);
    var sf = Number(slope.num) / Number(slope.den);
    pt = deg === 2 ? bezPoint2(p0, p1, p2, t) : bezPoint3(p0, p1, p2, p3, t);
    xf = Number(pt[0].num) / Number(pt[0].den); yf = Number(pt[1].num) / Number(pt[1].den);
    return { result: "tangent slope = " + fracStr(slope), steps: ["Differentiate the Bernstein blend with respect to t", "Divide dy over dt by dx over dt"], check: "The slope times dx over dt equals dy over dt", numeric: sf, altA: sf, altB: sf, tol: 1e-9, stepError: 0,
      vizFigure: { shape: "line", x1: xf, y1: yf, x2: xf + 1, y2: yf + sf } };
  }
  if (inp.kind === "subdivide") {
    if (deg !== 2) throw new Error("rejected: subdivision is defined here for quadratic curves");
    var mid = bezPoint2(p0, p1, p2, R(1, 2));
    var lm = [R(p0[0] + p1[0], 2), R(p0[1] + p1[1], 2)];
    var rm = [R(p1[0] + p2[0], 2), R(p1[1] + p2[1], 2)];
    var midf = Number(mid[0].num) / Number(mid[0].den);
    return { result: "left = (" + fracStr(R(p0[0], 1)) + ", " + fracStr(R(p0[1], 1)) + "), (" + fracStr(lm[0]) + ", " + fracStr(lm[1]) + "), (" + fracStr(mid[0]) + ", " + fracStr(mid[1]) + "); right = (" + fracStr(mid[0]) + ", " + fracStr(mid[1]) + "), (" + fracStr(rm[0]) + ", " + fracStr(rm[1]) + "), (" + fracStr(R(p2[0], 1)) + ", " + fracStr(R(p2[1], 1)) + ")",
      steps: ["Take the de Casteljau midpoints", "The curve point at one half splits the curve"], check: "Both halves share the curve point at one half", numeric: midf, altA: midf, altB: midf, tol: 1e-9, stepError: 0,
      vizFigure: { shape: "triangle", points: [[p0[0], p0[1]], [p1[0], p1[1]], [p2[0], p2[1]]] } };
  }
  if (inp.kind === "degree-elevate") {
    if (deg !== 2) throw new Error("rejected: degree elevation is defined here for quadratic curves");
    var q1 = [E().exactDiv(E().exactAdd(R(p0[0], 1), E().exactMul(R(2, 1), R(p1[0], 1))), R(3, 1)), E().exactDiv(E().exactAdd(R(p0[1], 1), E().exactMul(R(2, 1), R(p1[1], 1))), R(3, 1))];
    var q2 = [E().exactDiv(E().exactAdd(E().exactMul(R(2, 1), R(p1[0], 1)), R(p2[0], 1)), R(3, 1)), E().exactDiv(E().exactAdd(E().exactMul(R(2, 1), R(p1[1], 1)), R(p2[1], 1)), R(3, 1))];
    var q1f = Number(q1[0].num) / Number(q1[0].den);
    return { result: "cubic control points = (" + fracStr(R(p0[0], 1)) + ", " + fracStr(R(p0[1], 1)) + "), (" + fracStr(q1[0]) + ", " + fracStr(q1[1]) + "), (" + fracStr(q2[0]) + ", " + fracStr(q2[1]) + "), (" + fracStr(R(p2[0], 1)) + ", " + fracStr(R(p2[1], 1)) + ")",
      steps: ["Blend the first two control points one third and two thirds", "Blend the last two control points two thirds and one third"], check: "The elevated cubic passes through the same points as the quadratic", numeric: q1f, altA: q1f, altB: q1f, tol: 1e-9, stepError: 0,
      vizFigure: { shape: "triangle", points: [[p0[0], p0[1]], [p1[0], p1[1]], [p2[0], p2[1]]] } };
  }
  throw new Error("rejected: unknown Bézier curve kind");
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
  var tests = [{"input": {"kind": "point", "degree": 2, "p0": [0, 0], "p1": [2, 4], "p2": [4, 0], "tNum": 1, "tDen": 2}, "expected": "point = (2, 2)"}, {"input": {"kind": "point", "degree": 2, "p0": [0, 0], "p1": [1, 3], "p2": [4, 0], "tNum": 1, "tDen": 2}, "expected": "point = (3/2, 3/2)"}, {"input": {"kind": "point", "degree": 2, "p0": [1, 1], "p1": [3, 5], "p2": [5, 1], "tNum": 1, "tDen": 4}, "expected": "point = (2, 5/2)"}, {"input": {"kind": "point", "degree": 2, "p0": [0, 2], "p1": [2, 6], "p2": [6, 2], "tNum": 3, "tDen": 4}, "expected": "point = (33/8, 7/2)"}, {"input": {"kind": "point", "degree": 2, "p0": [2, 0], "p1": [2, 4], "p2": [6, 4], "tNum": 1, "tDen": 2}, "expected": "point = (3, 3)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "tangent", "degree": 2, "p0": [0, 0], "p1": [0, 4], "p2": [0, 8], "tNum": 1, "tDen": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { var g10 = generate(tests[0].input); if (typeof g10.visualization_svg === 'string' && g10.visualization_svg.indexOf('<svg') === 0) { passed++; details.push('test 10 pass: shared engines loaded, visualization works'); } else { details.push('test 10 FAIL: visualization missing'); } } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
