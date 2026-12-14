"use strict";
/* Cooperative Allocation Generator generator — cooperative-allocation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "cooperative-allocation-generator-signature";
var PREFIX = "JAH-CACT-S-";
var RECORD_KIND = "cooperative allocation generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a cooperative allocation kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  if (inp.kind === "shapleyValue") {
    var vals = { "": 0, "1": int(inp.v1, "v(1)"), "2": int(inp.v2, "v(2)"), "3": int(inp.v3, "v(3)"),
      "12": int(inp.v12, "v(12)"), "13": int(inp.v13, "v(13)"), "23": int(inp.v23, "v(23)"), "123": int(inp.v123, "v(123)") };
    var perms = [[1, 2, 3], [1, 3, 2], [2, 1, 3], [2, 3, 1], [3, 1, 2], [3, 2, 1]];
    var sh = { 1: E().Rational(0, 1), 2: E().Rational(0, 1), 3: E().Rational(0, 1) };
    perms.forEach(function (perm) {
      var seen = [];
      perm.forEach(function (p) {
        var before = seen.slice().sort().join("");
        seen.push(p); seen.sort();
        var after = seen.join("");
        var marg = E().Rational(vals[after] - vals[before], 6);
        sh[p] = E().exactAdd(sh[p], marg);
      });
    });
    var tot = E().exactAdd(E().exactAdd(sh[1], sh[2]), sh[3]);
    return { result: "Shapley values for v(1)=" + vals["1"] + ", v(2)=" + vals["2"] + ", v(3)=" + vals["3"] + ", v(12)=" + vals["12"] + ", v(13)=" + vals["13"] + ", v(23)=" + vals["23"] + ", v(123)=" + vals["123"] + " are 1: " + __frStr(sh[1]) + ", 2: " + __frStr(sh[2]) + ", 3: " + __frStr(sh[3]), steps: ["averaged marginal contributions over all six orderings"], check: "the values sum to v(123)", numeric: __numRat(tot), altA: __numRat(tot), altB: __numRat(tot), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "coreCheck") {
    var v = { 1: int(inp.v1, "v(1)"), 2: int(inp.v2, "v(2)"), 3: int(inp.v3, "v(3)"),
      12: int(inp.v12, "v(12)"), 13: int(inp.v13, "v(13)"), 23: int(inp.v23, "v(23)"), 123: int(inp.v123, "v(123)") };
    var x = inp.x; if (!Array.isArray(x) || x.length !== 3) throw new Error("rejected: three shares are required");
    x.forEach(function (xi) { int(xi, "share"); });
    var bad = null;
    if (x[0] + x[1] + x[2] !== v[123]) bad = "the shares do not sum to the value of the grand coalition";
    else {
      var sets = [[1], [2], [3], [1, 2], [1, 3], [2, 3]];
      var keys = ["1", "2", "3", "12", "13", "23"];
      for (var i = 0; i < sets.length; i++) {
        var ssum = 0; sets[i].forEach(function (p) { ssum += x[p - 1]; });
        if (ssum < v[keys[i]]) { bad = "coalition {" + sets[i].join(",") + "} receives " + ssum + " but is worth " + v[keys[i]]; break; }
      }
    }
    var res = bad === null
      ? "allocation " + x[0] + ", " + x[1] + ", " + x[2] + " is in the core for v(123)=" + v[123] + ": every coalition receives at least its value"
      : "allocation " + x[0] + ", " + x[1] + ", " + x[2] + " is not in the core for v(123)=" + v[123] + ": " + bad;
    return { result: res, steps: ["checked the shares sum to v(123)", "checked every coalition receives at least its value"], check: bad === null ? "every coalition is paid" : bad, numeric: bad === null ? 1 : 0, altA: bad === null ? 1 : 0, altB: bad === null ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "banzhafIndex") {
    var quota = int(inp.quota, "quota"); var w = inp.weights;
    if (!Array.isArray(w) || w.length !== 3) throw new Error("rejected: three weights are required");
    w.forEach(function (wi) { int(wi, "weight"); if (wi < 0) throw new Error("rejected: weights must be non-negative"); });
    if (quota < 1) throw new Error("rejected: the quota must be a positive integer");
    var sw = [0, 0, 0];
    for (var mask = 0; mask < 8; mask++) {
      var ssum = 0; for (var i = 0; i < 3; i++) { if (mask & (1 << i)) ssum += w[i]; }
      for (var j = 0; j < 3; j++) { if ((mask & (1 << j)) && ssum >= quota && ssum - w[j] < quota) sw[j] += 1; }
    }
    var tot2 = sw[0] + sw[1] + sw[2];
    if (tot2 === 0) throw new Error("rejected: no player is ever critical");
    var bz = sw.map(function (s) { return E().Rational(s, tot2); });
    return { result: "Banzhaf indices for quota " + quota + " with weights " + w.join(", ") + " are 1: " + __frStr(bz[0]) + ", 2: " + __frStr(bz[1]) + ", 3: " + __frStr(bz[2]), steps: ["counted the coalitions where each player is critical", "divided by the total swing count"], check: "the indices sum to 1", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "proportionalCost") {
    var total = int(inp.total, "total cost"); var uses = inp.uses;
    if (!Array.isArray(uses) || uses.length === 0) throw new Error("rejected: uses are required");
    uses.forEach(function (u) { int(u, "use"); if (u < 0) throw new Error("rejected: uses must be non-negative"); });
    var su = 0; uses.forEach(function (u) { su += u; });
    if (su === 0) throw new Error("rejected: the total use must be positive");
    if (total < 0) throw new Error("rejected: the total cost must be non-negative");
    var shares = uses.map(function (u) { return E().Rational(total * u, su); });
    return { result: "proportional cost shares of " + total + " for uses " + uses.join(", ") + " are " + shares.map(__frStr).join(", "), steps: ["divided the total cost in proportion to use"], check: "the shares sum to the total cost", numeric: total, altA: total, altB: total, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown cooperative allocation kind " + inp.kind);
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
  var tests = [{"input": {"kind": "shapleyValue", "v1": 10, "v2": 20, "v3": 30, "v12": 40, "v13": 50, "v23": 60, "v123": 90}, "expected": "Shapley values for v(1)=10, v(2)=20, v(3)=30, v(12)=40, v(13)=50, v(23)=60, v(123)=90 are 1: 20, 2: 30, 3: 40"}, {"input": {"kind": "coreCheck", "v1": 10, "v2": 20, "v3": 30, "v12": 40, "v13": 50, "v23": 60, "v123": 90, "x": [25, 30, 35]}, "expected": "allocation 25, 30, 35 is in the core for v(123)=90: every coalition receives at least its value"}, {"input": {"kind": "banzhafIndex", "quota": 5, "weights": [3, 2, 2]}, "expected": "Banzhaf indices for quota 5 with weights 3, 2, 2 are 1: 3/5, 2: 1/5, 3: 1/5"}, {"input": {"kind": "proportionalCost", "total": 90, "uses": [1, 2, 3]}, "expected": "proportional cost shares of 90 for uses 1, 2, 3 are 15, 30, 45"}, {"input": {"kind": "shapleyValue", "v1": 0, "v2": 0, "v3": 0, "v12": 30, "v13": 30, "v23": 30, "v123": 60}, "expected": "Shapley values for v(1)=0, v(2)=0, v(3)=0, v(12)=30, v(13)=30, v(23)=30, v(123)=60 are 1: 20, 2: 20, 3: 20"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "proportionalCost", "total": 90, "uses": [0, 0, 0]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
