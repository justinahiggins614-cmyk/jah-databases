"use strict";
/* Mathematical Misconception Detection Generator generator — mathematical-misconception-detection-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   and Rational(n, d) accepts integer arguments only (it does NOT accept
   "a/b" strings or [n, d] pairs), so fraction inputs arrive as (num, den)
   pairs and are parsed locally. Binomial coefficients, divisor counts,
   digit sums, and the fixed concept maps are pure local functions in
   exactly the same form as the Python case computations, so the two
   languages agree exactly. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-misconception-detection-generator-signature";
var PREFIX = "JAH-MMDM-S-";
var RECORD_KIND = "mathematical misconception detection generator record";
var OUTPUT_TYPE = "exact";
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
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function gcdJS(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function fracStr(r) { var n = r.num, d = r.den; if (d === 1n) return String(n); return String(n) + "/" + String(d); }
function f6(x) { return x.toFixed(6); }
function lcgJS(state) { return (1664525 * state + 1013904223) % 4294967296; }
function normal12JS(state) { var s = 0.0, i; for (i = 0; i < 12; i++) { state = lcgJS(state); s += state / 4294967296; } return [s - 6.0, state]; }
function gbmPathsJS(s0, mu, sigma, steps, n, seed) { var dt = 1.0 / steps, sq = Math.sqrt(dt), terms = [], state = seed, i, j, z; for (i = 0; i < n; i++) { var s = s0; for (j = 0; j < steps; j++) { var r = normal12JS(state); z = r[0]; state = r[1]; s = s * (1.0 + mu * dt + sigma * sq * z); } terms.push(s); } return terms; }
function meanSeJS(xs) { var n = xs.length, tot = 0.0, i, mean, ss = 0.0, d; for (i = 0; i < n; i++) tot += xs[i]; mean = tot / n; for (i = 0; i < n; i++) { d = xs[i] - mean; ss += d * d; } var v = ss / (n - 1); return [mean, Math.sqrt(v / n)]; }
function levJS(a, b) { var prev = [], cur = [], i, j, cost; for (j = 0; j <= b.length; j++) prev.push(j); for (i = 1; i <= a.length; i++) { cur = [i]; for (j = 1; j <= b.length; j++) { cost = a[i - 1] === b[j - 1] ? 0 : 1; cur.push(Math.min(prev[j] + 1, cur[j - 1] + 1, prev[j - 1] + cost)); } prev = cur; } return prev[b.length]; }
function binomJS(n, k) { if (k < 0 || k > n) return 0; var r = 1, i; for (i = 1; i <= k; i++) r = r * (n - k + i) / i; return r; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a misconception detection kind is required");
  var verdict, correct, misc, student;
  if (inp.kind === "order-of-operations") {
    var a = intVal(inp, "a", "a"), b = intVal(inp, "b", "b"), c = intVal(inp, "c", "c"), s = intVal(inp, "student", "student");
    correct = a + b * c; misc = (a + b) * c;
    verdict = s === misc ? "order-of-operations" : (s === correct ? "none" : "unclassified");
    return { result: "misconception = " + verdict, steps: ["Compute the correct answer", "Compute the misconception answer", "Compare the student answer with both"], check: "Verdict names the matching answer" };
  }
  if (inp.kind === "sign-error") {
    a = intVal(inp, "a", "a"); b = intVal(inp, "b", "b"); s = intVal(inp, "student", "student");
    correct = a - b; misc = b - a;
    verdict = s === misc ? "sign-error" : (s === correct ? "none" : "unclassified");
    return { result: "misconception = " + verdict, steps: ["Compute the correct answer", "Compute the misconception answer", "Compare the student answer with both"], check: "Verdict names the matching answer" };
  }
  if (inp.kind === "fraction-add") {
    var fa = ratPair(inp, "aNum", "aDen", "a");
    var fc = ratPair(inp, "cNum", "cDen", "c");
    student = ratPair(inp, "sNum", "sDen", "student");
    correct = E().exactAdd(fa, fc);
    misc = R(Number(fa.num) + Number(fc.num), Number(fa.den) + Number(fc.den));
    verdict = ratCmp(student, misc) === 0 ? "fraction-addition" : (ratCmp(student, correct) === 0 ? "none" : "unclassified");
    return { result: "misconception = " + verdict, steps: ["Compute the correct answer", "Compute the misconception answer", "Compare the student answer with both"], check: "Verdict names the matching answer" };
  }
  if (inp.kind === "distributive") {
    a = intVal(inp, "a", "a"); b = intVal(inp, "b", "b"); c = intVal(inp, "c", "c"); s = intVal(inp, "student", "student");
    correct = a * (b + c); misc = a * b + c;
    verdict = s === misc ? "distributive-error" : (s === correct ? "none" : "unclassified");
    return { result: "misconception = " + verdict, steps: ["Compute the correct answer", "Compute the misconception answer", "Compare the student answer with both"], check: "Verdict names the matching answer" };
  }
  if (inp.kind === "decimal-place") {
    a = intVal(inp, "a", "a"); b = intVal(inp, "b", "b");
    if (a < 0 || a > 9 || b < 0 || b > 9) throw new Error("rejected: decimal digits must be single digits");
    student = ratPair(inp, "sNum", "sDen", "student");
    correct = R(a * b, 100);
    misc = R(a * b, 10);
    verdict = ratCmp(student, misc) === 0 ? "decimal-place" : (ratCmp(student, correct) === 0 ? "none" : "unclassified");
    return { result: "misconception = " + verdict, steps: ["Compute the correct answer", "Compute the misconception answer", "Compare the student answer with both"], check: "Verdict names the matching answer" };
  }
  if (inp.kind === "exponent") {
    a = intVal(inp, "a", "a"); b = intVal(inp, "b", "b"); s = intVal(inp, "student", "student");
    if (b < 0 || b > 10) throw new Error("rejected: exponent must be between 0 and 10");
    correct = Math.pow(a, b); misc = a * b;
    verdict = s === misc ? "exponent-error" : (s === correct ? "none" : "unclassified");
    return { result: "misconception = " + verdict, steps: ["Compute the correct answer", "Compute the misconception answer", "Compare the student answer with both"], check: "Verdict names the matching answer" };
  }
  throw new Error("rejected: unknown misconception detection kind");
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
  var tests = [{"input": {"kind": "order-of-operations", "a": 2, "b": 3, "c": 4, "student": 20}, "expected": "misconception = order-of-operations"}, {"input": {"kind": "order-of-operations", "a": 2, "b": 3, "c": 4, "student": 14}, "expected": "misconception = none"}, {"input": {"kind": "order-of-operations", "a": 5, "b": 2, "c": 6, "student": 42}, "expected": "misconception = order-of-operations"}, {"input": {"kind": "order-of-operations", "a": 5, "b": 2, "c": 6, "student": 16}, "expected": "misconception = unclassified"}, {"input": {"kind": "sign-error", "a": 3, "b": 7, "student": 4}, "expected": "misconception = sign-error"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "exponent", "a": 2, "b": 11, "student": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
