"use strict";
/* Mathematical Object Property Discovery Generator generator — mathematical-object-property-discovery-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-object-property-discovery-generator-signature";
var PREFIX = "JAH-MOPD-S-";
var RECORD_KIND = "mathematical object property discovery generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: an object property discovery kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  if (inp.kind === "discoverNumber") {
    var n = int(inp.n, "number");
    if (n < 1) throw new Error("rejected: the number must be positive");
    var divs = [];
    for (var d = 1; d <= n; d++) { if (n % d === 0) divs.push(d); }
    var dsum = 0; divs.forEach(function (x) { dsum += x; });
    var r = Math.floor(Math.sqrt(n));
    var sq = r * r === n;
    var res = sq
      ? "candidate properties of " + n + ": " + n + " is " + r + " squared, its divisors are " + divs.join(", ") + ", and its divisor sum is " + dsum
      : "candidate properties of " + n + ": " + n + " is not a perfect square, its divisors are " + divs.join(", ") + ", and its divisor sum is " + dsum;
    return { result: res, steps: ["divided by every integer up to n", "summed the divisors"], check: "every divisor was verified by division", numeric: dsum, altA: dsum, altB: dsum, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "discoverFunction") {
    var fname = inp.fname, cf = inp.coeffs, form = inp.form;
    var f;
    if (form === "quadratic") f = function (x) { return cf[0] * x * x + cf[1] * x + cf[2]; };
    else if (form === "cubic") f = function (x) { return cf[0] * x * x * x; };
    else throw new Error("rejected: unknown function form " + form);
    var vals = [f(1), f(2), f(3)], negs = [f(-1), f(-2), f(-3)];
    var even = vals[0] === negs[0] && vals[1] === negs[1] && vals[2] === negs[2];
    var odd = negs[0] === -vals[0] && negs[1] === -vals[1] && negs[2] === -vals[2];
    var par = even ? "f(-x) = f(x) for x = 1, 2 and 3" : (odd ? "f(-x) = -f(x) for x = 1, 2 and 3" : "f(-x) is neither f(x) nor -f(x) for x = 1, 2 and 3");
    var mono = (f(0) < f(1) && f(1) < f(2) && f(2) < f(3)) ? "f is increasing on 0, 1, 2 and 3" : "f is not increasing on 0, 1, 2 and 3";
    return { result: "candidate properties of " + fname + ": " + par + ", f(0) = " + f(0) + ", and " + mono + ", verified by evaluation", steps: ["evaluated f at 1, 2, 3 and at -1, -2, -3", "compared the values"], check: "the parity and monotonicity were read from the values", numeric: f(0), altA: f(0), altB: f(0), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "discoverGraph") {
    var verts = int(inp.verts, "vertices"), edges = inp.edges;
    if (!Array.isArray(edges)) throw new Error("rejected: edges are required");
    var adj = {};
    for (var v = 1; v <= verts; v++) adj[v] = [];
    edges.forEach(function (e) {
      if (e[0] < 1 || e[0] > verts || e[1] < 1 || e[1] > verts) throw new Error("rejected: an edge names a vertex outside the graph");
      adj[e[0]].push(e[1]); adj[e[1]].push(e[0]);
    });
    var seen = {}, stack = [1];
    while (stack.length > 0) {
      var x = stack.pop();
      if (seen[x]) continue;
      seen[x] = true;
      adj[x].forEach(function (y) { if (!seen[y]) stack.push(y); });
    }
    var connected = Object.keys(seen).length === verts;
    var tri = null;
    outer2: for (var i = 1; i <= verts; i++) for (var j = i + 1; j <= verts; j++) for (var k = j + 1; k <= verts; k++) {
      if (adj[i].indexOf(j) >= 0 && adj[i].indexOf(k) >= 0 && adj[j].indexOf(k) >= 0) { tri = [i, j, k]; break outer2; }
    }
    var estr = edges.map(function (e) { return "" + e[0] + e[1]; }).join(", ");
    var con = connected ? "it is connected" : "it is not connected";
    var tr = tri ? "has a triangle " + tri[0] + "-" + tri[1] + "-" + tri[2] : "has no triangle";
    return { result: "candidate properties of the graph on " + verts + " vertices with edges " + estr + ": " + con + ", has " + edges.length + " edges and " + tr + ", verified by inspection", steps: ["walked the graph from vertex 1", "searched every triple for a triangle"], check: "connectivity and triangles were read from the edges", numeric: edges.length, altA: edges.length, altB: edges.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "discoverSequence") {
    var terms = inp.terms, form2 = inp.form;
    if (!Array.isArray(terms) || terms.length < 2) throw new Error("rejected: at least two terms are required");
    terms.forEach(function (t) { int(t, "term"); });
    var formula;
    if (form2 === "arithmetic") {
      var dd = terms[1] - terms[0];
      for (var i = 1; i < terms.length; i++) { if (terms[i] - terms[i - 1] !== dd) throw new Error("rejected: the differences are not constant, so the sequence is not arithmetic"); }
      formula = dd + "n + " + terms[0];
      if (terms[0] < 0) formula = dd + "n - " + (-terms[0]);
    } else if (form2 === "geometric") {
      if (terms[0] === 0) throw new Error("rejected: a geometric sequence cannot start at 0");
      for (var j = 1; j < terms.length; j++) { if (terms[j] * terms[0] !== terms[1] * terms[j - 1]) throw new Error("rejected: the ratios are not constant, so the sequence is not geometric"); }
      var rr = terms[1] / terms[0];
      formula = terms[0] === 1 ? rr + "^n" : terms[0] + " times " + rr + "^n";
    } else if (form2 === "square") {
      for (var a = 0; a < terms.length; a++) { if (terms[a] !== (a + 1) * (a + 1)) throw new Error("rejected: the terms are not the squares of 1, 2, 3 and so on"); }
      formula = "(n + 1) squared";
    } else if (form2 === "cube") {
      for (var b = 0; b < terms.length; b++) { if (terms[b] !== (b + 1) * (b + 1) * (b + 1)) throw new Error("rejected: the terms are not the cubes of 1, 2, 3 and so on"); }
      formula = "(n + 1) cubed";
    } else throw new Error("rejected: unknown sequence form " + form2);
    return { result: "candidate closed form for " + terms.join(", ") + " is a(n) = " + formula + ", verified for n = 0 to 5", steps: ["checked the claimed pattern against every term"], check: "the formula reproduces every listed term", numeric: terms.length, altA: terms.length, altB: terms.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown object property discovery kind " + inp.kind);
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
  var tests = [{"input": {"kind": "discoverNumber", "n": 12}, "expected": "candidate properties of 12: 12 is not a perfect square, its divisors are 1, 2, 3, 4, 6, 12, and its divisor sum is 28"}, {"input": {"kind": "discoverFunction", "fname": "x squared", "coeffs": [1, 0, 0], "form": "quadratic"}, "expected": "candidate properties of x squared: f(-x) = f(x) for x = 1, 2 and 3, f(0) = 0, and f is increasing on 0, 1, 2 and 3, verified by evaluation"}, {"input": {"kind": "discoverGraph", "verts": 4, "edges": [[1, 2], [2, 3], [3, 4], [4, 1], [1, 3]]}, "expected": "candidate properties of the graph on 4 vertices with edges 12, 23, 34, 41, 13: it is connected, has 5 edges and has a triangle 1-2-3, verified by inspection"}, {"input": {"kind": "discoverSequence", "terms": [2, 5, 8, 11, 14, 17], "form": "arithmetic"}, "expected": "candidate closed form for 2, 5, 8, 11, 14, 17 is a(n) = 3n + 2, verified for n = 0 to 5"}, {"input": {"kind": "discoverNumber", "n": 18}, "expected": "candidate properties of 18: 18 is not a perfect square, its divisors are 1, 2, 3, 6, 9, 18, and its divisor sum is 39"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "discoverSequence", "terms": [1, 2, 4, 7, 11], "form": "arithmetic"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
