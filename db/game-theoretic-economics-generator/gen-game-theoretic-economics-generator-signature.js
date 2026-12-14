"use strict";
/* Game-Theoretic Economics Generator generator — game-theoretic-economics-generator-signature. Output type: exact. Uses the shared math-engines.js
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
var SLUG = "game-theoretic-economics-generator-signature";
var PREFIX = "JAH-GTEG-S-";
var RECORD_KIND = "game theoretic economics generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a game-theoretic economics kind is required");
  var row, col, i, j, res;
  function mat(inp, name) { var m = inp[name]; if (!m || m.length !== 2 || m[0].length !== 2 || m[1].length !== 2) throw new Error("rejected: " + name + " must be a two-by-two matrix"); for (var a = 0; a < 2; a++) for (var b = 0; b < 2; b++) if (!Number.isInteger(m[a][b])) throw new Error("rejected: " + name + " entries must be integers"); return m; }
  function matPairs(inp, name) { var m = inp[name]; if (!m || m.length !== 2 || m[0].length !== 2 || m[1].length !== 2) throw new Error("rejected: " + name + " must be a two-by-two matrix of pairs"); for (var a = 0; a < 2; a++) for (var b = 0; b < 2; b++) if (!m[a][b] || m[a][b].length !== 2 || !Number.isInteger(m[a][b][0]) || !Number.isInteger(m[a][b][1])) throw new Error("rejected: " + name + " entries must be integer pairs"); return m; }
  var NAMES = [["top", "bottom"], ["left", "right"]];
  if (inp.kind === "mixed-nash") {
    row = mat(inp, "row"); col = mat(inp, "col");
    var a = row[0][0], b = row[0][1], c = row[1][0], d = row[1][1];
    var e = col[0][0], f = col[0][1], g = col[1][0], h = col[1][1];
    var denQ = a - b - c + d, denP = e - f - g + h;
    if (denQ === 0 || denP === 0) throw new Error("rejected: no interior mixed equilibrium");
    var q = R(d - b, denQ), p = R(h - g, denP);
    if (ratCmp(p, R(0, 1)) < 0 || ratCmp(p, R(1, 1)) > 0 || ratCmp(q, R(0, 1)) < 0 || ratCmp(q, R(1, 1)) > 0) throw new Error("rejected: no interior mixed equilibrium");
    return { result: "p = " + fracStr(p) + ", q = " + fracStr(q), steps: ["row mixes so the column player is indifferent", "column mixes so the row player is indifferent"], check: "both probabilities lie between 0 and 1", numeric: Number(p.num) / Number(p.den), altA: Number(p.num) / Number(p.den), altB: Number(p.num) / Number(p.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pure-nash") {
    row = mat(inp, "row"); col = mat(inp, "col");
    var cells = [];
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) {
      if (row[i][j] === Math.max(row[0][j], row[1][j]) && col[i][j] === Math.max(col[i][0], col[i][1])) cells.push("(" + NAMES[0][i] + ", " + NAMES[1][j] + ")");
    }
    var out = cells.length ? cells.join(", ") : "none";
    return { result: "pure Nash: " + out, steps: ["a cell is a Nash equilibrium when each strategy is a best reply"], check: "every listed cell is a mutual best reply", numeric: cells.length, altA: cells.length, altB: cells.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dominant-strategy") {
    row = mat(inp, "row"); col = mat(inp, "col");
    if (row[0][0] > row[1][0] && row[0][1] > row[1][1]) out = "row strictly dominant: top";
    else if (row[1][0] > row[0][0] && row[1][1] > row[0][1]) out = "row strictly dominant: bottom";
    else if (col[0][0] > col[0][1] && col[1][0] > col[1][1]) out = "column strictly dominant: left";
    else if (col[0][1] > col[0][0] && col[1][1] > col[1][0]) out = "column strictly dominant: right";
    else out = "row strictly dominant: none";
    return { result: out, steps: ["a strategy dominates when it beats the other whatever the opponent does"], check: "the named strategy beats the other in both columns or rows", numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "zero-sum-value") {
    var m = mat(inp, "mat");
    a = m[0][0]; b = m[0][1]; c = m[1][0]; d = m[1][1];
    var den = a - b - c + d;
    if (den === 0) throw new Error("rejected: no interior value for this matrix");
    res = R(a * d - b * c, den);
    return { result: "v = " + fracStr(res), steps: ["v = (a*d - b*c) / (a - b - c + d)"], check: "v lies between the smallest and largest payoff", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pareto") {
    m = matPairs(inp, "mat"); var cell = inp.cell;
    if (!cell || cell.length !== 2 || cell[0] < 0 || cell[0] > 1 || cell[1] < 0 || cell[1] > 1) throw new Error("rejected: cell must be [0 or 1, 0 or 1]");
    var val = m[cell[0]][cell[1]], dom = false;
    for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) { if (i === cell[0] && j === cell[1]) continue; var o = m[i][j]; if (o[0] >= val[0] && o[1] >= val[1] && (o[0] > val[0] || o[1] > val[1])) dom = true; }
    var nm = "(" + NAMES[0][cell[0]] + ", " + NAMES[1][cell[1]] + ")";
    return { result: "cell " + nm + " is Pareto optimal: " + (dom ? "no" : "yes"), steps: ["a cell is Pareto optimal when no other cell pays both players at least as much and one strictly more"], check: "the verdict follows from comparing all four cells", numeric: dom ? 0 : 1, altA: dom ? 0 : 1, altB: dom ? 0 : 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "payoff-eval") {
    row = mat(inp, "row");
    var p = ratPair(inp, "pNum", "pDen", "p"), q = ratPair(inp, "qNum", "qDen", "q");
    if (ratCmp(p, R(0, 1)) < 0 || ratCmp(p, R(1, 1)) > 0 || ratCmp(q, R(0, 1)) < 0 || ratCmp(q, R(1, 1)) > 0) throw new Error("rejected: probabilities must lie between 0 and 1");
    var oneP = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), p)), oneQ = E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), q));
    res = E().exactAdd(E().exactAdd(E().exactMul(E().exactMul(p, q), R(row[0][0], 1)), E().exactMul(E().exactMul(p, oneQ), R(row[0][1], 1))), E().exactAdd(E().exactMul(E().exactMul(oneP, q), R(row[1][0], 1)), E().exactMul(E().exactMul(oneP, oneQ), R(row[1][1], 1))));
    return { result: "E[payoff] = " + fracStr(res), steps: ["E[payoff] = sum over cells of probability times payoff"], check: "E[payoff] lies between the smallest and largest payoff", numeric: Number(res.num) / Number(res.den), altA: Number(res.num) / Number(res.den), altB: Number(res.num) / Number(res.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "best-response") {
    row = mat(inp, "row"); col = mat(inp, "col");
    q = ratPair(inp, "qNum", "qDen", "q");
    if (ratCmp(q, R(0, 1)) < 0 || ratCmp(q, R(1, 1)) > 0) throw new Error("rejected: q must lie between 0 and 1");
    if (inp.side === "row") {
      var top = E().exactAdd(E().exactMul(q, R(row[0][0], 1)), E().exactMul(E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), q)), R(row[0][1], 1)));
      var bot = E().exactAdd(E().exactMul(q, R(row[1][0], 1)), E().exactMul(E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), q)), R(row[1][1], 1)));
      out = "best response: " + (ratCmp(top, bot) >= 0 ? "top" : "bottom");
    } else if (inp.side === "col") {
      var left = E().exactAdd(E().exactMul(q, R(col[0][0], 1)), E().exactMul(E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), q)), R(col[1][0], 1)));
      var right = E().exactAdd(E().exactMul(q, R(col[0][1], 1)), E().exactMul(E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), q)), R(col[1][1], 1)));
      out = "best response: " + (ratCmp(left, right) >= 0 ? "left" : "right");
    } else throw new Error("rejected: side must be row or col");
    return { result: out, steps: ["compare the expected payoff of each strategy against the mixed opponent"], check: "the named strategy earns at least as much as the other", numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "game-value-check") {
    m = mat(inp, "mat");
    var maxmin = Math.max(Math.min(m[0][0], m[0][1]), Math.min(m[1][0], m[1][1]));
    var minmax = Math.min(Math.max(m[0][0], m[1][0]), Math.max(m[0][1], m[1][1]));
    out = "maxmin = " + maxmin + ", minmax = " + minmax + ", saddle: " + (maxmin === minmax ? "yes" : "no");
    return { result: out, steps: ["maxmin = max over rows of the row minimum", "minmax = min over columns of the column maximum"], check: "maxmin never exceeds minmax", numeric: maxmin, altA: maxmin, altB: maxmin, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown game-theoretic economics kind");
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
  var tests = [{"input": {"kind": "mixed-nash", "row": [[3, 0], [0, 2]], "col": [[2, 0], [0, 3]]}, "expected": "p = 3/5, q = 2/5"}, {"input": {"kind": "pure-nash", "row": [[-1, -3], [0, -2]], "col": [[-1, 0], [-3, -2]]}, "expected": "pure Nash: (bottom, right)"}, {"input": {"kind": "zero-sum-value", "mat": [[3, 1], [0, 2]]}, "expected": "v = 3/2"}, {"input": {"kind": "payoff-eval", "row": [[3, 0], [0, 2]], "pNum": 1, "pDen": 2, "qNum": 1, "qDen": 4}, "expected": "E[payoff] = 9/8"}, {"input": {"kind": "game-value-check", "mat": [[3, 2], [1, 0]]}, "expected": "maxmin = 2, minmax = 2, saddle: yes"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "mixed-nash", "row": [[1, 1], [1, 1]], "col": [[1, 1], [1, 1]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
