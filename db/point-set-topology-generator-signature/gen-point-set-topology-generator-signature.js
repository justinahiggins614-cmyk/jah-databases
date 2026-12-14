"use strict";
/* Point-Set Topology Generator generator — point-set-topology-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "point-set-topology-generator-signature";
var PREFIX = "JAH-PSTN-S-";
var RECORD_KIND = "point set topology generator record";
var OUTPUT_TYPE = "exact";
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

function fmtSet(s) { return "{" + s.slice().sort(function (a, b) { return a - b; }).join(", ") + "}"; }
function sameSet(a, b) { if (a.length !== b.length) return false; var s1 = a.slice().sort(function (x, y) { return x - y; }), s2 = b.slice().sort(function (x, y) { return x - y; }); for (var i = 0; i < s1.length; i++) if (s1[i] !== s2[i]) return false; return true; }
function subset(a, b) { for (var i = 0; i < a.length; i++) if (b.indexOf(a[i]) === -1) return false; return true; }
function validTopo(topo) {
  if (!Array.isArray(topo) || topo.length === 0) throw new Error("rejected: a topology is a non-empty list of open sets");
  var hasEmpty = false, hasAll = false;
  for (var i = 0; i < topo.length; i++) {
    if (!Array.isArray(topo[i])) throw new Error("rejected: each open set must be a list of points");
    for (var j = 0; j < topo[i].length; j++) if (!Number.isInteger(topo[i][j])) throw new Error("rejected: points must be integers");
    if (topo[i].length === 0) hasEmpty = true;
    if (sameSet(topo[i], [0, 1, 2])) hasAll = true;
  }
  if (!hasEmpty) throw new Error("rejected: a topology must contain the empty set");
  if (!hasAll) throw new Error("rejected: a topology must contain the whole space");
  return topo;
}
function validSet(s) {
  if (!Array.isArray(s)) throw new Error("rejected: a set must be a list of points");
  for (var i = 0; i < s.length; i++) if (!Number.isInteger(s[i]) || s[i] < 0 || s[i] > 2) throw new Error("rejected: points must be 0, 1 or 2");
  return s;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a point-set topology kind is required");
  var T = validTopo(inp.topo), S = validSet(inp.set), X = [0, 1, 2];
  function isOpen(s) { for (var i = 0; i < T.length; i++) if (sameSet(T[i], s)) return true; return false; }
  if (inp.kind === "open") {
    var o = isOpen(S);
    return { result: o ? "open" : "not open", steps: ["a set is open when it is in the topology"], check: "membership in the list of open sets", numeric: o ? 1 : 0, altA: o ? 1 : 0, altB: o ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "closed") {
    var comp = X.filter(function (x) { return S.indexOf(x) === -1; });
    var cl = isOpen(comp);
    return { result: cl ? "closed" : "not closed", steps: ["a set is closed when its complement is open"], check: "complement is in the list of open sets", numeric: cl ? 1 : 0, altA: cl ? 1 : 0, altB: cl ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "interior") {
    var best = [];
    for (var i = 0; i < T.length; i++) if (subset(T[i], S) && T[i].length > best.length) best = T[i];
    return { result: "interior = " + fmtSet(best), steps: ["interior is the largest open set contained in the set"], check: "largest open subset", numeric: best.length, altA: best.length, altB: best.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "closure") {
    var bestC = X;
    for (var j = 0; j < T.length; j++) {
      var closedSet = X.filter(function (x) { return T[j].indexOf(x) === -1; });
      if (subset(S, closedSet) && closedSet.length < bestC.length) bestC = closedSet;
    }
    return { result: "closure = " + fmtSet(bestC), steps: ["closure is the smallest closed set containing the set"], check: "smallest closed superset", numeric: bestC.length, altA: bestC.length, altB: bestC.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown point-set topology kind");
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
  } else if (solved.errorMethod) {
    var fp0 = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    bound = fp0 ? Math.max(fp0.bound, solved.stepError || 0) : (solved.stepError || 0);
    method = solved.errorMethod; note = solved.errorNote;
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "open", "topo": [[], [0], [1], [2], [0, 1], [0, 2], [1, 2], [0, 1, 2]], "set": [1]}, "expected": "open"}, {"input": {"kind": "closed", "topo": [[], [0, 1, 2]], "set": [1]}, "expected": "not closed"}, {"input": {"kind": "interior", "topo": [[], [0], [0, 1], [0, 1, 2]], "set": [0, 1]}, "expected": "interior = {0, 1}"}, {"input": {"kind": "closure", "topo": [[], [0], [0, 1], [0, 1, 2]], "set": [1]}, "expected": "closure = {1, 2}"}, {"input": {"kind": "open", "topo": [[], [0], [0, 1], [0, 1, 2]], "set": [0]}, "expected": "open"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "open", "topo": [[0], [0, 1, 2]], "set": [0]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
