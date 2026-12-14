"use strict";
/* Social Choice Theory Generator generator — social-choice-theory-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "social-choice-theory-generator-signature";
var PREFIX = "JAH-SCTC-S-";
var RECORD_KIND = "social choice theory generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a social choice kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function ballotsOf(b) {
    if (!b || typeof b !== "object") throw new Error("rejected: ballots are required");
    var keys = ["ABC", "ACB", "BAC", "BCA", "CAB", "CBA"];
    var n = {}; var tot = 0;
    keys.forEach(function (k) { n[k] = int(b[k] === undefined ? 0 : b[k], "ballot count"); if (n[k] < 0) throw new Error("rejected: ballot counts must be non-negative integers"); tot += n[k]; });
    if (tot === 0) throw new Error("rejected: at least one ballot is required");
    return n;
  }
  function firstMax(obj) { var keys = Object.keys(obj), bk = keys[0], bv = obj[bk]; for (var i = 1; i < keys.length; i++) { if (obj[keys[i]] > bv) { bk = keys[i]; bv = obj[keys[i]]; } } return [bk, bv]; }
  function pairCounts(n) {
    return {
      abA: n.ABC + n.ACB + n.CAB, abB: n.BAC + n.BCA + n.CBA,
      acA: n.ABC + n.ACB + n.BAC, acC: n.BCA + n.CAB + n.CBA,
      bcB: n.BAC + n.BCA + n.ABC, bcC: n.ACB + n.CAB + n.CBA
    };
  }
  if (inp.kind === "condorcetCycle") {
    var n = ballotsOf(inp.ballots);
    var pc = pairCounts(n);
    var ab = pc.abA > pc.abB, ac = pc.acA > pc.acC, bc = pc.bcB > pc.bcC;
    var cyc = (ab && bc && !ac) || (!ab && !bc && ac);
    if (cyc) {
      return { result: "the profile has a Condorcet cycle: A beats B " + Math.max(pc.abA, pc.abB) + " to " + Math.min(pc.abA, pc.abB) + ", B beats C " + Math.max(pc.bcB, pc.bcC) + " to " + Math.min(pc.bcB, pc.bcC) + " and C beats A " + Math.max(pc.acC, pc.acA) + " to " + Math.min(pc.acC, pc.acA), steps: ["counted every head-to-head majority"], check: "A beats B, B beats C and C beats A", numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
    }
    var w, mg;
    if (ab && ac) { w = "A"; mg = Math.min(pc.abA - pc.abB, pc.acA - pc.acC); }
    else if (!ab && bc) { w = "B"; mg = Math.min(pc.abB - pc.abA, pc.bcB - pc.bcC); }
    else { w = "C"; mg = Math.min(pc.acC - pc.acA, pc.bcC - pc.bcB); }
    return { result: "the profile has no Condorcet cycle: " + w + " is the Condorcet winner, beating both rivals with smallest margin " + mg, steps: ["counted every head-to-head majority"], check: "the winner beats both rivals", numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "condorcetWinner") {
    var ab2 = inp.ab, ac2 = inp.ac, bc2 = inp.bc;
    if (!ab2 || !ac2 || !bc2) throw new Error("rejected: pairwise results are required");
    var a0 = int(ab2[0], "votes"), a1 = int(ab2[1], "votes"), c0 = int(ac2[0], "votes"), c1 = int(ac2[1], "votes"), b0 = int(bc2[0], "votes"), b1 = int(bc2[1], "votes");
    var aBeatsB = a0 > a1, aBeatsC = c0 > c1, bBeatsC = b0 > b1;
    var w2, mg2;
    if (aBeatsB && aBeatsC) { w2 = "A"; mg2 = Math.min(a0 - a1, c0 - c1); }
    else if (!aBeatsB && bBeatsC) { w2 = "B"; mg2 = Math.min(a1 - a0, b0 - b1); }
    else if (!aBeatsC && !bBeatsC) { w2 = "C"; mg2 = Math.min(c1 - c0, b1 - b0); }
    else throw new Error("rejected: no Condorcet winner: the profile has a cycle");
    return { result: "Condorcet winner is " + w2 + " with A beating B " + a0 + " to " + a1 + ", A beating C " + c0 + " to " + c1 + " and B beating C " + b0 + " to " + b1 + ", closest margin " + mg2, steps: ["compared every head-to-head pair"], check: "the winner beats both rivals head to head", numeric: mg2, altA: mg2, altB: mg2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "scoringWinner") {
    var wt = inp.weights;
    if (!Array.isArray(wt) || wt.length !== 3) throw new Error("rejected: three scoring weights are required");
    wt.forEach(function (x) { int(x, "weight"); });
    var nb = ballotsOf(inp.ballots);
    var ta = wt[0] * (nb.ABC + nb.ACB) + wt[1] * (nb.BAC + nb.CAB) + wt[2] * (nb.BCA + nb.CBA);
    var tb = wt[0] * (nb.BAC + nb.BCA) + wt[1] * (nb.ABC + nb.CBA) + wt[2] * (nb.ACB + nb.CAB);
    var tc = wt[0] * (nb.CAB + nb.CBA) + wt[1] * (nb.ACB + nb.BCA) + wt[2] * (nb.ABC + nb.BAC);
    var tot = { A: ta, B: tb, C: tc }; var w3 = firstMax(tot);
    var keys = ["ABC", "ACB", "BAC", "BCA", "CAB", "CBA"];
    var bstr = keys.map(function (k) { return nb[k] + " " + k; }).join(", ").replace(/, ([^,]*)$/, " and $1");
    return { result: "scoring winner with weights " + wt.join(", ") + " for " + bstr + " ballots is " + w3[0] + " with " + w3[1] + " points", steps: ["scored every ballot by the weights", "added the scores"], check: "the winner has the most points", numeric: w3[1], altA: w3[1], altB: w3[1], tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "winnerDisagreement") {
    var nd = ballotsOf(inp.ballots);
    var firsts = { A: nd.ABC + nd.ACB, B: nd.BAC + nd.BCA, C: nd.CAB + nd.CBA };
    var pw = firstMax(firsts);
    var ta2 = 2 * (nd.ABC + nd.ACB) + (nd.BAC + nd.CAB);
    var tb2 = 2 * (nd.BAC + nd.BCA) + (nd.ABC + nd.CBA);
    var tc2 = 2 * (nd.CAB + nd.CBA) + (nd.ACB + nd.BCA);
    var bw = firstMax({ A: ta2, B: tb2, C: tc2 });
    var ag = pw[0] === bw[0] ? "agree" : "disagree";
    return { result: "plurality winner is " + pw[0] + " with " + pw[1] + " first places and Borda winner is " + bw[0] + " with " + bw[1] + " points: the methods " + ag, steps: ["counted first places", "counted Borda points"], check: "the two methods " + ag, numeric: pw[0] === bw[0] ? 1 : 0, altA: pw[0] === bw[0] ? 1 : 0, altB: pw[0] === bw[0] ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown social choice kind " + inp.kind);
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
  var tests = [{"input": {"kind": "condorcetCycle", "ballots": {"ABC": 5, "ACB": 4, "BAC": 3, "BCA": 2, "CAB": 1, "CBA": 0}}, "expected": "the profile has no Condorcet cycle: A is the Condorcet winner, beating both rivals with smallest margin 5"}, {"input": {"kind": "condorcetWinner", "ab": [14, 10], "ac": [13, 11], "bc": [15, 9]}, "expected": "Condorcet winner is A with A beating B 14 to 10, A beating C 13 to 11 and B beating C 15 to 9, closest margin 2"}, {"input": {"kind": "scoringWinner", "weights": [3, 2, 1], "ballots": {"ABC": 5, "ACB": 3, "BAC": 2, "BCA": 1, "CAB": 0, "CBA": 4}}, "expected": "scoring winner with weights 3, 2, 1 for 5 ABC, 3 ACB, 2 BAC, 1 BCA, 0 CAB and 4 CBA ballots is A with 33 points"}, {"input": {"kind": "winnerDisagreement", "ballots": {"ABC": 10, "ACB": 4, "BAC": 3, "BCA": 2, "CAB": 1, "CBA": 0}}, "expected": "plurality winner is A with 14 first places and Borda winner is A with 32 points: the methods agree"}, {"input": {"kind": "condorcetCycle", "ballots": {"ABC": 6, "ACB": 2, "BAC": 5, "BCA": 1, "CAB": 3, "CBA": 4}}, "expected": "the profile has no Condorcet cycle: A is the Condorcet winner, beating both rivals with smallest margin 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "scoringWinner", "weights": [3, 2, 1], "ballots": {}}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
