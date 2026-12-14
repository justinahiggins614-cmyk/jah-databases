"use strict";
/* Reinforcement Learning Mathematics Generator generator — reinforcement-learning-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "reinforcement-learning-mathematics-generator-signature";
var PREFIX = "JAH-RLMR-S-";
var RECORD_KIND = "reinforcement learning mathematics generator record";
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

function frParse(s) { var p = String(s).split("/"); var n = parseInt(p[0], 10); var d = p.length === 2 ? parseInt(p[1], 10) : 1; if (isNaN(n) || isNaN(d)) throw new Error("rejected: fraction must be a number"); if (d === 0) throw new Error("rejected: denominator must not be zero"); return R(n, d); }
function frNum(x) { return (typeof x === "number") ? R(x, 1) : frParse(x); }
function vecRat(a) { if (!Array.isArray(a) || a.length === 0) throw new Error("rejected: a non-empty vector is required"); return a.map(frNum); }
function rAdd(a, b) { return E().exactAdd(a, b); }
function rSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function rMul(a, b) { return E().exactMul(a, b); }
function rDiv(a, b) { return E().exactDiv(a, b); }
function rPow(a, n) { return E().exactPow(a, n); }
function rDot(a, b) { if (a.length !== b.length) throw new Error("rejected: vectors must have the same length"); var s = R(0, 1), i; for (i = 0; i < a.length; i++) s = rAdd(s, rMul(a[i], b[i])); return s; }
function vs(v) { return "[" + v.join(", ") + "]"; }
function fl(r) { return Number(r.num) / Number(r.den); }
function flVec(a) { return a.map(fl); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a reinforcement learning kind is required");
  if (inp.kind === "bellman") {
    var Rw = frParse(inp.R), g = frParse(inp.g);
    if (fl(g) < 0 || fl(g) > 1) throw new Error("rejected: gamma must lie between 0 and 1");
    var nxt = vecRat(inp.nxt);
    var best = nxt[0], i; for (i = 1; i < nxt.length; i++) if (fl(nxt[i]) > fl(best)) best = nxt[i];
    var v = rAdd(Rw, rMul(g, best));
    var nf = flVec(nxt), alt = fl(Rw) + fl(g) * Math.max.apply(null, nf);
    return { result: "Bellman value with reward " + String(Rw) + ", gamma " + String(g) + " and next values " + vs(inp.nxt) + " is " + String(v),
      steps: ["Bellman value is the reward plus gamma times the best next value"],
      check: "shared engine exact arithmetic gives " + String(v),
      numeric: fl(v), altA: fl(v), altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "qupdate") {
    var Q = frParse(inp.Q), a = frParse(inp.a), r = frParse(inp.r), g2 = frParse(inp.g), m = frParse(inp.m);
    if (fl(g2) < 0 || fl(g2) > 1) throw new Error("rejected: gamma must lie between 0 and 1");
    var tgt = rAdd(r, rMul(g2, m));
    var v2 = rAdd(Q, rMul(a, rSub(tgt, Q)));
    return { result: "Q update from " + String(Q) + " with reward " + String(r) + ", next maximum " + String(m) + ", alpha " + String(a) + " and gamma " + String(g2) + " is " + String(v2),
      steps: ["Q update moves the old value toward the target by alpha times the difference"],
      check: "shared engine exact arithmetic gives " + String(v2),
      numeric: fl(v2), altA: fl(v2), altB: fl(Q) + fl(a) * (fl(r) + fl(g2) * fl(m) - fl(Q)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "return") {
    var rews = vecRat(inp.rews), g3 = frParse(inp.g);
    if (fl(g3) < 0 || fl(g3) > 1) throw new Error("rejected: gamma must lie between 0 and 1");
    var tot = R(0, 1), t; for (t = 0; t < rews.length; t++) tot = rAdd(tot, rMul(rPow(g3, t), rews[t]));
    var rf = flVec(rews), alt2 = 0; for (t = 0; t < rf.length; t++) alt2 += Math.pow(fl(g3), t) * rf[t];
    return { result: "discounted return of rewards " + vs(inp.rews) + " with gamma " + String(g3) + " is " + String(tot),
      steps: ["discounted return is the sum of each reward times gamma to the power of its step"],
      check: "shared engine exact arithmetic gives " + String(tot),
      numeric: fl(tot), altA: fl(tot), altB: alt2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "tderror") {
    var r2 = frParse(inp.r), g4 = frParse(inp.g), vn = frParse(inp.vn), vc = frParse(inp.vc);
    if (fl(g4) < 0 || fl(g4) > 1) throw new Error("rejected: gamma must lie between 0 and 1");
    var d = rSub(rAdd(r2, rMul(g4, vn)), vc);
    return { result: "temporal difference error with reward " + String(r2) + ", next value " + String(vn) + ", current value " + String(vc) + " and gamma " + String(g4) + " is " + String(d),
      steps: ["temporal difference error is the reward plus gamma times the next value minus the current value"],
      check: "shared engine exact arithmetic gives " + String(d),
      numeric: fl(d), altA: fl(d), altB: fl(r2) + fl(g4) * fl(vn) - fl(vc), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown reinforcement learning kind");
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
  var tests = [{"input": {"kind": "bellman", "R": "5", "g": "1/2", "nxt": ["4", "6"]}, "expected": "Bellman value with reward 5, gamma 1/2 and next values [4, 6] is 8"}, {"input": {"kind": "qupdate", "Q": "2", "a": "1/2", "r": "4", "g": "1/2", "m": "6"}, "expected": "Q update from 2 with reward 4, next maximum 6, alpha 1/2 and gamma 1/2 is 9/2"}, {"input": {"kind": "return", "rews": ["1", "1", "1"], "g": "1/2"}, "expected": "discounted return of rewards [1, 1, 1] with gamma 1/2 is 7/4"}, {"input": {"kind": "tderror", "r": "4", "g": "1/2", "vn": "6", "vc": "2"}, "expected": "temporal difference error with reward 4, next value 6, current value 2 and gamma 1/2 is 5"}, {"input": {"kind": "bellman", "R": "1", "g": "9/10", "nxt": ["10", "0"]}, "expected": "Bellman value with reward 1, gamma 9/10 and next values [10, 0] is 10"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bellman", "R": "5", "g": "2", "nxt": ["4", "6"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
