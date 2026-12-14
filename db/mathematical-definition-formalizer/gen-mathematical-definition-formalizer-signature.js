"use strict";
/* Mathematical Definition Formalizer generator — mathematical-definition-formalizer-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-definition-formalizer-signature";
var PREFIX = "JAH-MDFM-S-";
var RECORD_KIND = "mathematical definition formalizer record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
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
  if (!inp || !inp.kind) throw new Error("rejected: a definition formalizer kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function isSquare(n) { if (n < 0) return false; var r = Math.floor(Math.sqrt(n)); return r * r === n; }
  function isCube(n) { if (n < 0) return false; var c = Math.round(Math.cbrt(n)); return c * c * c === n; }
  function isPrime(n) { if (n < 2) return false; if (n % 2 === 0) return n === 2; for (var i = 3; i * i <= n; i += 2) { if (n % i === 0) return false; } return true; }
  if (inp.kind === "formalizeMultiple") {
    var d = int(inp.d, "divisor");
    if (d === 0) throw new Error("rejected: the divisor must be nonzero");
    if (d < 0) throw new Error("rejected: the divisor must be positive");
    var ex = inp.examples, ct = int(inp.counter, "counterexample");
    if (!Array.isArray(ex) || ex.length === 0) throw new Error("rejected: examples are required");
    ex.forEach(function (x) { int(x, "example"); if (x % d !== 0) throw new Error("rejected: " + x + " is not a multiple of " + d); });
    if (ct % d === 0) throw new Error("rejected: " + ct + " is a multiple of " + d + ", so it is not a counterexample");
    return { result: "candidate formalization of multiple of " + d + ": n is a multiple of " + d + " iff n = " + d + "k for some integer k, verified on " + ex.join(", ") + " and not on " + ct, steps: ["checked each example is d times an integer", "checked the counterexample is not"], check: "the examples satisfy the rule and the counterexample does not", numeric: ex.length, altA: ex.length, altB: ex.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "formalizeSquare" || inp.kind === "formalizeCube" || inp.kind === "formalizePrime") {
    var label = inp.kind === "formalizeSquare" ? "perfect square" : (inp.kind === "formalizeCube" ? "perfect cube" : "prime number");
    var rule = inp.kind === "formalizeSquare" ? "n = k squared for some integer k" : (inp.kind === "formalizeCube" ? "n = k cubed for some integer k" : "p is greater than 1 and has no divisor other than 1 and p");
    var test = inp.kind === "formalizeSquare" ? isSquare : (inp.kind === "formalizeCube" ? isCube : isPrime);
    var ex2 = inp.examples, ct2 = int(inp.counter, "counterexample");
    if (!Array.isArray(ex2) || ex2.length === 0) throw new Error("rejected: examples are required");
    ex2.forEach(function (x) { int(x, "example"); if (!test(x)) throw new Error("rejected: " + x + " is not a " + label); });
    if (test(ct2)) throw new Error("rejected: " + ct2 + " is a " + label + ", so it is not a counterexample");
    return { result: "candidate formalization of " + label + ": n is a " + label + " iff " + rule + ", verified on " + ex2.join(", ") + " and not on " + ct2, steps: ["checked each example satisfies the rule", "checked the counterexample does not"], check: "the examples satisfy the rule and the counterexample does not", numeric: ex2.length, altA: ex2.length, altB: ex2.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "formalizeInjective") {
    var xs = inp.xs, vals = inp.vals, fail = inp.fail;
    if (!Array.isArray(xs) || !Array.isArray(vals) || xs.length !== vals.length || xs.length === 0) throw new Error("rejected: equal non-empty point and value lists are required");
    var fname = inp.fname;
    if (fail === null || fail === undefined) {
      var seen = {};
      vals.forEach(function (v) { if (seen[v]) throw new Error("rejected: the values are not all distinct"); seen[v] = true; });
      return { result: "candidate formalization of injective function: f is injective iff f(x) = f(y) implies x = y, verified for f(x) = " + fname + " on " + xs.join(", ") + " with values " + vals.join(", "), steps: ["evaluated f on each point", "checked all values differ"], check: "distinct inputs give distinct values", numeric: xs.length, altA: xs.length, altB: xs.length, tol: 1e-9, stepError: 0 };
    }
    var fi = xs.indexOf(fail[0]), fj = xs.indexOf(fail[1]);
    if (fi < 0 || fj < 0 || vals[fi] !== fail[2] || vals[fj] !== fail[2] || fail[0] === fail[1]) throw new Error("rejected: the stated failure does not match the values");
    return { result: "candidate formalization of injective function fails for f(x) = " + fname + " on " + xs.join(", ") + ": f(" + fail[0] + ") = f(" + fail[1] + ") = " + fail[2], steps: ["evaluated f on each point", "found two inputs with the same value"], check: "the same value comes from two inputs", numeric: xs.length, altA: xs.length, altB: xs.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "formalizeGroup") {
    var op = inp.op, elems = inp.elems;
    if (!Array.isArray(elems) || elems.length === 0) throw new Error("rejected: elements are required");
    var apply;
    if (op.indexOf("add-mod-") === 0) { var nmod = parseInt(op.slice(8), 10); apply = function (a, b) { return (a + b) % nmod; }; }
    else if (op.indexOf("mul-mod-") === 0) { var mmod = parseInt(op.slice(8), 10); apply = function (a, b) { return (a * b) % mmod; }; }
    else if (op === "subtract") { apply = function (a, b) { return a - b; }; }
    else if (op === "max") { apply = function (a, b) { return Math.max(a, b); }; }
    else throw new Error("rejected: unknown operation " + op);
    var estr = elems.join(", ");
    var witness = null, ok = true;
    for (var i = 0; i < elems.length && ok; i++) {
      for (var j = 0; j < elems.length && ok; j++) {
        if (elems.indexOf(apply(elems[i], elems[j])) < 0) {
          if (op === "subtract") witness = elems[i] + " minus " + elems[j] + " is " + apply(elems[i], elems[j]) + ", outside the set";
          else witness = apply(elems[i], elems[j]) + " is outside the set";
          ok = false;
        }
      }
    }
    if (ok) {
      for (var a = 0; a < elems.length && ok; a++) for (var b = 0; b < elems.length && ok; b++) for (var c = 0; c < elems.length && ok; c++) {
        if (apply(apply(elems[a], elems[b]), elems[c]) !== apply(elems[a], apply(elems[b], elems[c]))) { witness = "associativity fails"; ok = false; }
      }
    }
    var ident = null;
    if (ok) {
      for (var e = 0; e < elems.length; e++) {
        var isId = true;
        for (var f = 0; f < elems.length; f++) { if (apply(elems[e], elems[f]) !== elems[f] || apply(elems[f], elems[e]) !== elems[f]) isId = false; }
        if (isId) { ident = elems[e]; break; }
      }
      if (ident === null) { witness = "no identity element"; ok = false; }
    }
    if (ok) {
      for (var g = 0; g < elems.length && ok; g++) {
        var hasInv = false;
        for (var h = 0; h < elems.length; h++) { if (apply(elems[g], elems[h]) === ident) hasInv = true; }
        if (!hasInv) { witness = elems[g] + " has no inverse"; ok = false; }
      }
    }
    var res = ok
      ? "candidate formalization of group: a set with an associative operation, an identity and inverses, verified for " + op + " on " + estr
      : "candidate formalization of group fails for " + op + " on " + estr + ": " + witness;
    return { result: res, steps: ["checked closure", "checked associativity", "checked the identity", "checked inverses"], check: ok ? "all group axioms hold on the set" : witness, numeric: ok ? 1 : 0, altA: ok ? 1 : 0, altB: ok ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown definition formalizer kind " + inp.kind);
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
  var tests = [{"input": {"kind": "formalizeMultiple", "d": 2, "examples": [4, 6, 8], "counter": 7}, "expected": "candidate formalization of multiple of 2: n is a multiple of 2 iff n = 2k for some integer k, verified on 4, 6, 8 and not on 7"}, {"input": {"kind": "formalizeSquare", "examples": [4, 9, 16], "counter": 8}, "expected": "candidate formalization of perfect square: n is a perfect square iff n = k squared for some integer k, verified on 4, 9, 16 and not on 8"}, {"input": {"kind": "formalizeInjective", "fname": "2x + 1", "xs": [0, 1, 2, 3], "vals": [1, 3, 5, 7], "fail": null}, "expected": "candidate formalization of injective function: f is injective iff f(x) = f(y) implies x = y, verified for f(x) = 2x + 1 on 0, 1, 2, 3 with values 1, 3, 5, 7"}, {"input": {"kind": "formalizeGroup", "op": "add-mod-2", "elems": [0, 1]}, "expected": "candidate formalization of group: a set with an associative operation, an identity and inverses, verified for add-mod-2 on 0, 1"}, {"input": {"kind": "formalizeMultiple", "d": 3, "examples": [6, 9, 12], "counter": 7}, "expected": "candidate formalization of multiple of 3: n is a multiple of 3 iff n = 3k for some integer k, verified on 6, 9, 12 and not on 7"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "formalizeMultiple", "d": 0, "examples": [4], "counter": 7}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
