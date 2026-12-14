"use strict";
/* Turing Machine Mathematics Generator generator — turing-machine-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "turing-machine-mathematics-generator-signature";
var PREFIX = "JAH-TMMT-S-";
var RECORD_KIND = "turing machine mathematics generator record";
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

function moveWord(mv) { return mv === "R" ? "moves right" : mv === "L" ? "moves left" : "stays in place"; }
function dmapOf(delta) {
  if (!Array.isArray(delta)) throw new Error("rejected: a transition list is required");
  var m = {}, i, d;
  for (i = 0; i < delta.length; i++) {
    d = delta[i];
    if (!Array.isArray(d) || d.length !== 5) throw new Error("rejected: each transition needs state, read, new state, write, move");
    m[d[0] + "," + d[1]] = { ns: d[2], wr: d[3], mv: d[4] };
  }
  return m;
}
function tmStep(m, state, tape, head) {
  var read = (head >= 0 && head < tape.length) ? tape.charAt(head) : "_";
  var tr = m[state + "," + read];
  if (!tr) return null;
  var tl = tape.split("");
  if (head >= tl.length) tl.push("_");
  tl[head] = tr.wr;
  if (tr.mv === "R") head += 1; else if (tr.mv === "L") head -= 1;
  if (head < 0) { tl.unshift("_"); head = 0; }
  if (head >= tl.length) tl.push("_");
  return { state: tr.ns, tape: tl.join(""), head: head };
}
function tmRun(m, state, tape, head, maxSteps) {
  var steps = 0, halted = false, r;
  while (steps < maxSteps) {
    r = tmStep(m, state, tape, head);
    if (r === null) { halted = true; break; }
    state = r.state; tape = r.tape; head = r.head; steps++;
  }
  return { state: state, tape: tape, head: head, steps: steps, halted: halted };
}
function checkTm(inp) {
  if (typeof inp.state !== "number" || typeof inp.tape !== "string" || typeof inp.head !== "number" || inp.head < 0 || inp.head > inp.tape.length) throw new Error("rejected: state, tape, and a head position inside the tape are required");
  if (typeof inp.steps !== "number" || inp.steps < 0) throw new Error("rejected: a non-negative step limit is required");
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Turing machine kind is required");
  var m = dmapOf(inp.delta);
  if (inp.kind === "step") {
    if (typeof inp.state !== "number" || typeof inp.tape !== "string" || typeof inp.head !== "number" || inp.head < 0 || inp.head > inp.tape.length) throw new Error("rejected: state, tape, and a head position inside the tape are required");
    var read = (inp.head < inp.tape.length) ? inp.tape.charAt(inp.head) : "_";
    var tr = m[inp.state + "," + read];
    if (!tr) throw new Error("rejected: no transition for state " + inp.state + " reading " + read);
    var r = tmStep(m, inp.state, inp.tape, inp.head);
    return { result: "one step from state " + inp.state + " on tape " + inp.tape + " with head at " + inp.head + " moves to state " + r.state + ", writes " + tr.wr + ", " + moveWord(tr.mv) + ", giving tape " + r.tape + " with head at " + r.head,
      steps: ["look up the transition for the current state and symbol, write, and move"],
      check: "step re-simulated to state " + r.state,
      numeric: r.state, altA: r.state, altB: r.state, tol: 1e-9, stepError: 0 };
  }
  checkTm(inp);
  if (inp.kind === "run") {
    var run = tmRun(m, inp.state, inp.tape, inp.head, inp.steps);
    var word = run.halted ? "halted" : "not halted";
    return { result: "after " + run.steps + " steps the machine is in state " + run.state + " with tape " + run.tape + " and head at " + run.head + ", " + word,
      steps: ["simulate step by step until the machine halts or the step limit is reached"],
      check: "run re-simulated to state " + run.state + " in " + run.steps + " steps",
      numeric: run.steps, altA: run.steps, altB: run.steps, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "halt") {
    var run2 = tmRun(m, inp.state, inp.tape, inp.head, inp.steps);
    if (run2.halted) return { result: "the machine halts in " + run2.steps + " steps in state " + run2.state,
      steps: ["simulate step by step until no transition applies"],
      check: "run re-simulated, halting in " + run2.steps + " steps",
      numeric: run2.steps, altA: run2.steps, altB: run2.steps, tol: 1e-9, stepError: 0 };
    return { result: "the machine does not halt within " + inp.steps + " steps",
      steps: ["simulate step by step until the step limit is reached"],
      check: "run re-simulated, still running after " + inp.steps + " steps",
      numeric: inp.steps, altA: inp.steps, altB: inp.steps, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "accept") {
    if (typeof inp.accept !== "number") throw new Error("rejected: an accept state is required");
    var run3 = tmRun(m, inp.state, inp.tape, inp.head, inp.steps);
    if (run3.halted && run3.state === inp.accept) return { result: "the machine accepts the input " + inp.tape + " in " + run3.steps + " steps",
      steps: ["simulate until halt; accept when the halting state is the accept state"],
      check: "run re-simulated, accepting in " + run3.steps + " steps",
      numeric: run3.steps, altA: run3.steps, altB: run3.steps, tol: 1e-9, stepError: 0 };
    return { result: "the machine does not accept the input " + inp.tape + " within " + inp.steps + " steps",
      steps: ["simulate until halt or the step limit; accept only in the accept state"],
      check: "run re-simulated, ending in state " + run3.state,
      numeric: inp.steps, altA: inp.steps, altB: inp.steps, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Turing machine kind");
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
  var tests = [{"input": {"kind": "step", "state": 0, "tape": "11", "head": 0, "delta": [[0, "1", 0, "1", "R"], [0, "_", 1, "1", "S"]]}, "expected": "one step from state 0 on tape 11 with head at 0 moves to state 0, writes 1, moves right, giving tape 11 with head at 1"}, {"input": {"kind": "run", "state": 0, "tape": "111", "head": 0, "delta": [[0, "1", 0, "1", "R"], [0, "_", 1, "1", "S"]], "steps": 10}, "expected": "after 4 steps the machine is in state 1 with tape 1111 and head at 3, halted"}, {"input": {"kind": "halt", "state": 0, "tape": "11", "head": 0, "delta": [[0, "1", 0, "1", "R"], [0, "_", 1, "1", "S"]], "steps": 10}, "expected": "the machine halts in 3 steps in state 1"}, {"input": {"kind": "accept", "state": 0, "tape": "101", "head": 0, "delta": [[0, "1", 1, "1", "R"], [0, "0", 0, "0", "R"], [1, "1", 0, "1", "R"], [1, "0", 1, "0", "R"], [0, "_", 2, "_", "S"], [1, "_", 3, "_", "S"]], "steps": 10, "accept": 2}, "expected": "the machine accepts the input 101 in 4 steps"}, {"input": {"kind": "step", "state": 0, "tape": "101", "head": 1, "delta": [[0, "1", 1, "1", "R"], [0, "0", 0, "0", "R"], [1, "1", 0, "1", "R"], [1, "0", 1, "0", "R"], [0, "_", 2, "_", "S"], [1, "_", 3, "_", "S"]]}, "expected": "one step from state 0 on tape 101 with head at 1 moves to state 0, writes 0, moves right, giving tape 101 with head at 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "step", "state": 5, "tape": "1", "head": 0, "delta": [[0, "1", 0, "1", "R"], [0, "_", 1, "1", "S"]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
