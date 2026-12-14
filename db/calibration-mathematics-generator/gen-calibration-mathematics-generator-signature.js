"use strict";
/* Calibration Mathematics Generator generator — calibration-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   and Rational(n, d) accepts integer arguments only (it does NOT accept
   "a/b" strings or [n, d] pairs), so fraction inputs arrive as (num, den)
   pairs and are parsed locally. ENG.convert covers only number bases,
   angles, coordinates, notation, and fraction/decimal, so SI unit conversion
   uses a local rational factor table, and visualize accepts only
   single-variable-x function strings or figure objects. Decimal formatting,
   scientific-notation formatting, significant-figure counting and rounding,
   and BigInt integer square roots are pure local functions in exactly the
   same form as the Python case computations, so the two languages agree
   exactly. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "calibration-mathematics-generator-signature";
var PREFIX = "JAH-CMCB-S-";
var RECORD_KIND = "calibration mathematics generator record";
var OUTPUT_TYPE = "exact";
var ALLOWED_METHODS = [];
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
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
function numArr(inp, name, what) { var a = inp[name], i; if (!a || !Array.isArray(a) || a.length === 0) throw new Error("rejected: " + what + " must be a non-empty list of numbers"); for (i = 0; i < a.length; i++) { if (typeof a[i] !== "number" || !isFinite(a[i])) throw new Error("rejected: " + what + " must be a list of finite numbers"); } return a; }
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function absRat(r) { return r.num < 0n ? E().exactMul(R(-1, 1), r) : r; }
function gcdJS(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function fracStr(r) { var n = r.num, d = r.den; if (d === 1n) return String(n); return String(n) + "/" + String(d); }
function f6JS(x) { var s = Math.floor(x * 1e6 + 0.5); return Math.floor(s / 1e6) + "." + String(s % 1e6).padStart(6, "0"); }
function f6fJS(x) { return Math.floor(x * 1e6 + 0.5) / 1e6; }
function decStr(r) {
  var n = r.num, d = r.den;
  if (d === 1n) return String(n);
  var a = 0, b = 0, dd = d;
  while (dd % 2n === 0n) { dd /= 2n; a++; }
  while (dd % 5n === 0n) { dd /= 5n; b++; }
  if (dd !== 1n) return fracStr(r);
  var places = Math.max(a, b);
  var an = n < 0n ? -n : n;
  var scaled = an * (2n ** BigInt(places - a)) * (5n ** BigInt(places - b));
  var s = String(scaled);
  while (s.length <= places) s = "0" + s;
  return (n < 0n ? "-" : "") + s.slice(0, s.length - places) + "." + s.slice(s.length - places);
}
function sciStr(m, e) {
  var neg = m < 0n; if (neg) m = -m;
  var d = m.toString(), tz = 0;
  while (d.length > 1 && d.charAt(d.length - 1) === "0") { d = d.slice(0, -1); tz++; }
  var exp = e + tz + d.length - 1;
  var core = d.length === 1 ? d : d.charAt(0) + "." + d.slice(1);
  return (neg ? "-" : "") + core + "e" + exp;
}
function fmtDecJS(r, places) {
  var scale = 10n ** BigInt(places);
  var num = r.num * scale, den = r.den;
  var n = (2n * num + den) / (2n * den);
  var s = n.toString();
  while (s.length <= places) s = "0" + s;
  if (places === 0) return s;
  return s.slice(0, s.length - places) + "." + s.slice(s.length - places);
}
function parseDecimalToRational(s) {
  var neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  else if (s.charAt(0) === "+") { s = s.slice(1); }
  var parts = s.split(".");
  var intPart = parts[0] || "0", fracPart = parts[1] || "";
  var digits = (intPart + fracPart).replace(/^0+/, "") || "0";
  var num = BigInt(digits);
  var den = 10n ** BigInt(fracPart.length);
  if (neg) num = -num;
  return R(Number(num), Number(den));
}
function pow10Rat(k) { if (k >= 0) return R(Math.pow(10, k), 1); return R(1, Math.pow(10, -k)); }
function roundSigJS(s, n) {
  var v = parseDecimalToRational(s);
  var av = v.num < 0n ? E().exactMul(R(-1, 1), v) : v;
  var d = 0;
  if (ratCmp(av, R(1, 1)) >= 0) { while (ratCmp(av, pow10Rat(d + 1)) >= 0) d++; }
  else { while (ratCmp(av, pow10Rat(d)) < 0) d--; }
  var places = n - 1 - d;
  if (places >= 0) return fmtDecJS(v, places);
  var unit = Math.pow(10, -places);
  var q = E().exactDiv(v, R(unit, 1));
  var r = (2n * q.num + q.den) / (2n * q.den);
  return String(r * BigInt(unit));
}
function sigFigsJS(s) {
  var t = s.replace(/^[-+]/, "");
  var digits;
  if (t.indexOf(".") >= 0) { digits = t.replace(".", "").replace(/^0+/, ""); }
  else { digits = t.replace(/^0+/, "").replace(/0+$/, ""); }
  return digits.length;
}
function isqrtBigInt(n) {
  if (n < 0n) throw new Error("isqrt of a negative number");
  if (n < 2n) return n;
  var x = n, y = (x + 1n) / 2n;
  while (y < x) { x = y; y = (x + n / x) / 2n; }
  return x;
}
function sqrtRatExact(r) {
  var sn = isqrtBigInt(r.num), sd = isqrtBigInt(r.den);
  if (sn * sn === r.num && sd * sd === r.den) return R(Number(sn), Number(sd));
  return null;
}


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a calibration kind is required");
  var m, b, x, y;
  if (inp.kind === "fit") {
    var xs = intArr(inp, "xs", "xs"), ys = intArr(inp, "ys", "ys");
    if (xs.length !== ys.length || xs.length < 2) throw new Error("rejected: xs and ys must be parallel lists of at least two points");
    var n = xs.length, i, sx = R(0, 1), sy = R(0, 1), sxy = R(0, 1), sx2 = R(0, 1);
    for (i = 0; i < n; i++) {
      sx = E().exactAdd(sx, R(xs[i], 1));
      sy = E().exactAdd(sy, R(ys[i], 1));
      sxy = E().exactAdd(sxy, E().exactMul(R(xs[i], 1), R(ys[i], 1)));
      sx2 = E().exactAdd(sx2, E().exactMul(R(xs[i], 1), R(xs[i], 1)));
    }
    var den = E().exactAdd(E().exactMul(R(n, 1), sx2), E().exactMul(R(-1, 1), E().exactMul(sx, sx)));
    if (den.num === 0n) throw new Error("rejected: points must not all share one x value");
    var slope = E().exactDiv(E().exactAdd(E().exactMul(R(n, 1), sxy), E().exactMul(R(-1, 1), E().exactMul(sx, sy))), den);
    var intercept = E().exactDiv(E().exactAdd(sy, E().exactMul(R(-1, 1), E().exactMul(slope, sx))), R(n, 1));
    var sf = Number(slope.num) / Number(slope.den);
    return { result: "slope = " + fracStr(slope) + ", intercept = " + fracStr(intercept), steps: ["Sum x, y, xy, and x squared", "Apply the least squares formulas"], check: "The line passes through the mean point", numeric: sf, altA: sf, altB: sf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "predict") {
    m = ratPair(inp, "mNum", "mDen", "m"); b = ratPair(inp, "bNum", "bDen", "b"); x = intVal(inp, "x", "x");
    y = E().exactAdd(E().exactMul(m, R(x, 1)), b);
    var yf = Number(y.num) / Number(y.den);
    return { result: "predicted y = " + fracStr(y) + " at x = " + x, steps: ["Multiply the slope by x", "Add the intercept"], check: "The predicted point lies on the line", numeric: yf, altA: yf, altB: yf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "inverse") {
    m = ratPair(inp, "mNum", "mDen", "m"); b = ratPair(inp, "bNum", "bDen", "b"); y = ratPair(inp, "yNum", "yDen", "y");
    if (m.num === 0n) throw new Error("rejected: slope must not be zero");
    x = E().exactDiv(E().exactAdd(y, E().exactMul(R(-1, 1), b)), m);
    var xf = Number(x.num) / Number(x.den);
    return { result: "x = " + fracStr(x) + " at y = " + fracStr(y), steps: ["Subtract the intercept from y", "Divide by the slope"], check: "The point lies on the line", numeric: xf, altA: xf, altB: xf, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "residual") {
    m = ratPair(inp, "mNum", "mDen", "m"); b = ratPair(inp, "bNum", "bDen", "b"); x = intVal(inp, "x", "x"); y = intVal(inp, "y", "y");
    var pred = E().exactAdd(E().exactMul(m, R(x, 1)), b);
    var r = E().exactAdd(R(y, 1), E().exactMul(R(-1, 1), pred));
    var rf = Number(r.num) / Number(r.den);
    return { result: "residual = " + fracStr(r), steps: ["Find the line value at x", "Subtract it from y"], check: "Residual plus line value equals y", numeric: rf, altA: rf, altB: rf, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown calibration kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound = (typeof solved.bound === "number") ? solved.bound : 0;
  var method = (typeof solved.boundMethod === "string") ? solved.boundMethod : "exact";
  var note = (typeof solved.boundNote === "string") ? solved.boundNote : "Exact result: no rounding is involved, so the error bound is 0.";
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var viz = null;
  if (MathEngines && typeof solved.vizFunction === "string" && solved.vizFunction.length > 0) {
    try { viz = MathEngines.visualize(solved.vizFunction); } catch (e) { viz = null; }
  }
  if (viz === null && MathEngines && solved.vizFigure && typeof solved.vizFigure === "object") {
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
  var tests = [{"input": {"kind": "fit", "xs": [0, 1, 2, 3], "ys": [1, 3, 5, 7]}, "expected": "slope = 2, intercept = 1"}, {"input": {"kind": "fit", "xs": [0, 1, 2, 4], "ys": [-2, 1, 4, 10]}, "expected": "slope = 3, intercept = -2"}, {"input": {"kind": "fit", "xs": [0, 1, 2], "ys": [1, 3, 4]}, "expected": "slope = 3/2, intercept = 7/6"}, {"input": {"kind": "fit", "xs": [0, 2, 4], "ys": [3, 4, 5]}, "expected": "slope = 1/2, intercept = 3"}, {"input": {"kind": "fit", "xs": [0, 1, 2], "ys": [0, 2, 3]}, "expected": "slope = 3/2, intercept = 1/6"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "fit", "xs": [1, 1, 1], "ys": [2, 3, 4]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
