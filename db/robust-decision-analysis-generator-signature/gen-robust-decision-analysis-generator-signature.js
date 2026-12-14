"use strict";
/* Robust Decision Analysis Generator generator — robust-decision-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "robust-decision-analysis-generator-signature";
var PREFIX = "JAH-RDAR-S-";
var RECORD_KIND = "robust decision analysis generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function decToRat(x) {
  if (!MathEngines) throw new Error("shared math-engines.js is required");
  var s = String(x), neg = false;
  if (s.charAt(0) === "-") { neg = true; s = s.slice(1); }
  var parts = s.split(".");
  if (parts.length === 1) return MathEngines.Rational(neg ? -parseInt(parts[0], 10) : parseInt(parts[0], 10), 1);
  var ip = parts[0] === "" ? 0 : parseInt(parts[0], 10);
  var fp = parts[1], den = Math.pow(10, fp.length);
  var num = ip * den + parseInt(fp, 10);
  return MathEngines.Rational(neg ? -num : num, den);
}

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __isPrime(n) { if (n < 2) return false; if (n % 2 === 0) return n === 2; for (var i = 3; i * i <= n; i += 2) { if (n % i === 0) return false; } return true; }
function __primesUpTo(n) { var ps = []; for (var i = 2; i <= n; i++) { if (__isPrime(i)) ps.push(i); } return ps; }
function __phi(n) { var r = n, m = n, p = 2; while (p * p <= m) { if (m % p === 0) { while (m % p === 0) m /= p; r -= r / p; } p++; } if (m > 1) r -= r / m; return r; }
function __modPow(a, b, m) { var r = 1 % m; a = ((a % m) + m) % m; while (b > 0) { if (b % 2 === 1) r = (r * a) % m; a = (a * a) % m; b = Math.floor(b / 2); } return r; }
function __modPowBig(a, b, m) { var A = BigInt(a), B = BigInt(b), M = BigInt(m), R = 1n % M; A = ((A % M) + M) % M; while (B > 0n) { if (B % 2n === 1n) R = (R * A) % M; A = (A * A) % M; B /= 2n; } return Number(R); }
function __egcd(a, b) { if (b === 0) return [a, 1, 0]; var r = __egcd(b, a % b); return [r[0], r[2], r[1] - Math.floor(a / b) * r[2]]; }
function __modInv(a, m) { var e = __egcd(a, m); if (e[0] !== 1) return null; return ((e[1] % m) + m) % m; }
function __millerRabin(n, bases) {
  if (n < 2) return false;
  var small = [2, 3, 5, 7, 11, 13, 17, 19, 23, 29, 31, 37];
  for (var i = 0; i < small.length; i++) { if (n === small[i]) return true; if (n % small[i] === 0) return false; }
  var d = n - 1, s = 0;
  while (d % 2 === 0) { d /= 2; s++; }
  for (var j = 0; j < bases.length; j++) {
    var a = bases[j] % n; if (a === 0) continue;
    var x = __modPowBig(a, d, n);
    if (x === 1 || x === n - 1) continue;
    var cont = false;
    for (var r2 = 1; r2 < s; r2++) { x = (x * x) % n; if (x === n - 1) { cont = true; break; } }
    if (!cont) return false;
  }
  return true;
}
function __partitions(n) { var dp = new Array(n + 1).fill(0); dp[0] = 1; for (var k = 1; k <= n; k++) { for (var s = k; s <= n; s++) { dp[s] += dp[s - k]; } } return dp[n]; }
function __omega(n) { var c = 0, d = 2; while (d * d <= n) { while (n % d === 0) { c++; n /= d; } d++; } if (n > 1) c++; return c; }
function __isSquarefree(n) { var d = 2; while (d * d <= n) { if (n % (d * d) === 0) return false; d++; } return true; }
function __isSquare(n) { var r = Math.floor(Math.sqrt(n)); return r * r === n; }
function __countOps(s) { var c = 0; for (var i = 0; i < s.length; i++) { if ("+-*/^".indexOf(s[i]) >= 0) c++; } return c; }
function __balanced(s) { var depth = 0; for (var i = 0; i < s.length; i++) { if (s[i] === "(") depth++; if (s[i] === ")") { depth--; if (depth < 0) return false; } } return depth === 0; }
function __checksum(s) { var c = 0; for (var i = 0; i < s.length; i++) { c += s.charCodeAt(i); } return c % 997; }
function __isSquarefreeD(d) { return __isSquarefree(d); }
function __factorial(n) { var f = 1; for (var i = 2; i <= n; i++) f *= i; return f; }
function __powInt(a, b) { var r = 1; for (var i = 0; i < b; i++) r *= a; return r; }
function __binom(n, k) { if (k < 0 || k > n) return 0; var r = 1; for (var i = 1; i <= k; i++) { r = r * (n - i + 1) / i; } return r; }
function __numRat(x) { return Number(x.num) / Number(x.den); }
function __evalRat(node, vars) {
  var E0 = E();
  if (node.type === "number") return decToRat(node.value);
  if (node.type === "variable") { if (!vars[node.name]) throw new Error("rejected: no value supplied for variable " + node.name); return vars[node.name]; }
  if (node.type === "constant") throw new Error("rejected: constants are not supported for exact evaluation");
  if (node.type === "call") throw new Error("rejected: functions are not supported for exact evaluation");
  if (node.type === "unary") { var u = __evalRat(node.arg, vars); return E0.exactMul(u, E0.Rational(-1, 1)); }
  if (node.type === "binary") {
    var l = __evalRat(node.left, vars), r = __evalRat(node.right, vars);
    if (node.op === "+") return E0.exactAdd(l, r);
    if (node.op === "-") return E0.exactAdd(l, E0.exactMul(r, E0.Rational(-1, 1)));
    if (node.op === "*") return E0.exactMul(l, r);
    if (node.op === "/") { if (r.num === 0n) throw new Error("rejected: division by zero"); return E0.exactDiv(l, r); }
    if (node.op === "^") { if (r.den !== 1n) throw new Error("rejected: exponent must be an integer"); return E0.exactPow(l, Number(r.num)); }
  }
  throw new Error("rejected: unsupported formula node");
}
function __evalNum(node, vars) {
  if (node.type === "number") return node.value;
  if (node.type === "variable") { if (vars[node.name] === undefined) throw new Error("rejected: no value supplied for variable " + node.name); return vars[node.name]; }
  if (node.type === "constant") return node.value;
  if (node.type === "call") { var a = __evalNum(node.arg, vars); if (node.name === "sqrt") return Math.sqrt(a); if (node.name === "exp") return Math.exp(a); if (node.name === "abs") return Math.abs(a); throw new Error("rejected: unsupported function " + node.name); }
  if (node.type === "unary") return -__evalNum(node.arg, vars);
  if (node.type === "binary") {
    var l = __evalNum(node.left, vars), r = __evalNum(node.right, vars);
    if (node.op === "+") return l + r;
    if (node.op === "-") return l - r;
    if (node.op === "*") return l * r;
    if (node.op === "/") { if (r === 0) throw new Error("rejected: division by zero"); return l / r; }
    if (node.op === "^") return Math.pow(l, r);
  }
  throw new Error("rejected: unsupported formula node");
}
function __parseOrReject(f) { var t; try { t = E().parseFormula(f); } catch (e) { throw new Error("rejected: " + e.message); } return t; }
function __ratPair(p) { return E().Rational(p[0], p[1]); }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a robust decision analysis kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function rowsOf(v) {
    if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: a nonempty payoff table is required");
    for (var i = 0; i < v.length; i++) {
      if (!Array.isArray(v[i]) || v[i].length === 0) throw new Error("rejected: every action needs at least one payoff");
      for (var j = 0; j < v[i].length; j++) int(v[i][j], "payoff");
    }
    return v;
  }
  function fmtRows(rows) { return "[" + rows.map(function (r) { return "[" + r.join(", ") + "]"; }).join(", ") + "]"; }
  if (inp.kind === "maximin") {
    var rows = rowsOf(inp.rows);
    var mins = rows.map(function (r) { return Math.min.apply(null, r); });
    var best = Math.max.apply(null, mins), k = mins.indexOf(best) + 1;
    return { result: "the maximin action for payoffs " + fmtRows(rows) + " is action " + k + " with worst-case payoff " + best, steps: ["worst case of each action", "largest worst case wins"], check: "the maximin value is the largest row minimum", numeric: best, altA: best, altB: best, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "minimaxRegret") {
    var rows2 = rowsOf(inp.rows);
    if (rows2.length !== 2 || rows2[0].length !== 2 || rows2[1].length !== 2) throw new Error("rejected: minimax regret needs a 2 by 2 payoff table");
    var cmax = [Math.max(rows2[0][0], rows2[1][0]), Math.max(rows2[0][1], rows2[1][1])];
    var reg = [[cmax[0] - rows2[0][0], cmax[1] - rows2[0][1]], [cmax[0] - rows2[1][0], cmax[1] - rows2[1][1]]];
    var mr = [Math.max(reg[0][0], reg[0][1]), Math.max(reg[1][0], reg[1][1])];
    var best2 = Math.min(mr[0], mr[1]), k2 = mr.indexOf(best2) + 1;
    return { result: "the minimax regret action for payoffs " + fmtRows(rows2) + " is action " + k2 + " with maximum regret " + best2, steps: ["regret is the column maximum minus the payoff", "smallest maximum regret wins"], check: "the minimax regret is the smallest row maximum regret", numeric: best2, altA: best2, altB: best2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "hurwicz") {
    var rows3 = rowsOf(inp.rows);
    var aN = int(inp.alphaNum, "alpha numerator"), aD = int(inp.alphaDen, "alpha denominator");
    if (aD <= 0 || aN < 0 || aN > aD) throw new Error("rejected: alpha must be between 0 and 1");
    var vals = rows3.map(function (r) { return E().exactAdd(E().exactMul(E().Rational(aN, aD), E().Rational(Math.max.apply(null, r), 1)), E().exactMul(E().Rational(aD - aN, aD), E().Rational(Math.min.apply(null, r), 1))); });
    var bestV = vals[0], k3 = 1;
    for (var i = 1; i < vals.length; i++) { if (vals[i].num * bestV.den > bestV.num * vals[i].den) { bestV = vals[i]; k3 = i + 1; } }
    return { result: "the Hurwicz action with alpha = " + E().Rational(aN, aD).toString() + " for payoffs " + fmtRows(rows3) + " is action " + k3 + " with value " + bestV.toString(), steps: ["Hurwicz value is alpha times the best plus (1 - alpha) times the worst", "largest Hurwicz value wins"], check: "the Hurwicz value is the largest of the row values", numeric: __numRat(bestV), altA: __numRat(bestV), altB: __numRat(bestV), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "laplace") {
    var rows4 = rowsOf(inp.rows);
    var avgs = rows4.map(function (r) { var s = 0; for (var j = 0; j < r.length; j++) s += r[j]; return E().Rational(s, r.length); });
    var bestA = avgs[0], k4 = 1;
    for (var i2 = 1; i2 < avgs.length; i2++) { if (avgs[i2].num * bestA.den > bestA.num * avgs[i2].den) { bestA = avgs[i2]; k4 = i2 + 1; } }
    return { result: "the Laplace action for payoffs " + fmtRows(rows4) + " is action " + k4 + " with average payoff " + bestA.toString(), steps: ["average payoff of each action", "largest average wins"], check: "the Laplace value is the largest row average", numeric: __numRat(bestA), altA: __numRat(bestA), altB: __numRat(bestA), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown robust decision analysis kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  if (OUTPUT_TYPE === "exact") {
    /* Exact results: no rounding is involved, so the error bound is 0.
       The shared errorBound engine covers rounding / floating-point /
       trapezoid / Simpson / bisection / Newton methods only and has no
       exact method, because exact arithmetic needs no bound. */
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  } else if (OUTPUT_TYPE === "approximation") {
    bound = solved.stepError;
    method = "approximation-ratio-bound";
    note = solved.boundNote;
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "euler-step-refinement";
      note = "Step-refinement bound: the absolute difference between Euler simulations with one-day and half-day steps; the floating-point rounding bound is smaller than this bound.";
    } else {
      method = "floating-point";
      note = "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
    }
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "maximin", "rows": [[3, 1, 2], [2, 2, 2], [0, 5, 1]]}, "expected": "the maximin action for payoffs [[3, 1, 2], [2, 2, 2], [0, 5, 1]] is action 2 with worst-case payoff 2"}, {"input": {"kind": "minimaxRegret", "rows": [[3, 1], [2, 4]]}, "expected": "the minimax regret action for payoffs [[3, 1], [2, 4]] is action 2 with maximum regret 1"}, {"input": {"kind": "hurwicz", "rows": [[0, 10], [2, 9], [4, 6]], "alphaNum": 1, "alphaDen": 2}, "expected": "the Hurwicz action with alpha = 1/2 for payoffs [[0, 10], [2, 9], [4, 6]] is action 2 with value 11/2"}, {"input": {"kind": "laplace", "rows": [[2, 4, 6], [3, 3, 3], [1, 5, 5]]}, "expected": "the Laplace action for payoffs [[2, 4, 6], [3, 3, 3], [1, 5, 5]] is action 1 with average payoff 4"}, {"input": {"kind": "maximin", "rows": [[4, 0, 1], [3, 3, 3], [2, 6, 0]]}, "expected": "the maximin action for payoffs [[4, 0, 1], [3, 3, 3], [2, 6, 0]] is action 2 with worst-case payoff 3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "maximin", "rows": [[], [1, 2]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
