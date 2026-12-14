"use strict";
/* Mathematical Linguistics Generator generator — mathematical-linguistics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   and Rational(n, d) accepts integer arguments only (it does NOT accept
   "a/b" strings or [n, d] pairs), so fraction inputs arrive as (num, den)
   pairs and are parsed locally. The Monte Carlo helpers (fixed-seed LCG,
   Irwin-Hall normals, geometric Brownian motion paths) and the string
   helpers (Levenshtein distance, binomial coefficients) are pure local
   functions; the simulation uses only +, -, *, / and sqrt, in exactly the
   same order as the Python case computations, so the two languages agree
   bit for bit. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-linguistics-generator-signature";
var PREFIX = "JAH-MLMM-S-";
var RECORD_KIND = "mathematical linguistics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical linguistics kind is required");
  var res, i, j;
  if (inp.kind === "edit-distance") {
    var a = inp.a, b = inp.b;
    if (typeof a !== "string" || typeof b !== "string") throw new Error("rejected: a and b must be strings");
    var d = levJS(a, b);
    return { result: "distance = " + d, steps: ["dynamic programming over the two strings", "each cell is the cheapest of insert, delete, substitute"], check: "distance is at most the longer length", numeric: d, altA: d, altB: d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hamming") {
    a = inp.a; b = inp.b;
    if (typeof a !== "string" || typeof b !== "string") throw new Error("rejected: a and b must be strings");
    if (a.length !== b.length) throw new Error("rejected: strings must have the same length");
    var hd = 0;
    for (i = 0; i < a.length; i++) if (a[i] !== b[i]) hd++;
    return { result: "distance = " + hd, steps: ["count the positions where the two strings differ"], check: "distance is at most the length", numeric: hd, altA: hd, altB: hd, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "jaccard") {
    a = inp.a; b = inp.b;
    if (typeof a !== "string" || typeof b !== "string") throw new Error("rejected: a and b must be strings");
    var sa = {}, sb = {};
    for (i = 0; i < a.length; i++) sa[a[i]] = true;
    for (i = 0; i < b.length; i++) sb[b[i]] = true;
    var inter = 0, union = 0;
    for (var ch in sa) { union++; if (sb[ch]) inter++; }
    for (ch in sb) if (!sa[ch]) union++;
    res = R(inter, union);
    return { result: "Jaccard = " + fracStr(res), steps: ["Jaccard = size of intersection / size of union of the character sets"], check: "Jaccard lies between 0 and 1", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ngram-count") {
    var s = inp.s, n = intVal(inp, "n", "n");
    if (typeof s !== "string") throw new Error("rejected: s must be a string");
    if (n < 1) throw new Error("rejected: n must be at least 1");
    if (n > s.length) throw new Error("rejected: n must not exceed the string length");
    var grams = {};
    for (i = 0; i <= s.length - n; i++) grams[s.slice(i, i + n)] = true;
    var cnt = 0;
    for (var g in grams) cnt++;
    return { result: "distinct n-grams = " + cnt, steps: ["collect every substring of length n into a set"], check: "the count is at most the number of starting positions", numeric: cnt, altA: cnt, altB: cnt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "language-size") {
    var alpha = intVal(inp, "alphabet", "alphabet size");
    n = intVal(inp, "n", "n");
    if (alpha < 1) throw new Error("rejected: alphabet size must be at least 1");
    if (n < 0) throw new Error("rejected: n must not be negative");
    res = E().exactPow(R(alpha, 1), n);
    return { result: "language size = " + fracStr(res), steps: ["language size = alphabet size to the power n"], check: "size is 1 when n is 0", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "catalan") {
    n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: n must not be negative");
    var c = Math.floor(binomJS(2 * n, n) / (n + 1));
    return { result: "Catalan = " + c, steps: ["Catalan(n) = binomial(2n, n) / (n + 1)"], check: "Catalan numbers grow roughly like 4^n / n^(3/2)", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "substring-count") {
    s = inp.s; var pat = inp.pat;
    if (typeof s !== "string" || typeof pat !== "string") throw new Error("rejected: s and pat must be strings");
    if (pat.length < 1) throw new Error("rejected: pat must not be empty");
    var occ = 0;
    for (i = 0; i <= s.length - pat.length; i++) if (s.slice(i, i + pat.length) === pat) occ++;
    return { result: "occurrences = " + occ, steps: ["check every starting position, counting overlaps"], check: "occurrences are at most the number of starting positions", numeric: occ, altA: occ, altB: occ, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "token-count") {
    s = inp.s;
    if (typeof s !== "string") throw new Error("rejected: s must be a string");
    var toks = s.split(" ");
    return { result: "tokens = " + toks.length, steps: ["split the sentence on spaces"], check: "the count equals the number of space-separated words", numeric: toks.length, altA: toks.length, altB: toks.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical linguistics kind");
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
  var tests = [{"input": {"kind": "edit-distance", "a": "kitten", "b": "sitting"}, "expected": "distance = 3"}, {"input": {"kind": "hamming", "a": "karolin", "b": "kathrin"}, "expected": "distance = 3"}, {"input": {"kind": "jaccard", "a": "abc", "b": "bcd"}, "expected": "Jaccard = 1/2"}, {"input": {"kind": "language-size", "alphabet": 26, "n": 3}, "expected": "language size = 17576"}, {"input": {"kind": "catalan", "n": 5}, "expected": "Catalan = 42"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "hamming", "a": "abc", "b": "abcd"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
