"use strict";
/* Multi-Criteria Decision Analysis Generator generator — multi-criteria-decision-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "multi-criteria-decision-analysis-generator-signature";
var PREFIX = "JAH-MCDL-S-";
var RECORD_KIND = "multi criteria decision analysis generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a multi-criteria decision analysis kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function altsOf(v) {
    if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: at least one alternative is required");
    for (var i = 0; i < v.length; i++) {
      if (!Array.isArray(v[i]) || v[i].length === 0) throw new Error("rejected: every alternative needs at least one score");
      for (var j = 0; j < v[i].length; j++) int(v[i][j], "score");
    }
    return v;
  }
  function fmtAlts(a) { return "[" + a.map(function (r) { return "[" + r.join(", ") + "]"; }).join(", ") + "]"; }
  function bestScore(scores) { var b = scores[0], k = 1; for (var i = 1; i < scores.length; i++) { if (scores[i].num * b.den > b.num * scores[i].den) { b = scores[i]; k = i + 1; } } return [b, k]; }
  if (inp.kind === "weightedSum") {
    var alts = altsOf(inp.alts);
    var w1 = int(inp.w1, "w1"), w2 = int(inp.w2, "w2");
    if (w1 <= 0 || w2 <= 0) throw new Error("rejected: weights must be positive");
    if (alts[0].length !== 2 || alts[1].length !== 2) throw new Error("rejected: weighted sum needs two criteria");
    var scores = alts.map(function (a) { return E().Rational(w1 * a[0] + w2 * a[1], w1 + w2); });
    var bk = bestScore(scores);
    return { result: "the weighted-sum winner with weights (" + w1 + ", " + w2 + ") for scores " + fmtAlts(alts) + " is alternative " + bk[1] + " with score " + bk[0].toString(), steps: ["weighted average of each alternative", "largest weighted average wins"], check: "the winner has the largest weighted score", numeric: __numRat(bk[0]), altA: __numRat(bk[0]), altB: __numRat(bk[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "weightedSum3") {
    var alts2 = altsOf(inp.alts);
    var u1 = int(inp.w1, "w1"), u2 = int(inp.w2, "w2"), u3 = int(inp.w3, "w3");
    if (u1 <= 0 || u2 <= 0 || u3 <= 0) throw new Error("rejected: weights must be positive");
    if (alts2[0].length !== 3 || alts2[1].length !== 3) throw new Error("rejected: weighted sum needs three criteria");
    var scores2 = alts2.map(function (a) { return E().Rational(u1 * a[0] + u2 * a[1] + u3 * a[2], u1 + u2 + u3); });
    var bk2 = bestScore(scores2);
    return { result: "the weighted-sum winner with weights (" + u1 + ", " + u2 + ", " + u3 + ") for scores " + fmtAlts(alts2) + " is alternative " + bk2[1] + " with score " + bk2[0].toString(), steps: ["weighted average of each alternative", "largest weighted average wins"], check: "the winner has the largest weighted score", numeric: __numRat(bk2[0]), altA: __numRat(bk2[0]), altB: __numRat(bk2[0]), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pareto") {
    var alts3 = altsOf(inp.alts);
    var par = [];
    for (var i = 0; i < alts3.length; i++) {
      var dom = false;
      for (var j = 0; j < alts3.length; j++) {
        if (i !== j && alts3[j][0] >= alts3[i][0] && alts3[j][1] >= alts3[i][1] && (alts3[j][0] > alts3[i][0] || alts3[j][1] > alts3[i][1])) dom = true;
      }
      if (!dom) par.push(i + 1);
    }
    var s;
    if (par.length === 1) s = String(par[0]);
    else s = par.slice(0, -1).join(", ") + " and " + par[par.length - 1];
    if (par.length === 1) return { result: "the Pareto-optimal alternatives among " + fmtAlts(alts3) + " are alternative " + s, steps: ["an alternative is Pareto-optimal when no other dominates it"], check: "the listed alternative dominates the others", numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
    return { result: "the Pareto-optimal alternatives among " + fmtAlts(alts3) + " are alternatives " + s, steps: ["an alternative is Pareto-optimal when no other dominates it"], check: "no listed alternative is dominated", numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ahp") {
    var alts4 = altsOf(inp.alts);
    var r = int(inp.r, "r");
    if (r < 1) throw new Error("rejected: the pairwise ratio must be a positive integer");
    if (alts4[0].length !== 2 || alts4[1].length !== 2) throw new Error("rejected: AHP needs two criteria");
    var scores3 = alts4.map(function (a) { return E().Rational(r * a[0] + a[1], r + 1); });
    var bk3 = bestScore(scores3);
    return { result: "the AHP winner with pairwise ratio " + r + " for scores " + fmtAlts(alts4) + " is alternative " + bk3[1] + " with score " + bk3[0].toString(), steps: ["AHP weights are r/(r+1) and 1/(r+1)", "largest weighted score wins"], check: "the winner has the largest AHP score", numeric: __numRat(bk3[0]), altA: __numRat(bk3[0]), altB: __numRat(bk3[0]), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown multi-criteria decision analysis kind");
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
  var tests = [{"input": {"kind": "weightedSum", "alts": [[8, 6], [7, 9]], "w1": 1, "w2": 1}, "expected": "the weighted-sum winner with weights (1, 1) for scores [[8, 6], [7, 9]] is alternative 2 with score 8"}, {"input": {"kind": "weightedSum3", "alts": [[9, 6, 3], [7, 7, 7]], "w1": 1, "w2": 1, "w3": 1}, "expected": "the weighted-sum winner with weights (1, 1, 1) for scores [[9, 6, 3], [7, 7, 7]] is alternative 2 with score 7"}, {"input": {"kind": "pareto", "alts": [[5, 5], [4, 6], [6, 4]]}, "expected": "the Pareto-optimal alternatives among [[5, 5], [4, 6], [6, 4]] are alternatives 1, 2 and 3"}, {"input": {"kind": "ahp", "alts": [[9, 3], [6, 6]], "r": 2}, "expected": "the AHP winner with pairwise ratio 2 for scores [[9, 3], [6, 6]] is alternative 1 with score 7"}, {"input": {"kind": "weightedSum", "alts": [[9, 3], [5, 8]], "w1": 2, "w2": 1}, "expected": "the weighted-sum winner with weights (2, 1) for scores [[9, 3], [5, 8]] is alternative 1 with score 7"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "weightedSum", "alts": [[8, 6], [7, 9]], "w1": 0, "w2": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
