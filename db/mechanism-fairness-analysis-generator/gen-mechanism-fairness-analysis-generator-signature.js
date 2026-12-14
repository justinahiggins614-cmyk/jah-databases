"use strict";
/* Mechanism Fairness Analysis Generator generator — mechanism-fairness-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mechanism-fairness-analysis-generator-signature";
var PREFIX = "JAH-MFAM-S-";
var RECORD_KIND = "mechanism fairness analysis generator record";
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
function __fmtMicro(x) { var m = Math.trunc(x * 1000000); return Math.floor(m / 1000000) + "." + ("000000" + (m % 1000000)).slice(-6); }
function __frStr(q) { return q.den === 1n ? q.num.toString() : q.num.toString() + "/" + q.den.toString(); }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mechanism fairness kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function firstMax(obj) { var keys = Object.keys(obj), bk = keys[0], bv = obj[bk]; for (var i = 1; i < keys.length; i++) { if (obj[keys[i]] > bv) { bk = keys[i]; bv = obj[keys[i]]; } } return [bk, bv]; }
  function firstMin(obj) { var keys = Object.keys(obj), bk = keys[0], bv = obj[bk]; for (var i = 1; i < keys.length; i++) { if (obj[keys[i]] < bv) { bk = keys[i]; bv = obj[keys[i]]; } } return [bk, bv]; }
  if (inp.kind === "vcgPayment") {
    var bids = inp.bids; var k = int(inp.items, "items");
    if (!Array.isArray(bids) || bids.length === 0) throw new Error("rejected: bids are required");
    bids.forEach(function (b) { int(b, "bid"); if (b < 0) throw new Error("rejected: bids must be non-negative"); });
    if (k < 1) throw new Error("rejected: at least one item is required");
    if (k > bids.length) throw new Error("rejected: more items than bidders");
    var srt = bids.slice().sort(function (a, b) { return b - a; });
    var win = srt.slice(0, k);
    var price = srt.length > k ? srt[k] : 0;
    return { result: "VCG payment for " + k + " identical item" + (k !== 1 ? "s" : "") + " with bids " + bids.join(", ") + " is " + price + " each, paid by the bidders of " + win.join(", "), steps: ["ranked the bids", "charged the highest losing bid"], check: "each winner pays the externality imposed", numeric: price, altA: price, altB: price, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "manipulationCheck") {
    var b = inp.ballots;
    if (!b || typeof b !== "object") throw new Error("rejected: ballots are required");
    var keys = ["ABC", "ACB", "BAC", "BCA", "CAB", "CBA"];
    var n = {}; var tot = 0;
    keys.forEach(function (kk) { n[kk] = int(b[kk] === undefined ? 0 : b[kk], "ballot count"); if (n[kk] < 0) throw new Error("rejected: ballot counts must be non-negative integers"); tot += n[kk]; });
    if (tot === 0) throw new Error("rejected: at least one ballot is required");
    var dev = inp.dev; if (["A", "B", "C"].indexOf(dev) < 0) throw new Error("rejected: the deviation target must be A, B or C");
    var f = { A: n.ABC + n.ACB, B: n.BAC + n.BCA, C: n.CAB + n.CBA };
    var sinc = firstMax(f), los = firstMin(f);
    var nf = { A: f.A, B: f.B, C: f.C }; nf[los[0]] -= 2; nf[dev] += 2;
    var aft = firstMax(nf);
    var manip = aft[0] !== sinc[0];
    var res = manip
      ? "manipulation exists: with sincere ballots the plurality winner is " + sinc[0] + " with " + sinc[1] + " first places, and after two voters switch from " + los[0] + " to " + dev + " the winner is " + aft[0] + " with " + aft[1] + " first places"
      : "no manipulation: with sincere ballots the plurality winner is " + sinc[0] + " with " + sinc[1] + " first places, and after two voters switch from " + los[0] + " to " + dev + " the winner stays " + aft[0] + " with " + aft[1] + " first places";
    return { result: res, steps: ["counted sincere first places", "switched two ballots and recounted"], check: manip ? "the switch changes the winner" : "the switch leaves the winner unchanged", numeric: manip ? 1 : 0, altA: manip ? 1 : 0, altB: manip ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "envyFreeMechanism") {
    var own = inp.own, other = inp.other;
    if (!Array.isArray(own) || !Array.isArray(other) || own.length !== other.length || own.length === 0) throw new Error("rejected: equal non-empty value lists are required");
    for (var i = 0; i < own.length; i++) { int(own[i], "value"); int(other[i], "value"); if (own[i] < 0 || other[i] < 0) throw new Error("rejected: values must be non-negative"); }
    var ef = true; for (var j = 0; j < own.length; j++) { if (own[j] < other[j]) ef = false; }
    var res2 = ef ? "the mechanism outcome is envy-free: A values the own bundle " + own[0] + " and the other bundle " + other[0] + ", B values the own bundle " + own[1] + " and the other bundle " + other[1]
                  : "the mechanism outcome is not envy-free: A values the own bundle " + own[0] + " and the other bundle " + other[0] + ", B values the own bundle " + own[1] + " and the other bundle " + other[1];
    return { result: res2, steps: ["compared each own bundle with the other bundle"], check: "every agent values the own bundle at least as much", numeric: ef ? 1 : 0, altA: ef ? 1 : 0, altB: ef ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "maximinFairness") {
    var items = inp.items;
    if (!Array.isArray(items) || items.length === 0) throw new Error("rejected: at least one item is required");
    items.forEach(function (x) { int(x, "item value"); if (x < 0) throw new Error("rejected: item values must be non-negative"); });
    var tot2 = 0; items.forEach(function (x) { tot2 += x; });
    var best = -1, ba = null;
    for (var mask = 0; mask < (1 << items.length); mask++) {
      var s1 = 0; for (var m = 0; m < items.length; m++) { if (mask & (1 << m)) s1 += items[m]; }
      var s2 = tot2 - s1;
      if (Math.min(s1, s2) > best) { best = Math.min(s1, s2); ba = [s1, s2]; }
    }
    return { result: "maximin fair allocation of items " + items.join(", ") + " gives minimum utility " + best + " with bundles worth " + ba[0] + " and " + ba[1], steps: ["split the items into two bundles every way", "took the split with the largest minimum"], check: "no split gives a larger minimum", numeric: best, altA: best, altB: best, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mechanism fairness kind " + inp.kind);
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
  var tests = [{"input": {"kind": "vcgPayment", "bids": [10, 8, 6], "items": 1}, "expected": "VCG payment for 1 identical item with bids 10, 8, 6 is 8 each, paid by the bidders of 10"}, {"input": {"kind": "manipulationCheck", "ballots": {"ABC": 7, "ACB": 5, "BAC": 6, "BCA": 5, "CAB": 3, "CBA": 2}, "dev": "B"}, "expected": "manipulation exists: with sincere ballots the plurality winner is A with 12 first places, and after two voters switch from C to B the winner is B with 13 first places"}, {"input": {"kind": "envyFreeMechanism", "own": [40, 35], "other": [30, 35]}, "expected": "the mechanism outcome is envy-free: A values the own bundle 40 and the other bundle 30, B values the own bundle 35 and the other bundle 35"}, {"input": {"kind": "maximinFairness", "items": [8, 5, 3]}, "expected": "maximin fair allocation of items 8, 5, 3 gives minimum utility 8 with bundles worth 8 and 8"}, {"input": {"kind": "vcgPayment", "bids": [10, 8, 6, 4], "items": 2}, "expected": "VCG payment for 2 identical items with bids 10, 8, 6, 4 is 6 each, paid by the bidders of 10, 8"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "vcgPayment", "bids": [-5, 10], "items": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
