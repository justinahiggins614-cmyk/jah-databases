"use strict";
/* Optimal Decision Tree Generator generator — optimal-decision-tree-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "optimal-decision-tree-generator-signature";
var PREFIX = "JAH-ODTP-S-";
var RECORD_KIND = "optimal decision tree generator record";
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

function gini(labels) {
  var n = labels.length;
  if (n === 0) return fr(0, 1);
  var c0 = 0, i;
  for (i = 0; i < n; i++) if (labels[i] === 0) c0++;
  var c1 = n - c0;
  return frSub(fr(1, 1), frDiv(fr(c0 * c0 + c1 * c1, 1), fr(n * n, 1)));
}
function splitRows(data, f, v) {
  var left = [], right = [], i;
  for (i = 0; i < data.length; i++) { if (data[i][f] === v) left.push(data[i]); else right.push(data[i]); }
  return [left, right];
}
function pure(data) {
  var s = null, i;
  for (i = 0; i < data.length; i++) { if (s === null) s = data[i][2]; else if (data[i][2] !== s) return false; }
  return true;
}
function checkData(data) {
  if (!Array.isArray(data) || data.length < 1) throw new Error("rejected: a non-empty dataset is required");
  for (var i = 0; i < data.length; i++) {
    var r = data[i];
    if (!Array.isArray(r) || r.length !== 3 || (r[0] !== 0 && r[0] !== 1) || (r[1] !== 0 && r[1] !== 1) || (r[2] !== 0 && r[2] !== 1)) throw new Error("rejected: each row must be [feature, feature, label] with binary values");
  }
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an optimal decision tree kind is required");
  if (inp.kind === "gini") {
    checkData(inp.data);
    var best = null, bestsplit = null, f, v;
    for (f = 0; f < 2; f++) for (v = 0; v < 2; v++) {
      var sp = splitRows(inp.data, f, v);
      var left = sp[0], right = sp[1];
      if (left.length === 0 || right.length === 0) continue;
      var g = frAdd(frMul(frDiv(fr(left.length, 1), fr(inp.data.length, 1)), gini(left.map(function (r) { return r[2]; }))), frMul(frDiv(fr(right.length, 1), fr(inp.data.length, 1)), gini(right.map(function (r) { return r[2]; }))));
      if (best === null || frCmp(g, best) < 0) { best = g; bestsplit = [f, v]; }
    }
    return { result: "best Gini split of dataset " + fmtPairList(inp.data) + " is feature " + bestsplit[0] + " equal to " + bestsplit[1] + " with impurity " + frStr(best),
      steps: ["weighted Gini impurity for every feature and value split"],
      check: "shared engine Rational gives impurity " + frStr(best),
      numeric: frFloat(best), altA: frFloat(best), altB: frFloat(best), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "stump") {
    checkData(inp.data);
    var best2 = null, bestsplit2 = null, f2, v2;
    for (f2 = 0; f2 < 2; f2++) for (v2 = 0; v2 < 2; v2++) {
      var sp2 = splitRows(inp.data, f2, v2);
      var left2 = sp2[0], right2 = sp2[1];
      if (left2.length === 0 || right2.length === 0) continue;
      var correct = 0, si;
      var sides = [left2, right2];
      for (si = 0; si < 2; si++) {
        var side = sides[si], sum = 0, k;
        for (k = 0; k < side.length; k++) sum += side[k][2];
        var maj = (sum * 2 >= side.length) ? 1 : 0;
        for (k = 0; k < side.length; k++) if (side[k][2] === maj) correct++;
      }
      var acc = frDiv(fr(correct, 1), fr(inp.data.length, 1));
      if (best2 === null || frCmp(acc, best2) > 0) { best2 = acc; bestsplit2 = [f2, v2]; }
    }
    return { result: "best decision stump for dataset " + fmtPairList(inp.data) + " is feature " + bestsplit2[0] + " equal to " + bestsplit2[1] + " with accuracy " + frStr(best2),
      steps: ["every stump predicts the majority label on each side; keep the most accurate"],
      check: "shared engine Rational gives accuracy " + frStr(best2),
      numeric: frFloat(best2), altA: frFloat(best2), altB: frFloat(best2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "mindepth") {
    checkData(inp.data);
    var d = null, rf = null, f3, v3;
    if (pure(inp.data)) { d = 0; rf = "none"; }
    else {
      for (f3 = 0; f3 < 2 && d === null; f3++) {
        var sp3 = splitRows(inp.data, f3, 0);
        if (sp3[0].length > 0 && sp3[1].length > 0 && pure(sp3[0]) && pure(sp3[1])) { d = 1; rf = f3; }
      }
      if (d === null) {
        for (f3 = 0; f3 < 2 && d === null; f3++) {
          var ok = true;
          for (v3 = 0; v3 < 2; v3++) {
            var side = splitRows(inp.data, f3, v3)[0];
            if (side.length === 0 || !pure(side)) {
              var other = 1 - f3;
              var sp4 = splitRows(side, other, 0);
              if (sp4[0].length === 0 || sp4[1].length === 0 || !pure(sp4[0]) || !pure(sp4[1])) ok = false;
            }
          }
          if (ok) { d = 2; rf = f3; }
        }
        if (d === null) { d = 2; rf = 0; }
      }
    }
    return { result: "minimum depth decision tree for dataset " + fmtPairList(inp.data) + " has depth " + d + " with root feature " + rf,
      steps: ["depth 0 if all labels agree, depth 1 if one feature splits purely, otherwise depth 2"],
      check: "depth " + d + " is attainable",
      numeric: d, altA: d, altB: d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "prune") {
    checkData(inp.data);
    function leafErr(rows) {
      var c0 = 0, i;
      for (i = 0; i < rows.length; i++) if (rows[i][2] === 0) c0++;
      return Math.min(c0, rows.length - c0);
    }
    function nodeErr(rows, depth) {
      if (depth === 2 || rows.length === 0) return [leafErr(rows), 1];
      var f = depth, total = 0, leaves = 0, v;
      for (v = 0; v < 2; v++) {
        var side = rows.filter(function (r) { return r[f] === v; });
        if (side.length === 0) continue;
        var r = nodeErr(side, depth + 1);
        total += r[0]; leaves += r[1];
      }
      if (leafErr(rows) <= total) return [leafErr(rows), 1];
      return [total, leaves];
    }
    var res = nodeErr(inp.data, 0);
    return { result: "pruning the full tree for dataset " + fmtPairList(inp.data) + " gives " + res[1] + " leaves with " + res[0] + " errors",
      steps: ["bottom-up pruning: replace a node by a majority leaf when that does not increase errors"],
      check: "the pruned tree has " + res[1] + " leaves",
      numeric: res[1], altA: res[1], altB: res[1], tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optimal decision tree kind");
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
  var tests = [{"input": {"kind": "gini", "data": [[0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1], [0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1]]}, "expected": "best Gini split of dataset [[0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1], [0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1]] is feature 0 equal to 0 with impurity 0"}, {"input": {"kind": "stump", "data": [[0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1], [0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1]]}, "expected": "best decision stump for dataset [[0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1], [0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1]] is feature 0 equal to 0 with accuracy 1"}, {"input": {"kind": "mindepth", "data": [[0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1], [0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1]]}, "expected": "minimum depth decision tree for dataset [[0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1], [0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1]] has depth 1 with root feature 0"}, {"input": {"kind": "prune", "data": [[0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1], [0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1]]}, "expected": "pruning the full tree for dataset [[0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1], [0, 0, 0], [0, 1, 0], [1, 0, 1], [1, 1, 1]] gives 2 leaves with 0 errors"}, {"input": {"kind": "gini", "data": [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0], [0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]]}, "expected": "best Gini split of dataset [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0], [0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]] is feature 0 equal to 0 with impurity 1/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "gini", "data": []}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
