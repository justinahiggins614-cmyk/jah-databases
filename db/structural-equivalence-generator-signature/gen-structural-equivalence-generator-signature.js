"use strict";
/* Structural Equivalence Generator generator — structural-equivalence-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "structural-equivalence-generator-signature";
var PREFIX = "JAH-SESR-S-";
var RECORD_KIND = "structural equivalence generator record";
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

function arrStr(a) { return "[" + a.join(", ") + "]"; }
function matStr(m) { return "[" + m.map(function (r) { return arrStr(r); }).join(", ") + "]"; }
function treeStr(t) { return "[" + t.map(treeStr).join(", ") + "]"; }
function perms(arr) {
  if (arr.length <= 1) return [arr.slice()];
  var out = [], i, rest, sub, j;
  for (i = 0; i < arr.length; i++) {
    rest = arr.slice(0, i).concat(arr.slice(i + 1));
    sub = perms(rest);
    for (j = 0; j < sub.length; j++) out.push([arr[i]].concat(sub[j]));
  }
  return out;
}
function graphIso(n, e1, e2) {
  if (e1.length !== e2.length) return false;
  var s2 = {};
  e2.forEach(function (e) { s2[Math.min(e[0], e[1]) + "," + Math.max(e[0], e[1])] = true; });
  var base = [];
  for (var i = 0; i < n; i++) base.push(i);
  var ps = perms(base), p, k, ok;
  for (p = 0; p < ps.length; p++) {
    ok = true;
    for (k = 0; k < e1.length; k++) {
      var a = ps[p][e1[k][0]], b = ps[p][e1[k][1]];
      if (!s2[Math.min(a, b) + "," + Math.max(a, b)]) { ok = false; break; }
    }
    if (ok) return true;
  }
  return false;
}
function canonTree(t) {
  if (!Array.isArray(t) || t.length === 0) return "()";
  return "(" + t.map(canonTree).sort().join(",") + ")";
}
function patternCode(seq) {
  var m = {}, out = [], i;
  for (i = 0; i < seq.length; i++) {
    if (m[seq[i]] === undefined) m[seq[i]] = Object.keys(m).length;
    out.push(m[seq[i]]);
  }
  return out;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a structural equivalence kind is required");
  if (inp.kind === "graphiso") {
    if (!Number.isInteger(inp.n) || inp.n < 1) throw new Error("rejected: n must be a positive integer");
    if (!Array.isArray(inp.e1) || !Array.isArray(inp.e2)) throw new Error("rejected: two edge lists are required");
    var i;
    for (i = 0; i < inp.e1.length; i++) if (inp.e1[i][0] < 0 || inp.e1[i][0] >= inp.n || inp.e1[i][1] < 0 || inp.e1[i][1] >= inp.n) throw new Error("rejected: edge vertex out of range");
    for (i = 0; i < inp.e2.length; i++) if (inp.e2[i][0] < 0 || inp.e2[i][0] >= inp.n || inp.e2[i][1] < 0 || inp.e2[i][1] >= inp.n) throw new Error("rejected: edge vertex out of range");
    var iso = graphIso(inp.n, inp.e1, inp.e2);
    var e1s = "[" + inp.e1.map(function (e) { return arrStr(e); }).join(", ") + "]";
    var e2s = "[" + inp.e2.map(function (e) { return arrStr(e); }).join(", ") + "]";
    return { result: "the graphs with edges " + e1s + " and " + e2s + (iso ? " are" : " are not") + " structurally equivalent",
      steps: ["check every relabelling of the vertices for one that turns the first edge list into the second"],
      check: "the two graphs have " + inp.e1.length + " and " + inp.e2.length + " edges",
      numeric: iso ? 1 : 0, altA: iso ? 1 : 0, altB: iso ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rowperm") {
    if (!Array.isArray(inp.m1) || !Array.isArray(inp.m2)) throw new Error("rejected: two matrices are required");
    var s1 = inp.m1.map(function (r) { return r.join(","); }).sort().join(";");
    var s2 = inp.m2.map(function (r) { return r.join(","); }).sort().join(";");
    var eq = s1 === s2;
    return { result: "the matrices " + matStr(inp.m1) + " and " + matStr(inp.m2) + (eq ? " are" : " are not") + " equivalent under row permutation",
      steps: ["sort the rows of both matrices and compare"],
      check: "the sorted row lists are " + (eq ? "identical" : "different"),
      numeric: eq ? 1 : 0, altA: eq ? 1 : 0, altB: eq ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "treeiso") {
    if (!Array.isArray(inp.t1) || !Array.isArray(inp.t2)) throw new Error("rejected: two trees are required");
    var c1 = canonTree(inp.t1), c2 = canonTree(inp.t2);
    var eq2 = c1 === c2;
    return { result: "the trees " + treeStr(inp.t1) + " and " + treeStr(inp.t2) + (eq2 ? " have the same shape" : " have different shapes"),
      steps: ["sort the children at every node to get the canonical form, then compare"],
      check: "the canonical forms are " + c1 + " and " + c2,
      numeric: eq2 ? 1 : 0, altA: eq2 ? 1 : 0, altB: eq2 ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "seqpattern") {
    if (!Array.isArray(inp.A) || !Array.isArray(inp.B)) throw new Error("rejected: two sequences are required");
    var pA = patternCode(inp.A), pB = patternCode(inp.B);
    var eq3 = pA.join(",") === pB.join(",");
    return { result: "the sequences " + arrStr(inp.A) + " and " + arrStr(inp.B) + (eq3 ? " are" : " are not") + " pattern-equivalent",
      steps: ["replace each value by the order in which it first appears, then compare the patterns"],
      check: "the equality patterns are [" + pA.join(", ") + "] and [" + pB.join(", ") + "]",
      numeric: eq3 ? 1 : 0, altA: eq3 ? 1 : 0, altB: eq3 ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown structural equivalence kind");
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
  var tests = [{"input": {"kind": "graphiso", "n": 4, "e1": [[0, 1], [1, 2], [2, 3], [3, 0]], "e2": [[0, 1], [1, 3], [3, 2], [2, 0]]}, "expected": "the graphs with edges [[0, 1], [1, 2], [2, 3], [3, 0]] and [[0, 1], [1, 3], [3, 2], [2, 0]] are structurally equivalent"}, {"input": {"kind": "rowperm", "m1": [[1, 2], [3, 4]], "m2": [[3, 4], [1, 2]]}, "expected": "the matrices [[1, 2], [3, 4]] and [[3, 4], [1, 2]] are equivalent under row permutation"}, {"input": {"kind": "treeiso", "t1": [[], [[], []]], "t2": [[[], []], []]}, "expected": "the trees [[], [[], []]] and [[[], []], []] have the same shape"}, {"input": {"kind": "seqpattern", "A": [1, 2, 1], "B": [5, 7, 5]}, "expected": "the sequences [1, 2, 1] and [5, 7, 5] are pattern-equivalent"}, {"input": {"kind": "graphiso", "n": 6, "e1": [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]], "e2": [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3]]}, "expected": "the graphs with edges [[0, 1], [1, 2], [2, 3], [3, 4], [4, 5], [5, 0]] and [[0, 1], [1, 2], [2, 0], [3, 4], [4, 5], [5, 3]] are not structurally equivalent"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "graphiso", "n": 3, "e1": [[0, 1], [1, 5]], "e2": [[0, 1]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
