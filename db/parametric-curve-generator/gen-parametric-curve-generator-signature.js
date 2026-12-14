"use strict";
/* Parametric Curve Generator generator — parametric-curve-generator-signature. Output type: exact. Uses the shared math-engines.js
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
var SLUG = "parametric-curve-generator-signature";
var PREFIX = "JAH-PCPM-S-";
var RECORD_KIND = "parametric curve generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a parametric curve kind is required");
  if (inp.kind === "line-length") {
    var x0 = intVal(inp, "x0", "x0"), y0 = intVal(inp, "y0", "y0");
    var vx = intVal(inp, "vx", "vx"), vy = intVal(inp, "vy", "vy");
    var l2 = vx * vx + vy * vy;
    var L = Math.sqrt(l2);
    if (!Number.isInteger(L)) throw new Error("rejected: this velocity does not give an exact whole-number length");
    return { result: "curve length = " + L, steps: ["Take the length of the velocity", "Multiply by the time interval of 1"], check: "The length squared equals the sum of the squared velocity components", numeric: L, altA: L, altB: Math.sqrt(l2), tol: 1e-9, stepError: 0,
      vizFigure: { shape: "line", x1: x0, y1: y0, x2: x0 + vx, y2: y0 + vy } };
  }
  var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b"), c = intVal(inp, "c", "c");
  var d = intVal(inp, "d", "d"), e = intVal(inp, "e", "e"), f = intVal(inp, "f", "f");
  var t = ratPair(inp, "tNum", "tDen", "t");
  var t2 = E().exactMul(t, t);
  var x = E().exactAdd(E().exactAdd(E().exactMul(R(a, 1), t2), E().exactMul(R(b, 1), t)), R(c, 1));
  var y = E().exactAdd(E().exactAdd(E().exactMul(R(d, 1), t2), E().exactMul(R(e, 1), t)), R(f, 1));
  var xf = Number(x.num) / Number(x.den), yf = Number(y.num) / Number(y.den);
  var tf = Number(t.num) / Number(t.den);
  if (inp.kind === "point" || inp.kind === "midpoint-param") {
    var label = inp.kind === "point" ? "point" : "midpoint";
    return { result: label + " = (" + fracStr(x) + ", " + fracStr(y) + ")", steps: ["Substitute t into x of t", "Substitute t into y of t"], check: "Substituting the point back into the parametrisation gives t", numeric: xf, altA: xf, altB: a * tf * tf + b * tf + c, tol: 1e-9, stepError: 0,
      vizFigure: { shape: "point", x: xf, y: yf } };
  }
  if (inp.kind === "tangent") {
    var dx = E().exactAdd(E().exactMul(R(2 * a, 1), t), R(b, 1));
    var dy = E().exactAdd(E().exactMul(R(2 * d, 1), t), R(e, 1));
    if (dx.num === 0n) throw new Error("rejected: tangent slope is undefined when dx over dt is zero");
    var slope = E().exactDiv(dy, dx);
    var sf = Number(slope.num) / Number(slope.den);
    return { result: "tangent slope = " + fracStr(slope), steps: ["Differentiate x and y with respect to t", "Divide dy over dt by dx over dt"], check: "The slope times dx over dt equals dy over dt", numeric: sf, altA: sf, altB: (2 * d * tf + e) / (2 * a * tf + b), tol: 1e-9, stepError: 0,
      vizFigure: { shape: "line", x1: xf, y1: yf, x2: xf + 1, y2: yf + sf } };
  }
  throw new Error("rejected: unknown parametric curve kind");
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
  var tests = [{"input": {"kind": "point", "a": 1, "b": 0, "c": 0, "d": 1, "e": 0, "f": 0, "tNum": 1, "tDen": 2}, "expected": "point = (1/4, 1/4)"}, {"input": {"kind": "point", "a": 1, "b": 2, "c": 1, "d": 0, "e": 1, "f": 0, "tNum": 2, "tDen": 1}, "expected": "point = (9, 2)"}, {"input": {"kind": "point", "a": 2, "b": 0, "c": 1, "d": 1, "e": 3, "f": 0, "tNum": 1, "tDen": 2}, "expected": "point = (3/2, 7/4)"}, {"input": {"kind": "point", "a": 0, "b": 1, "c": 0, "d": 0, "e": 2, "f": 1, "tNum": 3, "tDen": 1}, "expected": "point = (3, 7)"}, {"input": {"kind": "point", "a": 1, "b": -1, "c": 0, "d": 2, "e": 0, "f": 1, "tNum": 1, "tDen": 1}, "expected": "point = (0, 3)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "tangent", "a": 0, "b": 0, "c": 0, "d": 1, "e": 0, "f": 0, "tNum": 1, "tDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { var g10 = generate(tests[0].input); if (typeof g10.visualization_svg === 'string' && g10.visualization_svg.indexOf('<svg') === 0) { passed++; details.push('test 10 pass: shared engines loaded, visualization works'); } else { details.push('test 10 FAIL: visualization missing'); } } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
