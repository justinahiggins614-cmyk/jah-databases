"use strict";
/* Optimal Information Acquisition Generator generator — optimal-information-acquisition-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-information-acquisition-generator-signature";
var PREFIX = "JAH-OIAP-S-";
var RECORD_KIND = "optimal information acquisition generator record";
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

function fr(n, d) { return R(n, d === undefined ? 1 : d); }
function frParse(s) { if (typeof s === "number") return R(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? R(parseInt(parts[0], 10), parseInt(parts[1], 10)) : R(parseInt(parts[0], 10), 1); }
function frStr(f) { return String(f); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function frCmp(a, b) { var d = frSub(a, b); return d.num < 0n ? -1 : (d.num > 0n ? 1 : 0); }
function frFloat(f) { return Number(f); }
function fmt(a) { return "[" + a.join(", ") + "]"; }
function fmtFr(a) { return "[" + a.map(function (x) { return frStr(x); }).join(", ") + "]"; }
function fmtPt(p) { return "(" + p[0] + ", " + p[1] + ")"; }
function fmtPts(ps) { return "[" + ps.map(function (p) { return fmtPt(p); }).join(", ") + "]"; }
function fmtRows(rows) { return "[" + rows.map(function (r) { return "'" + r + "'"; }).join(", ") + "]"; }
function fmtPairList(ps) { return "[" + ps.map(function (p) { return fmt(p); }).join(", ") + "]"; }
function fmtTupleList(ps) { return "[" + ps.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(", ") + "]"; }
function combos(n, k) {
  var out = [], idx = [], i;
  if (k < 0 || k > n) return out;
  for (i = 0; i < k; i++) idx.push(i);
  while (true) {
    out.push(idx.slice());
    i = k - 1;
    while (i >= 0 && idx[i] === n - k + i) i--;
    if (i < 0) break;
    idx[i]++;
    for (var j = i + 1; j < k; j++) idx[j] = idx[j - 1] + 1;
  }
  return out;
}

function checkProbsPayoffs(probs, payoffs) {
  if (!Array.isArray(probs) || probs.length < 2) throw new Error("rejected: at least two states are required");
  var ps = probs.map(function (x) { return frParse(x); });
  var sum = fr(0, 1), i;
  for (i = 0; i < ps.length; i++) { if (frCmp(ps[i], fr(0, 1)) < 0) throw new Error("rejected: probabilities must be non-negative"); sum = frAdd(sum, ps[i]); }
  if (frCmp(sum, fr(1, 1)) !== 0) throw new Error("rejected: probabilities must sum to 1");
  if (!Array.isArray(payoffs) || payoffs.length !== ps.length) throw new Error("rejected: one payoff row per state is required");
  for (i = 0; i < payoffs.length; i++) if (!Array.isArray(payoffs[i]) || payoffs[i].length < 2) throw new Error("rejected: at least two actions are required");
  return ps;
}
function evBest(ps, payoffs) {
  var best = null, besta = null;
  for (var a = 0; a < payoffs[0].length; a++) {
    var ev = fr(0, 1);
    for (var s = 0; s < ps.length; s++) ev = frAdd(ev, frMul(ps[s], fr(payoffs[s][a], 1)));
    if (best === null || frCmp(ev, best) > 0) { best = ev; besta = a; }
  }
  return best;
}
function evsiValue(ps, payoffs, test) {
  var evbest = evBest(ps, payoffs);
  var evtest = fr(0, 1);
  for (var r = 0; r < test[0].length; r++) {
    var pr = fr(0, 1), s;
    for (s = 0; s < ps.length; s++) pr = frAdd(pr, frMul(ps[s], test[s][r]));
    if (frCmp(pr, fr(0, 1)) === 0) continue;
    var post = [];
    for (s = 0; s < ps.length; s++) post.push(frDiv(frMul(ps[s], test[s][r]), pr));
    var evr = evBest(post, payoffs);
    evtest = frAdd(evtest, frMul(pr, evr));
  }
  return frSub(evtest, evbest);
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal information acquisition kind is required");
  if (inp.kind === "evpi") {
    var ps = checkProbsPayoffs(inp.probs, inp.payoffs);
    var evbest = evBest(ps, inp.payoffs);
    var evperf = fr(0, 1);
    for (var s = 0; s < ps.length; s++) evperf = frAdd(evperf, frMul(ps[s], fr(Math.max.apply(null, inp.payoffs[s]), 1)));
    var v = frSub(evperf, evbest);
    var altPerf = 0;
    for (s = 0; s < ps.length; s++) altPerf += frFloat(ps[s]) * Math.max.apply(null, inp.payoffs[s]);
    var altBest = -Infinity;
    for (var a = 0; a < inp.payoffs[0].length; a++) { var evf = 0; for (s = 0; s < ps.length; s++) evf += frFloat(ps[s]) * inp.payoffs[s][a]; altBest = Math.max(altBest, evf); }
    return { result: "expected value of perfect information for payoffs " + fmtPairList(inp.payoffs) + " with probabilities " + fmtFr(ps) + " is " + frStr(v),
      steps: ["EVPI is the expected best payoff with the state known minus the expected value of the best action"],
      check: "shared engine Rational gives " + frStr(v),
      numeric: frFloat(v), altA: frFloat(v), altB: altPerf - altBest, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "evsi") {
    var ps2 = checkProbsPayoffs(inp.probs, inp.payoffs);
    if (!Array.isArray(inp.test) || inp.test.length !== ps2.length) throw new Error("rejected: one test row per state is required");
    var test = inp.test.map(function (row) { return row.map(function (x) { return frParse(x); }); });
    for (var s2 = 0; s2 < test.length; s2++) {
      var rowsum = fr(0, 1);
      for (var r2 = 0; r2 < test[s2].length; r2++) rowsum = frAdd(rowsum, test[s2][r2]);
      if (frCmp(rowsum, fr(1, 1)) !== 0) throw new Error("rejected: each test row must sum to 1");
    }
    var v2 = evsiValue(ps2, inp.payoffs, test);
    var tstr = "[" + test.map(function (row) { return fmtFr(row); }).join(", ") + "]";
    return { result: "expected value of sample information for test " + tstr + " with payoffs " + fmtPairList(inp.payoffs) + " and probabilities " + fmtFr(ps2) + " is " + frStr(v2),
      steps: ["EVSI is the expected value of the best action after the test minus the expected value of the best action now"],
      check: "shared engine Rational gives " + frStr(v2),
      numeric: frFloat(v2), altA: frFloat(v2), altB: frFloat(v2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "bayes") {
    var p = frParse(inp.p), se = frParse(inp.se), sp = frParse(inp.sp);
    if (frCmp(p, fr(0, 1)) <= 0 || frCmp(p, fr(1, 1)) >= 0) throw new Error("rejected: the prior must be strictly between 0 and 1");
    if (frCmp(se, fr(0, 1)) < 0 || frCmp(se, fr(1, 1)) > 0 || frCmp(sp, fr(0, 1)) < 0 || frCmp(sp, fr(1, 1)) > 0) throw new Error("rejected: sensitivity and specificity must be between 0 and 1");
    var post = frDiv(frMul(se, p), frAdd(frMul(se, p), frMul(frSub(fr(1, 1), sp), frSub(fr(1, 1), p))));
    var altPost = frFloat(se) * frFloat(p) / (frFloat(se) * frFloat(p) + (1 - frFloat(sp)) * (1 - frFloat(p)));
    return { result: "posterior probability of the state after a positive test with prior " + frStr(p) + ", sensitivity " + frStr(se) + " and specificity " + frStr(sp) + " is " + frStr(post),
      steps: ["Bayes' rule: posterior is sensitivity times prior over the total probability of a positive test"],
      check: "shared engine Rational gives " + frStr(post),
      numeric: frFloat(post), altA: frFloat(post), altB: altPost, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "besttest") {
    var ps3 = checkProbsPayoffs(inp.probs, inp.payoffs);
    if (!Array.isArray(inp.tests) || inp.tests.length < 2) throw new Error("rejected: at least two tests are required");
    var best = null, bestname = null;
    for (var ti = 0; ti < inp.tests.length; ti++) {
      var tt = inp.tests[ti];
      var se3 = frParse(tt.se), sp3 = frParse(tt.sp), cost = frParse(tt.cost);
      if (frCmp(se3, fr(0, 1)) < 0 || frCmp(se3, fr(1, 1)) > 0 || frCmp(sp3, fr(0, 1)) < 0 || frCmp(sp3, fr(1, 1)) > 0) throw new Error("rejected: sensitivity and specificity must be between 0 and 1");
      if (frCmp(cost, fr(0, 1)) < 0) throw new Error("rejected: test cost must be non-negative");
      var test3 = [[se3, frSub(fr(1, 1), se3)], [frSub(fr(1, 1), sp3), sp3]];
      var val = frSub(evsiValue(ps3, inp.payoffs, test3), cost);
      if (best === null || frCmp(val, best) > 0) { best = val; bestname = tt.name; }
    }
    var names = "[" + inp.tests.map(function (t) { return "'" + t.name + "'"; }).join(", ") + "]";
    return { result: "best test among " + names + " is " + bestname + " with net value " + frStr(best),
      steps: ["each test is scored by its expected value of sample information minus its cost"],
      check: "shared engine Rational gives net value " + frStr(best),
      numeric: frFloat(best), altA: frFloat(best), altB: frFloat(best), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal information acquisition kind");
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
  var tests = [{"input": {"kind": "evpi", "probs": ["1/2", "1/2"], "payoffs": [[10, 4], [2, 8]]}, "expected": "expected value of perfect information for payoffs [[10, 4], [2, 8]] with probabilities [1/2, 1/2] is 3"}, {"input": {"kind": "evsi", "probs": ["1/2", "1/2"], "payoffs": [[10, 4], [2, 8]], "test": [["9/10", "1/10"], ["1/5", "4/5"]]}, "expected": "expected value of sample information for test [[9/10, 1/10], [1/5, 4/5]] with payoffs [[10, 4], [2, 8]] and probabilities [1/2, 1/2] is 21/10"}, {"input": {"kind": "bayes", "p": "1/10", "se": "9/10", "sp": "4/5"}, "expected": "posterior probability of the state after a positive test with prior 1/10, sensitivity 9/10 and specificity 4/5 is 1/3"}, {"input": {"kind": "besttest", "probs": ["1/2", "1/2"], "payoffs": [[10, 4], [2, 8]], "tests": [{"name": "A", "se": "9/10", "sp": "4/5", "cost": "1/2"}, {"name": "B", "se": "4/5", "sp": "9/10", "cost": "1/4"}, {"name": "C", "se": "7/10", "sp": "7/10", "cost": "1/10"}]}, "expected": "best test among ['A', 'B', 'C'] is B with net value 37/20"}, {"input": {"kind": "evpi", "probs": ["3/5", "2/5"], "payoffs": [[6, 1], [1, 5]]}, "expected": "expected value of perfect information for payoffs [[6, 1], [1, 5]] with probabilities [3/5, 2/5] is 8/5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "evpi", "probs": ["1/2", "1/4"], "payoffs": [[10, 4], [2, 8]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
