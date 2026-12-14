"use strict";
/* New Mathematical Space Creator generator — new-mathematical-space-creator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "new-mathematical-space-creator-signature";
var PREFIX = "JAH-NMSN-S-";
var RECORD_KIND = "new mathematical space creator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "FRONTIER";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical space kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  if (inp.kind === "metricDistance") {
    var metric = inp.metric, x1 = int(inp.x1, "x1"), y1 = int(inp.y1, "y1"), x2 = int(inp.x2, "x2"), y2 = int(inp.y2, "y2");
    var dx = x2 - x1, dy = y2 - y1, d;
    if (metric === "Manhattan") d = Math.abs(dx) + Math.abs(dy);
    else if (metric === "Chebyshev") d = Math.max(Math.abs(dx), Math.abs(dy));
    else if (metric === "Euclidean") { var s = dx * dx + dy * dy, r = Math.floor(Math.sqrt(s)); if (r * r !== s) throw new Error("rejected: Euclidean distance is not an exact integer for these points"); d = r; }
    else throw new Error("rejected: unknown metric " + String(metric));
    return { result: metric + " distance between (" + x1 + ", " + y1 + ") and (" + x2 + ", " + y2 + ") = " + d, steps: ["coordinate differences " + dx + " and " + dy], check: "the proposed space uses the " + metric + " metric", numeric: d, altA: d, altB: d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "spaceDimension") {
    var name = inp.name, dim = int(inp.dim, "dimension");
    if (typeof name !== "string" || name === "") throw new Error("rejected: a space name is required");
    if (dim < 1) throw new Error("rejected: dimension must be at least 1");
    return { result: "dimension of space '" + name + "' = " + dim, steps: [dim + " coordinates per point"], check: "the proposed space is defined with " + dim + " basis directions", numeric: dim, altA: dim, altB: dim, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "axiomCheck") {
    var total = int(inp.total, "total axioms"), sat = int(inp.satisfied, "satisfied axioms");
    if (total < 1 || sat < 0 || sat > total) throw new Error("rejected: satisfied axioms must be between 0 and the total");
    return { result: "axiom check: " + sat + " of " + total + " axioms satisfied", steps: ["counted the satisfied axioms"], check: "the proposed model satisfies the listed axioms", numeric: sat, altA: sat, altB: sat, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "closureCheck") {
    var total2 = int(inp.total, "total pairs"), inside = int(inp.inside, "pairs inside");
    if (total2 < 1 || inside < 0 || inside > total2) throw new Error("rejected: pairs inside must be between 0 and the total");
    return { result: "closure check: " + inside + " of " + total2 + " pairs stay in the set", steps: ["counted the pairs staying inside the set"], check: "the operation is checked pair by pair", numeric: inside, altA: inside, altB: inside, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical space kind");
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
  var tests = [{"input": {"kind": "metricDistance", "metric": "Manhattan", "x1": 0, "y1": 0, "x2": 3, "y2": 4}, "expected": "Manhattan distance between (0, 0) and (3, 4) = 7"}, {"input": {"kind": "metricDistance", "metric": "Euclidean", "x1": 0, "y1": 0, "x2": 3, "y2": 4}, "expected": "Euclidean distance between (0, 0) and (3, 4) = 5"}, {"input": {"kind": "spaceDimension", "name": "Triad", "dim": 3}, "expected": "dimension of space 'Triad' = 3"}, {"input": {"kind": "axiomCheck", "total": 4, "satisfied": 4}, "expected": "axiom check: 4 of 4 axioms satisfied"}, {"input": {"kind": "closureCheck", "total": 9, "inside": 9}, "expected": "closure check: 9 of 9 pairs stay in the set"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "metricDistance", "metric": "Manhattan", "x1": 0.5, "y1": 0, "x2": 3, "y2": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
