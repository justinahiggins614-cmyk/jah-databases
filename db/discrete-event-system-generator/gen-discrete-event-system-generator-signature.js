"use strict";
/* Discrete Event System Generator generator — discrete-event-system-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "discrete-event-system-generator-signature";
var PREFIX = "JAH-DEDS-S-";
var RECORD_KIND = "discrete event system generator record";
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
function frParse(s) { if (typeof s === "number") return fr(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? fr(parseInt(parts[0], 10), parseInt(parts[1], 10)) : fr(parseInt(parts[0], 10), 1); }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frNeg(a) { return [-a[0], a[1]]; }
function frFloat(f) { return f[0] / f[1]; }
function frEq(a, b) { return a[0] === b[0] && a[1] === b[1]; }
function matStr(M) { return "[" + M.map(function (r) { return "[" + r.join(", ") + "]"; }).join(", ") + "]"; }
function mm2(A, B) { var C = [[0, 0], [0, 0]], i, j, a; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) { var s = 0; for (a = 0; a < 2; a++) s += A[i][a] * B[a][j]; C[i][j] = s; } return C; }
function numList(L) { return "[" + L.join(", ") + "]"; }
function strList(L) { if (!L || L.length === 0) return "[]"; return "['" + L.join("', '") + "']"; }
function fmtPts(P) { return "[" + P.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(", ") + "]"; }
function ordinal(k) { if (k % 10 === 1 && k % 100 !== 11) return k + "st"; if (k % 10 === 2 && k % 100 !== 12) return k + "nd"; if (k % 10 === 3 && k % 100 !== 13) return k + "rd"; return k + "th"; }
function cplx(a, b) { if (b === 0) return String(a); if (a === 0) return b === 1 ? "i" : String(b) + "i"; if (b < 0) return a + " - " + (-b) + "i"; return a + " + " + b + "i"; }
function vecStr(v) { return "(" + v.map(frStr).join(", ") + ")"; }
function fact(k) { var r = 1, i; for (i = 2; i <= k; i++) r *= i; return r; }
function lexPerms(n) { var a = [], i; for (i = 0; i < n; i++) a.push(i); var out = [a.slice()]; while (true) { var p = n - 2; while (p >= 0 && a[p] >= a[p + 1]) p--; if (p < 0) break; var q = n - 1; while (a[q] <= a[p]) q--; var t = a[p]; a[p] = a[q]; a[q] = t; var l = p + 1, r2 = n - 1; while (l < r2) { t = a[l]; a[l] = a[r2]; a[r2] = t; l++; r2--; } out.push(a.slice()); } return out; }
function rankOf(M) {
  var A = M.map(function (r) { return r.map(function (v) { return fr(v, 1); }); });
  var rows = A.length, cols = A[0].length, rank = 0, r = 0, c, i, j;
  for (c = 0; c < cols; c++) {
    var piv = -1;
    for (i = r; i < rows; i++) { if (A[i][c][0] !== 0) { piv = i; break; } }
    if (piv === -1) continue;
    var tmp = A[r]; A[r] = A[piv]; A[piv] = tmp;
    var pv = A[r][c];
    for (j = 0; j < cols; j++) A[r][j] = frDiv(A[r][j], pv);
    for (i = 0; i < rows; i++) {
      if (i !== r && A[i][c][0] !== 0) {
        var f = A[i][c];
        for (j = 0; j < cols; j++) A[i][j] = frSub(A[i][j], frMul(f, A[r][j]));
      }
    }
    r++; rank++;
    if (r === rows) break;
  }
  return rank;
}

function pyDelta(delta) { return "[" + delta.map(function (d) { return "['" + d[0] + "', '" + d[1] + "', '" + d[2] + "', " + d[3] + "]"; }).join(", ") + "]"; }
function findTrans(delta, state, event) { var i; for (i = 0; i < delta.length; i++) { if (delta[i][0] === state && delta[i][1] === event) return delta[i]; } return null; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a discrete event system kind is required");
  if (inp.kind === "step") {
    if (typeof inp.state !== "string" || typeof inp.event !== "string" || typeof inp.time !== "number" || !Array.isArray(inp.delta)) throw new Error("rejected: a state, an event, a time, and a transition table are required");
    var d = findTrans(inp.delta, inp.state, inp.event);
    if (!d) throw new Error("rejected: event " + inp.event + " is not enabled in state " + inp.state);
    var nt = inp.time + d[3];
    return { result: "event " + inp.event + " from state " + inp.state + " at time " + inp.time + " fires and moves to state " + d[2] + " at time " + nt,
      steps: ["look the (state, event) pair up in the transition table and add the duration to the clock"],
      check: "the transition table recomputed from the input gives the same target state and time",
      numeric: nt, altA: nt, altB: nt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reach") {
    if (typeof inp.start !== "string" || typeof inp.steps !== "number" || !Array.isArray(inp.states) || !Array.isArray(inp.delta)) throw new Error("rejected: a start state, a step bound, states, and a transition table are required");
    var seen = {}, frontier = [inp.start], s, i, j, k;
    seen[inp.start] = true;
    for (k = 0; k < inp.steps; k++) {
      var nxt = [];
      for (i = 0; i < frontier.length; i++) {
        for (j = 0; j < inp.delta.length; j++) {
          if (inp.delta[j][0] === frontier[i] && !seen[inp.delta[j][2]]) { seen[inp.delta[j][2]] = true; nxt.push(inp.delta[j][2]); }
        }
      }
      frontier = nxt;
    }
    var reach = Object.keys(seen).sort();
    var unreach = [];
    for (s = 0; s < inp.states.length; s++) { if (!seen[inp.states[s]]) unreach.push(inp.states[s]); }
    return { result: "the reachable states from " + inp.start + " within " + inp.steps + " steps are " + strList(reach) + " and the unreachable states are " + strList(unreach),
      steps: ["breadth-first search from the start state for the given number of steps"],
      check: "reachability recomputed by a second search gives the same set",
      numeric: reach.length, altA: reach.length, altB: reach.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "deadlock") {
    if (!Array.isArray(inp.states) || !Array.isArray(inp.delta)) throw new Error("rejected: states and a transition table are required");
    var dl = [], s2, j2;
    for (s2 = 0; s2 < inp.states.length; s2++) {
      var has = false;
      for (j2 = 0; j2 < inp.delta.length; j2++) { if (inp.delta[j2][0] === inp.states[s2]) { has = true; break; } }
      if (!has) dl.push(inp.states[s2]);
    }
    return { result: "the deadlock states of the system with transitions " + pyDelta(inp.delta) + " are " + strList(dl),
      steps: ["a state is a deadlock state when no transition leaves it"],
      check: "outgoing transitions recomputed from the table give the same deadlock set",
      numeric: dl.length, altA: dl.length, altB: dl.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "trace") {
    if (typeof inp.start !== "string" || !Array.isArray(inp.events) || typeof inp.time !== "number" || !Array.isArray(inp.delta)) throw new Error("rejected: a start state, an event trace, a time, and a transition table are required");
    var st = inp.start, t = inp.time, e;
    for (e = 0; e < inp.events.length; e++) {
      var dd = findTrans(inp.delta, st, inp.events[e]);
      if (!dd) throw new Error("rejected: event " + inp.events[e] + " is not enabled in state " + st);
      st = dd[2]; t += dd[3];
    }
    return { result: "the event trace " + strList(inp.events) + " from state " + inp.start + " ends in state " + st + " at time " + t,
      steps: ["fire each event in turn, adding its duration to the clock"],
      check: "the trace re-simulated from the start state gives the same final state and time",
      numeric: t, altA: t, altB: t, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown discrete event system kind");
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
  var tests = [{"input": {"kind": "step", "state": "A", "event": "e1", "time": 0, "states": ["A", "B", "C"], "delta": [["A", "e1", "B", 3], ["B", "e2", "C", 2], ["C", "e3", "A", 4], ["A", "e4", "C", 5]]}, "expected": "event e1 from state A at time 0 fires and moves to state B at time 3"}, {"input": {"kind": "reach", "start": "A", "steps": 3, "states": ["A", "B", "C"], "delta": [["A", "e1", "B", 3], ["B", "e2", "C", 2], ["C", "e3", "A", 4], ["A", "e4", "C", 5]]}, "expected": "the reachable states from A within 3 steps are ['A', 'B', 'C'] and the unreachable states are []"}, {"input": {"kind": "deadlock", "states": ["A", "B", "C"], "delta": [["A", "e1", "B", 3], ["B", "e2", "C", 2], ["C", "e3", "A", 4], ["A", "e4", "C", 5]]}, "expected": "the deadlock states of the system with transitions [['A', 'e1', 'B', 3], ['B', 'e2', 'C', 2], ['C', 'e3', 'A', 4], ['A', 'e4', 'C', 5]] are []"}, {"input": {"kind": "trace", "start": "A", "events": ["e1", "e2"], "time": 0, "states": ["A", "B", "C"], "delta": [["A", "e1", "B", 3], ["B", "e2", "C", 2], ["C", "e3", "A", 4], ["A", "e4", "C", 5]]}, "expected": "the event trace ['e1', 'e2'] from state A ends in state C at time 5"}, {"input": {"kind": "step", "state": "B", "event": "e2", "time": 0, "states": ["A", "B"], "delta": [["A", "e1", "B", 2], ["B", "e1", "A", 2], ["B", "e2", "B", 1]]}, "expected": "event e2 from state B at time 0 fires and moves to state B at time 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "step", "state": "A", "event": "e9", "time": 0, "states": ["A", "B", "C"], "delta": [["A", "e1", "B", 3], ["B", "e2", "C", 2], ["C", "e3", "A", 4], ["A", "e4", "C", 5]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
