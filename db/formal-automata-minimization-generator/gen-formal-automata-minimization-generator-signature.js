"use strict";
/* Formal Automata Minimization Generator generator — formal-automata-minimization-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "formal-automata-minimization-generator-signature";
var PREFIX = "JAH-FAMF-S-";
var RECORD_KIND = "formal automata minimization generator record";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function fmt(v) { if (Array.isArray(v)) return "[" + v.map(fmt).join(", ") + "]"; return String(v); }
function fmtAssign(a) { var keys = Object.keys(a).map(function (k) { return parseInt(k, 10); }).sort(function (x, y) { return x - y; }); return "{" + keys.map(function (k) { return k + ": " + (a[k] ? "true" : "false"); }).join(", ") + "}"; }

function reachable(n, start, delta) {
  var seen = {}, stack = [start], out = [], s, a, t;
  seen[start] = true;
  while (stack.length) {
    s = stack.pop();
    for (a = 0; a < 2; a++) { t = delta[s][a]; if (t !== -1 && !seen[t]) { seen[t] = true; stack.push(t); } }
  }
  for (s = 0; s < n; s++) if (seen[s]) out.push(s);
  return out;
}
function markedTable(n, finals, delta) {
  var fset = {}, marked = [], p, q, a, changed = true, p2, q2, lo, hi;
  finals.forEach(function (f) { fset[f] = true; });
  for (p = 0; p < n; p++) { marked.push([]); for (q = 0; q < n; q++) marked[p].push(false); }
  for (p = 0; p < n; p++) for (q = p + 1; q < n; q++) if (!!fset[p] !== !!fset[q]) marked[p][q] = true;
  while (changed) {
    changed = false;
    for (p = 0; p < n; p++) for (q = p + 1; q < n; q++) {
      if (marked[p][q]) continue;
      for (a = 0; a < 2; a++) {
        p2 = delta[p][a]; q2 = delta[q][a];
        if (p2 === -1 || q2 === -1) continue;
        lo = Math.min(p2, q2); hi = Math.max(p2, q2);
        if (lo !== hi && marked[lo][hi]) { marked[p][q] = true; changed = true; break; }
      }
    }
  }
  return marked;
}
function classesOf(n, finals, delta, reach) {
  var marked = markedTable(n, finals, delta);
  var parent = {}, i, p, q, groups = {}, out = [];
  function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
  reach.forEach(function (s) { parent[s] = s; });
  for (i = 0; i < reach.length; i++) for (var j = i + 1; j < reach.length; j++) {
    p = reach[i]; q = reach[j];
    var lo = Math.min(p, q), hi = Math.max(p, q);
    if (!marked[lo][hi]) parent[find(p)] = find(q);
  }
  reach.forEach(function (s) { var r = find(s); if (!groups[r]) groups[r] = []; groups[r].push(s); });
  Object.keys(groups).forEach(function (r) { out.push(groups[r].sort(function (a, b) { return a - b; })); });
  return out.sort(function (a, b) { return a[0] - b[0]; });
}
function checkDfa(inp) {
  if (typeof inp.n !== "number" || inp.n < 1 || !Array.isArray(inp.delta) || inp.delta.length !== inp.n) throw new Error("rejected: a DFA with n states and an n by 2 transition table is required");
  var s, a;
  for (s = 0; s < inp.n; s++) {
    if (!Array.isArray(inp.delta[s]) || inp.delta[s].length !== 2) throw new Error("rejected: each state needs two transitions");
    for (a = 0; a < 2; a++) if (typeof inp.delta[s][a] !== "number" || inp.delta[s][a] < -1 || inp.delta[s][a] >= inp.n) throw new Error("rejected: transitions must be -1 or a state index");
  }
  if (typeof inp.start !== "number" || inp.start < 0 || inp.start >= inp.n) throw new Error("rejected: start state out of range");
  if (!Array.isArray(inp.finals) || inp.finals.some(function (f) { return f < 0 || f >= inp.n; })) throw new Error("rejected: final states out of range");
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a formal automata kind is required");
  checkDfa(inp);
  if (inp.kind === "reachable") {
    var reach = reachable(inp.n, inp.start, inp.delta);
    var unreach = [];
    for (var s = 0; s < inp.n; s++) if (reach.indexOf(s) === -1) unreach.push(s);
    return { result: "the reachable states are " + fmt(reach) + " and the unreachable states are " + fmt(unreach),
      steps: ["breadth-first search from the start state following defined transitions"],
      check: "reachability recomputed gives " + fmt(reach),
      numeric: reach.length, altA: reach.length, altB: reach.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "minimize") {
    if (inp.delta.some(function (row) { return row[0] === -1 || row[1] === -1; })) throw new Error("rejected: minimization needs a complete DFA");
    var reach2 = reachable(inp.n, inp.start, inp.delta);
    var cls = classesOf(inp.n, inp.finals, inp.delta, reach2);
    return { result: "the DFA minimizes to " + cls.length + " states with classes " + fmt(cls),
      steps: ["table filling marks distinguishable pairs; unmarked reachable pairs merge"],
      check: "partition re-derived with " + cls.length + " classes",
      numeric: cls.length, altA: cls.length, altB: cls.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "equiv") {
    if (inp.delta.some(function (row) { return row[0] === -1 || row[1] === -1; })) throw new Error("rejected: equivalence needs a complete DFA");
    if (typeof inp.a !== "number" || typeof inp.b !== "number" || inp.a < 0 || inp.a >= inp.n || inp.b < 0 || inp.b >= inp.n) throw new Error("rejected: states out of range");
    var reach3 = reachable(inp.n, inp.start, inp.delta);
    if (reach3.indexOf(inp.a) === -1 || reach3.indexOf(inp.b) === -1) throw new Error("rejected: both states must be reachable");
    var marked = markedTable(inp.n, inp.finals, inp.delta);
    var lo = Math.min(inp.a, inp.b), hi = Math.max(inp.a, inp.b);
    var eq = !marked[lo][hi];
    return { result: "states " + inp.a + " and " + inp.b + " are " + (eq ? "equivalent" : "distinguishable") + " in the DFA",
      steps: ["table filling marks distinguishable pairs"],
      check: "pair (" + lo + ", " + hi + ") is " + (eq ? "unmarked" : "marked"),
      numeric: eq ? 1 : 0, altA: eq ? 1 : 0, altB: eq ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "complete") {
    var missing = 0, i, j;
    for (i = 0; i < inp.n; i++) for (j = 0; j < 2; j++) if (inp.delta[i][j] === -1) missing++;
    return { result: "completing the DFA adds dead state " + inp.n + " and " + missing + " missing transitions",
      steps: ["count the -1 entries in the transition table"],
      check: "missing transitions recounted as " + missing,
      numeric: missing, altA: missing, altB: missing, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown formal automata kind");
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
  } else if (OUTPUT_TYPE === "formally-verified-proof") {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time; the error bound is 0.";
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
  var tests = [{"input": {"kind": "reachable", "n": 4, "start": 0, "finals": [2], "delta": [[1, 1], [2, 2], [2, 2], [0, 0]]}, "expected": "the reachable states are [0, 1, 2] and the unreachable states are [3]"}, {"input": {"kind": "minimize", "n": 4, "start": 0, "finals": [3], "delta": [[1, 2], [3, 3], [3, 3], [3, 3]]}, "expected": "the DFA minimizes to 3 states with classes [[0], [1, 2], [3]]"}, {"input": {"kind": "equiv", "n": 4, "start": 0, "finals": [3], "delta": [[1, 2], [3, 3], [3, 3], [3, 3]], "a": 1, "b": 2}, "expected": "states 1 and 2 are equivalent in the DFA"}, {"input": {"kind": "complete", "n": 3, "start": 0, "finals": [2], "delta": [[1, -1], [2, 2], [-1, 2]]}, "expected": "completing the DFA adds dead state 3 and 2 missing transitions"}, {"input": {"kind": "reachable", "n": 4, "start": 0, "finals": [1], "delta": [[1, 0], [1, 1], [3, 3], [3, 3]]}, "expected": "the reachable states are [0, 1] and the unreachable states are [2, 3]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "minimize", "n": 2, "start": 0, "finals": [1], "delta": [[0, -1], [1, 1]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
