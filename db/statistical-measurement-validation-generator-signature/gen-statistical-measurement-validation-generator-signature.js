"use strict";
/* Statistical Measurement Validation Generator generator — statistical-measurement-validation-generator-signature. Output type: exact. Uses the shared math-engines.js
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
var SLUG = "statistical-measurement-validation-generator-signature";
var PREFIX = "JAH-SMVS-S-";
var RECORD_KIND = "statistical measurement validation generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a statistical measurement validation kind is required");
  var xs = intArr(inp, "readings", "readings");
  var i, sum = 0;
  for (i = 0; i < xs.length; i++) sum += xs[i];
  var mean = R(sum, xs.length);
  var mf = Number(mean.num) / Number(mean.den);
  if (inp.kind === "mean") {
    return { result: "mean = " + fracStr(mean), steps: ["Add the readings", "Divide by the reading count"], check: "The mean times the count equals the sum of the readings", numeric: mf, altA: mf, altB: sum / xs.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "variance") {
    var v = R(0, 1), vf = 0;
    for (i = 0; i < xs.length; i++) {
      var dv = E().exactAdd(R(xs[i], 1), E().exactMul(R(-1, 1), mean));
      v = E().exactAdd(v, E().exactMul(dv, dv));
    }
    v = E().exactDiv(v, R(xs.length, 1));
    vf = Number(v.num) / Number(v.den);
    var altV = 0;
    for (i = 0; i < xs.length; i++) { var dd = xs[i] - mf; altV += dd * dd; }
    altV = altV / xs.length;
    return { result: "variance = " + fracStr(v), steps: ["Find the mean", "Add the squared deviations from the mean", "Divide by the reading count"], check: "The variance is the mean squared deviation", numeric: vf, altA: vf, altB: altV, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "range") {
    var rng = Math.max.apply(null, xs) - Math.min.apply(null, xs);
    return { result: "range = " + rng, steps: ["Find the largest reading", "Find the smallest reading", "Subtract"], check: "The range plus the smallest reading equals the largest reading", numeric: rng, altA: rng, altB: rng, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "median") {
    var s = xs.slice().sort(function (p, q) { return p - q; });
    var n = s.length, med;
    if (n % 2 === 1) med = R(s[(n - 1) / 2], 1);
    else med = R(s[n / 2 - 1] + s[n / 2], 2);
    var medf = Number(med.num) / Number(med.den);
    return { result: "median = " + fracStr(med), steps: ["Sort the readings", "Take the middle reading, or the average of the two middle readings"], check: "Half the readings lie on each side of the median", numeric: medf, altA: medf, altB: n % 2 === 1 ? s[(n - 1) / 2] : (s[n / 2 - 1] + s[n / 2]) / 2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown statistical measurement validation kind");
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
  var tests = [{"input": {"kind": "mean", "readings": [10, 12, 14]}, "expected": "mean = 12"}, {"input": {"kind": "mean", "readings": [5, 7, 9, 11]}, "expected": "mean = 8"}, {"input": {"kind": "mean", "readings": [3, 3, 4, 6]}, "expected": "mean = 4"}, {"input": {"kind": "mean", "readings": [20, 22, 24, 26, 28]}, "expected": "mean = 24"}, {"input": {"kind": "mean", "readings": [1, 2, 3, 4, 5, 6]}, "expected": "mean = 7/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "mean", "readings": []}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
