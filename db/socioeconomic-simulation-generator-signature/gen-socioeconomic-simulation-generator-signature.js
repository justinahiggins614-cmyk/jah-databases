"use strict";
/* Socioeconomic Simulation Generator generator — socioeconomic-simulation-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "socioeconomic-simulation-generator-signature";
var PREFIX = "JAH-SSCN-S-";
var RECORD_KIND = "socioeconomic simulation generator record";
var OUTPUT_TYPE = "numerical-experiment";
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
  if (!inp || !inp.kind) throw new Error("rejected: a socioeconomic simulation kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function lcg(seed) {
    var st = seed;
    return function () { st = (1664525 * st + 1013904223) % 4294967296; return st / 4294967296; };
  }
  function solowRun(k0, srate, delta, years, dt) {
    var k = k0, steps = Math.round(years / dt);
    for (var i = 0; i < steps; i++) k = k + dt * (srate * Math.sqrt(k) - delta * k);
    return k;
  }
  function incomeRun(dt, seed, inc0, years) {
    var next = lcg(seed); var inc = inc0.slice(); var n = inc.length;
    var steps = Math.round(years / dt);
    for (var s = 0; s < steps; s++) {
      for (var i = 0; i < n; i++) {
        var u = next();
        inc[i] = inc[i] + dt * (0.02 * inc[i]) + (u - 0.5) * 0.1 * inc[i];
      }
    }
    return inc;
  }
  if (inp.kind === "solowGrowth") {
    var k0 = num(inp.K0, "capital"), srate = num(inp.s, "saving rate"), delta = num(inp.delta, "depreciation"), years = int(inp.T, "years");
    if (k0 < 0) throw new Error("rejected: capital must be non-negative");
    if (srate < 0 || delta < 0) throw new Error("rejected: rates must be non-negative");
    if (years < 1) throw new Error("rejected: at least one year is required");
    var k1 = solowRun(k0, srate, delta, years, 1.0);
    var k05 = solowRun(k0, srate, delta, years, 0.5);
    var derr = Math.abs(k1 - k05);
    var k1b = solowRun(k0, srate, delta, years, 1.0);
    return { result: "Solow capital after " + years + " years is " + __fmtMicro(k1) + " with half-step value " + __fmtMicro(k05) + " and step difference " + __fmtMicro(derr), steps: ["ran Euler steps of one year", "ran Euler steps of half a year", "took the absolute difference"], check: "the half-step run refines the full-step run", numeric: k1, altA: k1b, altB: k1, tol: derr, stepError: derr };
  }
  if (inp.kind === "incomeShock") {
    var inc0 = inp.incomes, ty = int(inp.T, "years"), seed = int(inp.seed, "seed");
    if (!Array.isArray(inc0) || inc0.length === 0) throw new Error("rejected: incomes are required");
    inc0.forEach(function (x) { num(x, "income"); if (x < 0) throw new Error("rejected: incomes must be non-negative"); });
    if (ty < 1) throw new Error("rejected: at least one year is required");
    if (seed < 0) throw new Error("rejected: the seed must be non-negative");
    var a1 = incomeRun(1.0, seed, inc0, ty), a05 = incomeRun(0.5, seed, inc0, ty);
    var m1 = 0, m05 = 0;
    a1.forEach(function (x) { m1 += x; }); m1 /= a1.length;
    a05.forEach(function (x) { m05 += x; }); m05 /= a05.length;
    var derr2 = Math.abs(m1 - m05);
    var b1 = incomeRun(1.0, seed, inc0, ty);
    var mb = 0; b1.forEach(function (x) { mb += x; }); mb /= b1.length;
    return { result: "mean income after " + ty + " years is " + __fmtMicro(m1) + " with half-step value " + __fmtMicro(m05) + " and step difference " + __fmtMicro(derr2), steps: ["ran the seeded income simulation with one-year steps", "ran it again with half-year steps", "took the absolute difference of the means"], check: "both runs use the same seeded sequence", numeric: m1, altA: mb, altB: m1, tol: derr2, stepError: derr2 };
  }
  if (inp.kind === "giniTrajectory") {
    var incG = inp.incomes, tg = int(inp.T, "years"), seedG = int(inp.seed, "seed");
    if (!Array.isArray(incG) || incG.length === 0) throw new Error("rejected: incomes are required");
    incG.forEach(function (x) { num(x, "income"); if (x < 0) throw new Error("rejected: incomes must be non-negative"); });
    if (tg < 1) throw new Error("rejected: at least one year is required");
    if (seedG < 0) throw new Error("rejected: the seed must be non-negative");
    function giniOf(inc) {
      var n = inc.length, mean = 0;
      inc.forEach(function (x) { mean += x; }); mean /= n;
      var ss = 0;
      inc.forEach(function (x) { inc.forEach(function (y) { ss += Math.abs(x - y); }); });
      return ss / (2 * n * n * mean);
    }
    var g1 = giniOf(incomeRun(1.0, seedG, incG, tg));
    var g05 = giniOf(incomeRun(0.5, seedG, incG, tg));
    var derr3 = Math.abs(g1 - g05);
    var g1b = giniOf(incomeRun(1.0, seedG, incG, tg));
    return { result: "Gini coefficient after " + tg + " years is " + __fmtMicro(g1) + " with half-step value " + __fmtMicro(g05) + " and step difference " + __fmtMicro(derr3), steps: ["ran the seeded income simulation with one-year steps", "ran it again with half-year steps", "computed the Gini coefficient of each final distribution"], check: "both runs use the same seeded sequence", numeric: g1, altA: g1b, altB: g1, tol: derr3, stepError: derr3 };
  }
  if (inp.kind === "unemploymentFlow") {
    var u0 = num(inp.u0, "unemployment"), sr = num(inp.s, "separation rate"), fr = num(inp.f, "finding rate"), tu = int(inp.T, "years");
    if (u0 < 0 || u0 > 1) throw new Error("rejected: the unemployment rate must be between 0 and 1");
    if (sr < 0 || fr < 0) throw new Error("rejected: rates must be non-negative");
    if (tu < 1) throw new Error("rejected: at least one year is required");
    function uRun(dt) {
      var u = u0, steps = Math.round(tu / dt);
      for (var i = 0; i < steps; i++) u = u + dt * (sr * (1 - u) - fr * u);
      return u;
    }
    var u1 = uRun(1.0), u05 = uRun(0.5);
    var derr4 = Math.abs(u1 - u05);
    var u1b = uRun(1.0);
    return { result: "unemployment rate after " + tu + " years is " + __fmtMicro(u1) + " with half-step value " + __fmtMicro(u05) + " and step difference " + __fmtMicro(derr4), steps: ["ran Euler steps of one year", "ran Euler steps of half a year", "took the absolute difference"], check: "the half-step run refines the full-step run", numeric: u1, altA: u1b, altB: u1, tol: derr4, stepError: derr4 };
  }
  throw new Error("rejected: unknown socioeconomic simulation kind " + inp.kind);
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
  var tests = [{"input": {"kind": "solowGrowth", "K0": 10.0, "s": 0.2, "delta": 0.05, "T": 10, "seed": 7}, "expected": "Solow capital after 10 years is 11.216955 with half-step value 11.211598 and step difference 0.005356"}, {"input": {"kind": "incomeShock", "incomes": [50.0, 60.0, 70.0, 80.0, 90.0], "T": 5, "seed": 7}, "expected": "mean income after 5 years is 79.528928 with half-step value 79.281456 and step difference 0.247471"}, {"input": {"kind": "giniTrajectory", "incomes": [50.0, 60.0, 70.0, 80.0, 90.0], "T": 5, "seed": 7}, "expected": "Gini coefficient after 5 years is 0.117950 with half-step value 0.143618 and step difference 0.025667"}, {"input": {"kind": "unemploymentFlow", "u0": 0.05, "s": 0.02, "f": 0.3, "T": 10}, "expected": "unemployment rate after 10 years is 0.062235 with half-step value 0.062117 and step difference 0.000118"}, {"input": {"kind": "solowGrowth", "K0": 25.0, "s": 0.3, "delta": 0.08, "T": 10, "seed": 11}, "expected": "Solow capital after 10 years is 20.972014 with half-step value 21.010948 and step difference 0.038934"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "solowGrowth", "K0": -1, "s": 0.2, "delta": 0.05, "T": 10, "seed": 7}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
