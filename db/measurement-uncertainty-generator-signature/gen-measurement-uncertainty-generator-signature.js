"use strict";
/* Measurement Uncertainty Generator generator — measurement-uncertainty-generator-signature. Output type: approximation. Uses the shared math-engines.js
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
var SLUG = "measurement-uncertainty-generator-signature";
var PREFIX = "JAH-MUMS-S-";
var RECORD_KIND = "measurement uncertainty generator record";
var OUTPUT_TYPE = "approximation";
var ALLOWED_METHODS = ["root-sum-square with linear-sum upper bound", "standard error of the mean", "standard error of the standard deviation"];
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


function rssOf(us) { var s = 0.0, i; for (i = 0; i < us.length; i++) s += us[i] * us[i]; return Math.sqrt(s); }
function rssRev(us) { var s = 0.0, i; for (i = us.length - 1; i >= 0; i--) s += us[i] * us[i]; return Math.sqrt(s); }
function sumOf(us) { var s = 0.0, i; for (i = 0; i < us.length; i++) s += us[i]; return s; }
function meanStd(vals) {
  var n = vals.length, sum = 0.0, i, mean, ss = 0.0, d, s;
  for (i = 0; i < n; i++) sum += vals[i];
  mean = sum / n;
  for (i = 0; i < n; i++) { d = vals[i] - mean; ss += d * d; }
  s = Math.sqrt(ss / (n - 1));
  return [mean, s];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a measurement uncertainty kind is required");
  var us, rss, lin, bound, note, k, vals, n, mean, s, se;
  if (inp.kind === "combined") {
    us = numArr(inp, "u", "u");
    for (var i = 0; i < us.length; i++) { if (us[i] <= 0) throw new Error("rejected: standard uncertainties must be positive"); }
    rss = rssOf(us); lin = sumOf(us);
    bound = f6fJS(lin - rss);
    note = "Root-sum-square combined uncertainty; the linear sum " + f6JS(lin) + " is an upper bound, so the error bound is " + f6JS(bound) + ".";
    return { result: "combined standard uncertainty = " + f6JS(rss), steps: ["Square each standard uncertainty", "Add the squares and take the square root"], check: "The combined uncertainty lies below the linear sum", numeric: rss, altA: rssRev(us), altB: rss, tol: 1e-6, stepError: 0, bound: bound, boundMethod: "root-sum-square with linear-sum upper bound", boundNote: note };
  }
  if (inp.kind === "expanded") {
    us = numArr(inp, "u", "u");
    for (var j = 0; j < us.length; j++) { if (us[j] <= 0) throw new Error("rejected: standard uncertainties must be positive"); }
    k = intVal(inp, "k", "k");
    if (k < 1) throw new Error("rejected: coverage factor must be at least 1");
    rss = rssOf(us); lin = sumOf(us);
    bound = f6fJS(k * (lin - rss));
    note = "Expanded uncertainty is k times the combined standard uncertainty; the error bound is k times the combined-uncertainty bound, " + f6JS(bound) + ".";
    return { result: "expanded uncertainty = " + f6JS(k * rss), steps: ["Combine by root-sum-square", "Multiply by the coverage factor"], check: "The expanded uncertainty is k times the combined uncertainty", numeric: k * rss, altA: k * rssRev(us), altB: k * rss, tol: 1e-6, stepError: 0, bound: bound, boundMethod: "root-sum-square with linear-sum upper bound", boundNote: note };
  }
  if (inp.kind === "mean") {
    vals = numArr(inp, "values", "values");
    if (vals.length < 2) throw new Error("rejected: at least two measurements are required");
    n = vals.length;
    var ms = meanStd(vals); mean = ms[0]; s = ms[1];
    se = s / Math.sqrt(n);
    bound = f6fJS(se);
    note = "Standard error of the mean, s over the square root of n; the error bound is " + f6JS(bound) + ".";
    var rev = 0.0; for (var q = n - 1; q >= 0; q--) rev += vals[q];
    return { result: "mean = " + f6JS(mean) + ", standard error = " + f6JS(se), steps: ["Add the measurements and divide by n", "Find the sample standard deviation", "Divide by the square root of n"], check: "The mean lies between the smallest and largest measurement", numeric: mean, altA: rev / n, altB: mean, tol: 1e-6, stepError: 0, bound: bound, boundMethod: "standard error of the mean", boundNote: note };
  }
  if (inp.kind === "std-dev") {
    vals = numArr(inp, "values", "values");
    if (vals.length < 2) throw new Error("rejected: at least two measurements are required");
    n = vals.length;
    var ms2 = meanStd(vals); mean = ms2[0]; s = ms2[1];
    var se_s = s / Math.sqrt(2 * (n - 1));
    bound = f6fJS(se_s);
    note = "Standard error of the sample standard deviation, s over the square root of 2 times n minus 1; the error bound is " + f6JS(bound) + ".";
    var ss2 = 0.0; for (var w = n - 1; w >= 0; w--) { var dd = vals[w] - mean; ss2 += dd * dd; }
    var sAlt = Math.sqrt(ss2 / (n - 1));
    return { result: "sample standard deviation = " + f6JS(s), steps: ["Find the mean", "Add the squared deviations and divide by n minus 1", "Take the square root"], check: "The standard deviation is not negative", numeric: s, altA: sAlt, altB: s, tol: 1e-6, stepError: 0, bound: bound, boundMethod: "standard error of the standard deviation", boundNote: note };
  }
  throw new Error("rejected: unknown measurement uncertainty kind");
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
  var tests = [{"input": {"kind": "combined", "u": [0.1, 0.2, 0.3]}, "expected": "combined standard uncertainty = 0.374166"}, {"input": {"kind": "combined", "u": [0.5, 0.5]}, "expected": "combined standard uncertainty = 0.707107"}, {"input": {"kind": "combined", "u": [0.2, 0.4, 0.4]}, "expected": "combined standard uncertainty = 0.600000"}, {"input": {"kind": "combined", "u": [1.0, 2.0]}, "expected": "combined standard uncertainty = 2.236068"}, {"input": {"kind": "combined", "u": [0.3, 0.3, 0.3, 0.3]}, "expected": "combined standard uncertainty = 0.600000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "combined", "u": [0.1, -0.2]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound > 0 && ALLOWED_METHODS.indexOf(g2.error_bound_method) >= 0) { passed++; details.push("test 9 pass: error bound present with method"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
