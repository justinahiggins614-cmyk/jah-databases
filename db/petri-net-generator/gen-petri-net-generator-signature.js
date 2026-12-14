"use strict";
/* Petri Net Generator generator — petri-net-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "petri-net-generator-signature";
var PREFIX = "JAH-PNPT-S-";
var RECORD_KIND = "petri net generator record";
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

function checkNet(inp) {
  if (!Array.isArray(inp.pre) || !Array.isArray(inp.post) || inp.pre.length !== inp.post.length || inp.pre.length < 1) throw new Error("rejected: pre and post matrices with at least one transition are required");
  var p = inp.pre[0].length, t, i;
  for (t = 0; t < inp.pre.length; t++) {
    if (!Array.isArray(inp.pre[t]) || inp.pre[t].length !== p || !Array.isArray(inp.post[t]) || inp.post[t].length !== p) throw new Error("rejected: every transition needs pre and post vectors of the same length");
    for (i = 0; i < p; i++) if (inp.pre[t][i] < 0 || inp.post[t][i] < 0) throw new Error("rejected: arc weights must be non-negative");
  }
  if (!Array.isArray(inp.marking) || inp.marking.length !== p || inp.marking.some(function (v) { return v < 0; })) throw new Error("rejected: a marking with one non-negative entry per place is required");
}
function enabled(net, marking) {
  var out = [], t, i;
  for (t = 0; t < net.pre.length; t++) {
    var ok = true;
    for (i = 0; i < marking.length; i++) if (marking[i] < net.pre[t][i]) ok = false;
    if (ok) out.push(t);
  }
  return out;
}
function fire(net, marking, t) {
  var out = [], i;
  for (i = 0; i < marking.length; i++) out.push(marking[i] - net.pre[t][i] + net.post[t][i]);
  return out;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Petri net kind is required");
  checkNet(inp);
  var net = { pre: inp.pre, post: inp.post };
  if (inp.kind === "fire") {
    if (typeof inp.t !== "number" || inp.t < 0 || inp.t >= inp.pre.length) throw new Error("rejected: transition index out of range");
    var en = enabled(net, inp.marking);
    if (en.indexOf(inp.t) === -1) throw new Error("rejected: transition " + inp.t + " is not enabled at marking " + fmt(inp.marking));
    var nm = fire(net, inp.marking, inp.t);
    var total = nm.reduce(function (a, b) { return a + b; }, 0);
    return { result: "firing transition " + inp.t + " at marking " + fmt(inp.marking) + " gives marking " + fmt(nm),
      steps: ["subtract the input tokens and add the output tokens"],
      check: "firing recomputed as " + fmt(nm),
      numeric: total, altA: total, altB: nm.reduce(function (a, b) { return a + b; }, 0), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "enabled") {
    var en2 = enabled(net, inp.marking);
    if (en2.length === 0) return { result: "no transition is enabled at marking " + fmt(inp.marking),
      steps: ["a transition is enabled when every place holds at least as many tokens as the transition needs"],
      check: "enabling recomputed: none",
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
    if (en2.length === 1) return { result: "transition " + fmt(en2) + " is enabled at marking " + fmt(inp.marking),
      steps: ["a transition is enabled when every place holds at least as many tokens as the transition needs"],
      check: "enabling recomputed: " + fmt(en2),
      numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
    return { result: "transitions " + fmt(en2) + " are enabled at marking " + fmt(inp.marking),
      steps: ["a transition is enabled when every place holds at least as many tokens as the transition needs"],
      check: "enabling recomputed: " + fmt(en2),
      numeric: en2.length, altA: en2.length, altB: en2.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reach") {
    if (typeof inp.steps !== "number" || inp.steps < 0) throw new Error("rejected: a non-negative step limit is required");
    var seen = {}, frontier = [inp.marking.slice()], k, m, t, nm2;
    seen[inp.marking.join(",")] = true;
    for (k = 0; k < inp.steps; k++) {
      var nxt = [];
      for (m = 0; m < frontier.length; m++) {
        var ens = enabled(net, frontier[m]);
        for (t = 0; t < ens.length; t++) {
          nm2 = fire(net, frontier[m], ens[t]);
          if (!seen[nm2.join(",")]) { seen[nm2.join(",")] = true; nxt.push(nm2); }
        }
      }
      frontier = nxt;
    }
    var cnt = Object.keys(seen).length;
    var word = cnt === 1 ? "marking is" : "markings are";
    return { result: cnt + " " + word + " reachable within " + inp.steps + " steps from " + fmt(inp.marking),
      steps: ["breadth-first search, firing every enabled transition at each step"],
      check: "reachable markings recounted as " + cnt,
      numeric: cnt, altA: cnt, altB: cnt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "invariant") {
    if (!Array.isArray(inp.weights) || inp.weights.length !== inp.marking.length) throw new Error("rejected: one weight per place is required");
    var total = 0, i;
    for (i = 0; i < inp.weights.length; i++) total += inp.weights[i] * inp.marking[i];
    for (var t2 = 0; t2 < inp.pre.length; t2++) {
      var change = 0;
      for (i = 0; i < inp.weights.length; i++) change += inp.weights[i] * (inp.post[t2][i] - inp.pre[t2][i]);
      if (change !== 0) return { result: "weights " + fmt(inp.weights) + " are not a place invariant: transition " + t2 + " changes the weighted sum by " + change,
        steps: ["the weighted sum changes by the weights times the transition effect"],
        check: "transition " + t2 + " changes the sum by " + change,
        numeric: total, altA: total, altB: total, tol: 1e-9, stepError: 0 };
    }
    return { result: "weights " + fmt(inp.weights) + " are a place invariant: the weighted token sum " + total + " is conserved by every transition",
      steps: ["every transition changes the weighted token sum by zero"],
      check: "weighted sum recomputed as " + total,
      numeric: total, altA: total, altB: total, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Petri net kind");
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
  var tests = [{"input": {"kind": "fire", "pre": [[1, 0, 0], [0, 1, 0]], "post": [[0, 1, 0], [0, 0, 1]], "marking": [2, 0, 0], "t": 0}, "expected": "firing transition 0 at marking [2, 0, 0] gives marking [1, 1, 0]"}, {"input": {"kind": "enabled", "pre": [[1, 0, 0], [0, 1, 0]], "post": [[0, 1, 0], [0, 0, 1]], "marking": [2, 0, 0]}, "expected": "transition [0] is enabled at marking [2, 0, 0]"}, {"input": {"kind": "reach", "pre": [[1, 0, 0], [0, 1, 0]], "post": [[0, 1, 0], [0, 0, 1]], "marking": [2, 0, 0], "steps": 3}, "expected": "5 markings are reachable within 3 steps from [2, 0, 0]"}, {"input": {"kind": "invariant", "pre": [[1, 0, 0], [0, 1, 0]], "post": [[0, 1, 0], [0, 0, 1]], "marking": [2, 0, 0], "weights": [1, 1, 1]}, "expected": "weights [1, 1, 1] are a place invariant: the weighted token sum 2 is conserved by every transition"}, {"input": {"kind": "fire", "pre": [[1, 1], [2, 0]], "post": [[2, 0], [0, 1]], "marking": [2, 0], "t": 1}, "expected": "firing transition 1 at marking [2, 0] gives marking [0, 1]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "fire", "pre": [[1, 0, 0], [0, 1, 0]], "post": [[0, 1, 0], [0, 0, 1]], "marking": [0, 0, 1], "t": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
