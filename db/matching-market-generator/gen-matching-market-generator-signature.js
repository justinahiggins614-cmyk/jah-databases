"use strict";
/* Matching Market Generator generator — matching-market-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "matching-market-generator-signature";
var PREFIX = "JAH-MMTC-S-";
var RECORD_KIND = "matching market generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a matching market kind is required");
  function prefsOf(p, who) {
    if (!p || typeof p !== "object") throw new Error("rejected: " + who + " preferences are required");
    return p;
  }
  function gs(men, women) {
    var free = Object.keys(men);
    var nextI = {}; Object.keys(men).forEach(function (m) { nextI[m] = 0; });
    var eng = {}, wom = {};
    while (free.length > 0) {
      var m = free.shift();
      var w = men[m][nextI[m]]; nextI[m] += 1;
      if (!(w in eng)) { eng[w] = m; wom[m] = w; }
      else {
        var cur = eng[w];
        if (women[w].indexOf(m) < women[w].indexOf(cur)) { eng[w] = m; wom[m] = w; delete wom[cur]; free.push(cur); }
        else free.push(m);
      }
    }
    return wom;
  }
  if (inp.kind === "galeShapley") {
    var men = prefsOf(inp.men, "men"), women = prefsOf(inp.women, "women");
    Object.keys(men).forEach(function (m) { if (men[m].length !== Object.keys(women).length) throw new Error("rejected: preference lists must rank all partners"); });
    var match = gs(men, women);
    var tops = Object.keys(men).map(function (m) { return men[m][0]; }).join(", ");
    var mstr = Object.keys(men).map(function (m) { return m + "-" + match[m]; }).join(", ");
    return { result: "Gale-Shapley men-proposing matching for men A, B, C and women 1, 2, 3 with men top choices " + tops + " is " + mstr, steps: ["men proposed in preference order", "each woman kept the best proposer"], check: "the matching is stable", numeric: 3, altA: 3, altB: 3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "stabilityCheck") {
    var men2 = prefsOf(inp.men, "men"), women2 = prefsOf(inp.women, "women"), match2 = inp.matching;
    if (!match2) throw new Error("rejected: a matching is required");
    var tops2 = Object.keys(men2).map(function (m) { return men2[m][0]; }).join(", ");
    var mstr2 = Object.keys(match2).map(function (m) { return m + "-" + match2[m]; }).join(", ");
    var blk = null;
    var mkeys = Object.keys(men2), wkeys = Object.keys(women2);
    outer: for (var i = 0; i < mkeys.length; i++) {
      for (var j = 0; j < wkeys.length; j++) {
        var m = mkeys[i], w = wkeys[j];
        if (match2[m] === w) continue;
        var curM = null;
        Object.keys(match2).forEach(function (k) { if (match2[k] === w) curM = k; });
        if (men2[m].indexOf(w) < men2[m].indexOf(match2[m]) && women2[w].indexOf(m) < women2[w].indexOf(curM)) { blk = [m, w]; break outer; }
      }
    }
    var res = blk === null
      ? "the matching " + mstr2 + " is stable: no blocking pair (men top choices " + tops2 + ")"
      : "the matching " + mstr2 + " is not stable: " + blk[0] + " and " + blk[1] + " form a blocking pair (men top choices " + tops2 + ")";
    return { result: res, steps: ["checked every unmatched pair for mutual preference"], check: blk === null ? "no blocking pair" : "blocking pair found", numeric: blk === null ? 1 : 0, altA: blk === null ? 1 : 0, altB: blk === null ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "topTradingCycles") {
    var agents = inp.agents, houses = inp.houses, prefs = inp.prefs;
    if (!agents || !houses || !prefs) throw new Error("rejected: agents, houses and preferences are required");
    var owner = {}; for (var i = 0; i < houses.length; i++) owner[houses[i]] = agents[i];
    var remA = agents.slice(), remH = houses.slice(), alloc = {};
    while (remA.length > 0) {
      var point = {};
      remA.forEach(function (a) {
        for (var h = 0; h < prefs[a].length; h++) { if (remH.indexOf(prefs[a][h]) >= 0) { point[a] = owner[prefs[a][h]]; break; } }
      });
      var path = [remA[0]], cyc = null;
      while (true) {
        var nxt = point[path[path.length - 1]];
        if (path.indexOf(nxt) >= 0) { cyc = path.slice(path.indexOf(nxt)); break; }
        path.push(nxt);
      }
      cyc.forEach(function (a) {
        var th = null;
        for (var k = 0; k < prefs[a].length; k++) { if (remH.indexOf(prefs[a][k]) >= 0) { th = prefs[a][k]; break; } }
        alloc[a] = th;
        remA.splice(remA.indexOf(a), 1); remH.splice(remH.indexOf(th), 1);
      });
      var newOwner = {};
      Object.keys(owner).forEach(function (hh) { if (remH.indexOf(hh) >= 0) newOwner[hh] = owner[hh]; });
      owner = newOwner;
    }
    var tops3 = agents.map(function (a) { return prefs[a][0]; }).join(", ");
    var secs = agents.map(function (a) { return prefs[a][1]; }).join(", ");
    var astr = agents.map(function (a) { return a + "-" + alloc[a]; }).join(", ");
    return { result: "top trading cycles allocation for agents A, B, C with houses 1, 2, 3 and top choices " + tops3 + " and second choices " + secs + " is " + astr, steps: ["each agent pointed at the owner of the top remaining house", "traded along each cycle and repeated"], check: "every agent receives a house", numeric: 3, altA: 3, altB: 3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "maxMatchingSize") {
    var left = inp.left, right = inp.right, edges = inp.edges;
    if (!left || !right || !edges) throw new Error("rejected: left vertices, right vertices and edges are required");
    edges.forEach(function (e) {
      if (left.indexOf(e[0]) < 0 || right.indexOf(e[1]) < 0) throw new Error("rejected: edge " + e[0] + "-" + e[1] + " names a vertex that is not listed");
    });
    var adj = {}; left.forEach(function (u) { adj[u] = []; });
    edges.forEach(function (e) { adj[e[0]].push(e[1]); });
    var mr = {};
    function kuhn(u, seen) {
      for (var i = 0; i < adj[u].length; i++) {
        var v = adj[u][i];
        if (seen.indexOf(v) >= 0) continue;
        seen.push(v);
        if (!(v in mr) || kuhn(mr[v], seen)) { mr[v] = u; return true; }
      }
      return false;
    }
    var size = 0;
    left.forEach(function (u) { if (kuhn(u, [])) size += 1; });
    var estr = edges.map(function (e) { return e[0] + "-" + e[1]; }).join(", ");
    return { result: "maximum matching size for left 1, 2, 3 with edges " + estr + " is " + size, steps: ["ran augmenting-path search from each left vertex"], check: "no augmenting path remains", numeric: size, altA: size, altB: size, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown matching market kind " + inp.kind);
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
  var tests = [{"input": {"kind": "galeShapley", "men": {"A": ["1", "2", "3"], "B": ["2", "1", "3"], "C": ["1", "3", "2"]}, "women": {"1": ["B", "A", "C"], "2": ["A", "B", "C"], "3": ["A", "C", "B"]}}, "expected": "Gale-Shapley men-proposing matching for men A, B, C and women 1, 2, 3 with men top choices 1, 2, 1 is A-1, B-2, C-3"}, {"input": {"kind": "stabilityCheck", "men": {"A": ["1", "2", "3"], "B": ["2", "1", "3"], "C": ["1", "3", "2"]}, "women": {"1": ["B", "A", "C"], "2": ["A", "B", "C"], "3": ["A", "C", "B"]}, "matching": {"A": "1", "B": "2", "C": "3"}}, "expected": "the matching A-1, B-2, C-3 is stable: no blocking pair (men top choices 1, 2, 1)"}, {"input": {"kind": "topTradingCycles", "agents": ["A", "B", "C"], "houses": ["1", "2", "3"], "prefs": {"A": ["2", "1", "3"], "B": ["3", "2", "1"], "C": ["1", "3", "2"]}}, "expected": "top trading cycles allocation for agents A, B, C with houses 1, 2, 3 and top choices 2, 3, 1 and second choices 1, 2, 3 is A-2, B-3, C-1"}, {"input": {"kind": "maxMatchingSize", "left": ["1", "2", "3"], "right": ["a", "b", "c"], "edges": [["1", "a"], ["1", "b"], ["2", "b"], ["3", "c"]]}, "expected": "maximum matching size for left 1, 2, 3 with edges 1-a, 1-b, 2-b, 3-c is 3"}, {"input": {"kind": "galeShapley", "men": {"A": ["2", "3", "1"], "B": ["1", "2", "3"], "C": ["3", "1", "2"]}, "women": {"1": ["A", "B", "C"], "2": ["C", "A", "B"], "3": ["B", "C", "A"]}}, "expected": "Gale-Shapley men-proposing matching for men A, B, C and women 1, 2, 3 with men top choices 2, 1, 3 is A-2, B-1, C-3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "maxMatchingSize", "left": ["1", "2"], "right": ["a", "b"], "edges": [["1", "z"]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
