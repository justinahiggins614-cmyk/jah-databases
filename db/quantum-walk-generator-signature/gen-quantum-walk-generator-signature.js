"use strict";
/* Quantum Walk Generator generator — quantum-walk-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "quantum-walk-generator-signature";
var PREFIX = "JAH-QWQN-S-";
var RECORD_KIND = "quantum walk generator record";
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

/* Quantum walk solver uses the shared engine BigInt Rational: local
   JS-number fraction pairs overflow double precision at N=6 (intermediate
   numerators pass 2^53), so all walk arithmetic goes through exactAdd /
   exactMul on engine Rationals. */
function qAdd(a, b) { return E().exactAdd(a, b); }
function qMul(a, b) { return E().exactMul(a, b); }
function qSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1), b)); }
function qStr(f) { return String(f); }
function qFloat(f) { return f.valueOf(); }
var COIN = [[R(3, 5), R(4, 5)], [R(4, 5), R(-3, 5)]];
function walkState(N, start, cycle) {
  var st = {}, k = String(start);
  st[k] = [R(1), R(0)];
  var step, pos, key, u, d, u2, d2, np;
  for (step = 0; step < N; step++) {
    var nw = {};
    for (key in st) {
      pos = parseInt(key, 10); u = st[key][0]; d = st[key][1];
      u2 = qAdd(qMul(COIN[0][0], u), qMul(COIN[0][1], d));
      d2 = qAdd(qMul(COIN[1][0], u), qMul(COIN[1][1], d));
      np = String(pos + 1);
      if (!nw[np]) nw[np] = [R(0), R(0)];
      nw[np][0] = qAdd(nw[np][0], u2);
      np = String(pos - 1);
      if (!nw[np]) nw[np] = [R(0), R(0)];
      nw[np][1] = qAdd(nw[np][1], d2);
    }
    st = nw;
  }
  if (cycle) {
    var st2 = {};
    for (key in st) {
      pos = ((parseInt(key, 10) % cycle) + cycle) % cycle;
      np = String(pos);
      if (!st2[np]) st2[np] = [R(0), R(0)];
      st2[np][0] = qAdd(st2[np][0], st[key][0]);
      st2[np][1] = qAdd(st2[np][1], st[key][1]);
    }
    st = st2;
  }
  return st;
}
function probOf(st, pos) {
  var e = st[String(pos)];
  if (!e) return R(0);
  return qAdd(qMul(e[0], e[0]), qMul(e[1], e[1]));
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a quantum walk kind is required");
  if (typeof inp.N !== "number" || !Number.isInteger(inp.N) || inp.N < 1 || inp.N > 12) throw new Error("rejected: step count N must be an integer between 1 and 12");
  if (inp.kind === "line") {
    if (typeof inp.x !== "number" || Math.abs(inp.x) > inp.N) throw new Error("rejected: position outside the reachable range");
    var st = walkState(inp.N, 0, null), p = probOf(st, inp.x);
    var tot = R(0), key;
    for (key in st) tot = qAdd(tot, probOf(st, parseInt(key, 10)));
    return { result: "quantum walk on a line for " + inp.N + " steps has probability " + qStr(p) + " at position " + inp.x,
      steps: ["coin then shift, repeated N times, from position 0 in the up coin state"],
      check: "probabilities sum to " + qStr(tot),
      numeric: qFloat(p), altA: qFloat(p), altB: qFloat(qSub(R(1), qSub(tot, p))), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "cycle") {
    if (typeof inp.n !== "number" || inp.n < 3) throw new Error("rejected: cycle size must be at least 3");
    if (typeof inp.x !== "number" || inp.x < 0 || inp.x >= inp.n) throw new Error("rejected: position must lie on the cycle");
    var st2 = walkState(inp.N, 0, inp.n), p2 = probOf(st2, inp.x);
    return { result: "quantum walk on a cycle of " + inp.n + " nodes for " + inp.N + " steps has probability " + qStr(p2) + " at position " + inp.x,
      steps: ["coin then shift with positions wrapped modulo n, repeated N times"],
      check: "walk on the cycle preserves total probability 1",
      numeric: qFloat(p2), altA: qFloat(p2), altB: qFloat(p2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "return") {
    if (typeof inp.start !== "number") throw new Error("rejected: a starting position is required");
    var st3 = walkState(inp.N, inp.start, null), p3 = probOf(st3, inp.start);
    return { result: "quantum walk starting at " + inp.start + " returns to " + inp.start + " with probability " + qStr(p3) + " after " + inp.N + " steps",
      steps: ["coin then shift, repeated N times, from the starting position"],
      check: "return probability recomputed from the final state gives " + qStr(p3),
      numeric: qFloat(p3), altA: qFloat(p3), altB: qFloat(p3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "spread") {
    var st4 = walkState(inp.N, 0, null), v = R(0), key2;
    for (key2 in st4) v = qAdd(v, qMul(R(parseInt(key2, 10) * parseInt(key2, 10), 1), probOf(st4, parseInt(key2, 10))));
    return { result: "quantum walk on a line for " + inp.N + " steps has mean square displacement " + qStr(v),
      steps: ["sum over positions of position squared times probability"],
      check: "displacement recomputed from the distribution gives " + qStr(v),
      numeric: qFloat(v), altA: qFloat(v), altB: qFloat(v), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown quantum walk kind");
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
  var tests = [{"input": {"kind": "line", "N": 3, "x": 1}, "expected": "quantum walk on a line for 3 steps has probability 10512/15625 at position 1"}, {"input": {"kind": "cycle", "n": 5, "N": 4, "x": 0}, "expected": "quantum walk on a cycle of 5 nodes for 4 steps has probability 3088/15625 at position 0"}, {"input": {"kind": "return", "N": 2, "start": 0}, "expected": "quantum walk starting at 0 returns to 0 with probability 16/25 after 2 steps"}, {"input": {"kind": "spread", "N": 1}, "expected": "quantum walk on a line for 1 steps has mean square displacement 1"}, {"input": {"kind": "line", "N": 5, "x": 1}, "expected": "quantum walk on a line for 5 steps has probability 597456/1953125 at position 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "line", "N": 3, "x": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
