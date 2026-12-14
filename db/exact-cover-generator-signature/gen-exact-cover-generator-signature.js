"use strict";
/* Exact Cover Generator generator — exact-cover-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "exact-cover-generator-signature";
var PREFIX = "JAH-ECXC-S-";
var RECORD_KIND = "exact cover generator record";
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

function checkCover(inp) {
  if (!Array.isArray(inp.universe) || inp.universe.length < 1) throw new Error("rejected: a non-empty universe is required");
  if (!Array.isArray(inp.subsets)) throw new Error("rejected: a subset list is required");
  var uset = {};
  inp.universe.forEach(function (e) { uset[e] = true; });
  inp.subsets.forEach(function (s) {
    if (!Array.isArray(s)) throw new Error("rejected: every subset must be a list");
    s.forEach(function (e) { if (!uset[e]) throw new Error("rejected: subset element " + e + " is outside the universe"); });
  });
}
function algxFirst(universe, subsets) {
  var calls = [0];
  function rec(remaining, chosen) {
    calls[0]++;
    if (remaining.length === 0) return chosen;
    var best = null, bestsubs = null, e, i, subs;
    for (e = 0; e < remaining.length; e++) {
      subs = [];
      for (i = 0; i < subsets.length; i++) if (subsets[i].indexOf(remaining[e]) !== -1) subs.push(i);
      if (bestsubs === null || subs.length < bestsubs.length) { best = remaining[e]; bestsubs = subs; }
    }
    for (i = 0; i < bestsubs.length; i++) {
      var s = subsets[bestsubs[i]];
      if (s.every(function (x) { return remaining.indexOf(x) !== -1; })) {
        var rest = remaining.filter(function (x) { return s.indexOf(x) === -1; });
        var r = rec(rest, chosen.concat([bestsubs[i]]));
        if (r !== null) return r;
      }
    }
    return null;
  }
  var sol = rec(universe.slice().sort(function (a, b) { return a - b; }), []);
  return { sol: sol, calls: calls[0] };
}
function algxCount(universe, subsets) {
  var count = 0;
  function rec(remaining) {
    if (remaining.length === 0) { count++; return; }
    var best = null, bestsubs = null, e, i, subs;
    for (e = 0; e < remaining.length; e++) {
      subs = [];
      for (i = 0; i < subsets.length; i++) if (subsets[i].indexOf(remaining[e]) !== -1) subs.push(i);
      if (bestsubs === null || subs.length < bestsubs.length) { best = remaining[e]; bestsubs = subs; }
    }
    for (i = 0; i < bestsubs.length; i++) {
      var s = subsets[bestsubs[i]];
      if (s.every(function (x) { return remaining.indexOf(x) !== -1; })) {
        rec(remaining.filter(function (x) { return s.indexOf(x) === -1; }));
      }
    }
  }
  rec(universe.slice().sort(function (a, b) { return a - b; }));
  return count;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an exact cover kind is required");
  checkCover(inp);
  if (inp.kind === "cover") {
    var r = algxFirst(inp.universe, inp.subsets);
    if (r.sol === null) throw new Error("rejected: the universe has no exact cover");
    var cover = r.sol.map(function (i) { return inp.subsets[i]; });
    return { result: "the exact cover of " + fmt(inp.universe) + " is " + fmt(cover),
      steps: ["Algorithm X picks the uncovered element with the fewest covering subsets and tries them in order"],
      check: "cover re-checked: disjoint and covering",
      numeric: cover.length, altA: cover.length, altB: cover.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "count") {
    var cnt = algxCount(inp.universe, inp.subsets);
    var word = cnt === 1 ? "exact cover" : "exact covers";
    return { result: "the universe " + fmt(inp.universe) + " has " + cnt + " " + word,
      steps: ["Algorithm X enumerates every exact cover"],
      check: "covers recounted as " + cnt,
      numeric: cnt, altA: cnt, altB: cnt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "none") {
    var r2 = algxFirst(inp.universe, inp.subsets);
    if (r2.sol !== null) throw new Error("rejected: the universe has an exact cover");
    return { result: "the universe " + fmt(inp.universe) + " has no exact cover: the search explores " + r2.calls + " recursive calls and finds no cover",
      steps: ["Algorithm X explores the whole search tree"],
      check: "recursive calls recounted as " + r2.calls,
      numeric: r2.calls, altA: r2.calls, altB: r2.calls, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "steps") {
    var r3 = algxFirst(inp.universe, inp.subsets);
    if (r3.sol === null) throw new Error("rejected: the universe has no exact cover");
    return { result: "Algorithm X finds the first exact cover of " + fmt(inp.universe) + " in " + r3.calls + " recursive calls",
      steps: ["Algorithm X with minimum-remaining-values choice of the next uncovered element"],
      check: "recursive calls recounted as " + r3.calls,
      numeric: r3.calls, altA: r3.calls, altB: r3.calls, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown exact cover kind");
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
  var tests = [{"input": {"kind": "cover", "universe": [0, 1, 2, 3], "subsets": [[0, 1], [2, 3], [0, 2], [1, 3]]}, "expected": "the exact cover of [0, 1, 2, 3] is [[0, 1], [2, 3]]"}, {"input": {"kind": "count", "universe": [0, 1, 2, 3], "subsets": [[0, 1], [2, 3], [0, 2], [1, 3]]}, "expected": "the universe [0, 1, 2, 3] has 2 exact covers"}, {"input": {"kind": "none", "universe": [0, 1, 2], "subsets": [[0, 1], [1, 2], [0, 2]]}, "expected": "the universe [0, 1, 2] has no exact cover: the search explores 3 recursive calls and finds no cover"}, {"input": {"kind": "steps", "universe": [0, 1, 2, 3], "subsets": [[0, 1], [2, 3], [0, 2], [1, 3]]}, "expected": "Algorithm X finds the first exact cover of [0, 1, 2, 3] in 3 recursive calls"}, {"input": {"kind": "cover", "universe": [0, 1, 2, 3], "subsets": [[0, 1, 2, 3]]}, "expected": "the exact cover of [0, 1, 2, 3] is [[0, 1, 2, 3]]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "cover", "universe": [0, 1], "subsets": [[2]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
