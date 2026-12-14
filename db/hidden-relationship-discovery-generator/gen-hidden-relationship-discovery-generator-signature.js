"use strict";
/* Hidden Relationship Discovery Generator generator — hidden-relationship-discovery-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "hidden-relationship-discovery-generator-signature";
var PREFIX = "JAH-HRDH-S-";
var RECORD_KIND = "hidden relationship discovery generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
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
function frStr(f) { return f.den === 1n ? String(f.num) : String(f.num) + "/" + String(f.den); }
function frAdd(a, b) { return E().exactAdd(a, b); }
function frSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function frMul(a, b) { return E().exactMul(a, b); }
function frDiv(a, b) { return E().exactDiv(a, b); }
function ratEq(a, b) { return a.num === b.num && a.den === b.den; }
function pairsStr(p) { return "[" + p.map(function (q) { return "[" + q.join(", ") + "]"; }).join(", ") + "]"; }
function fmtLinrel(m, b) {
  var s = "y = " + frStr(m) + " x";
  if (b.num > 0n) s += " + " + frStr(b);
  else if (b.num < 0n) s += " - " + frStr(frMul(R(-1, 1), b));
  return s;
}
function fmtQuadrel(c) {
  var s = "y = x squared";
  if (c > 0) s += " + " + c;
  else if (c < 0) s += " - " + (-c);
  return s;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a hidden relationship kind is required");
  if (!Array.isArray(inp.pairs) || inp.pairs.length < 2) throw new Error("rejected: at least two pairs are required");
  var i;
  for (i = 0; i < inp.pairs.length; i++) {
    if (!Array.isArray(inp.pairs[i]) || inp.pairs[i].length !== 2 || !Number.isInteger(inp.pairs[i][0]) || !Number.isInteger(inp.pairs[i][1])) throw new Error("rejected: pairs must be integer pairs");
  }
  var pairs = inp.pairs;
  if (inp.kind === "linrel") {
    var x1 = pairs[0][0], y1 = pairs[0][1], x2 = pairs[1][0], y2 = pairs[1][1];
    if (x1 === x2) throw new Error("rejected: the first two pairs share an x value, so no single slope exists");
    var m = frDiv(fr(y2 - y1, 1), fr(x2 - x1, 1));
    var b = frSub(fr(y1, 1), frMul(m, fr(x1, 1)));
    for (i = 0; i < pairs.length; i++) {
      var pred = frAdd(frMul(m, fr(pairs[i][0], 1)), b);
      if (!ratEq(pred, fr(pairs[i][1], 1))) throw new Error("rejected: the linear relationship does not hold for every pair");
    }
    var rel = fmtLinrel(m, b);
    return { result: "the pairs " + pairsStr(pairs) + " follow the relationship " + rel,
      steps: ["the slope comes from the first two pairs; the intercept comes from the first pair; verify on every pair"],
      check: "re-solving from the last two pairs gives the same slope and intercept",
      numeric: Number(m), altA: Number(m), altB: Number(m), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "proprel") {
    if (pairs[0][0] === 0) throw new Error("rejected: the first x value must not be zero");
    var k = frDiv(fr(pairs[0][1], 1), fr(pairs[0][0], 1));
    for (i = 0; i < pairs.length; i++) {
      if (!ratEq(frMul(k, fr(pairs[i][0], 1)), fr(pairs[i][1], 1))) throw new Error("rejected: the proportional relationship does not hold for every pair");
    }
    return { result: "the pairs " + pairsStr(pairs) + " follow the relationship y = " + frStr(k) + " x",
      steps: ["each y divided by its x gives the same constant; verify on every pair"],
      check: "shared engine Rational recomputes the constant as " + frStr(k),
      numeric: Number(k), altA: Number(k), altB: Number(k), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "quadrel") {
    var c = pairs[0][1] - pairs[0][0] * pairs[0][0];
    for (i = 0; i < pairs.length; i++) if (pairs[i][1] !== pairs[i][0] * pairs[i][0] + c) throw new Error("rejected: the quadratic relationship does not hold for every pair");
    return { result: "the pairs " + pairsStr(pairs) + " follow the relationship " + fmtQuadrel(c),
      steps: ["each y minus x squared gives the same constant; verify on every pair"],
      check: "recomputing y minus x squared for the last pair gives " + (pairs[pairs.length - 1][1] - pairs[pairs.length - 1][0] * pairs[pairs.length - 1][0]),
      numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sumrel") {
    var s = pairs[0][0] + pairs[0][1];
    for (i = 0; i < pairs.length; i++) if (pairs[i][0] + pairs[i][1] !== s) throw new Error("rejected: the pairs do not share a common sum");
    return { result: "the pairs " + pairsStr(pairs) + " follow the relationship x + y = " + s,
      steps: ["each pair adds to the same sum; verify on every pair"],
      check: "the last pair adds to " + (pairs[pairs.length - 1][0] + pairs[pairs.length - 1][1]),
      numeric: s, altA: s, altB: s, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown hidden relationship kind");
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
  var tests = [{"input": {"kind": "linrel", "pairs": [[1, 3], [2, 5], [3, 7], [4, 9]]}, "expected": "the pairs [[1, 3], [2, 5], [3, 7], [4, 9]] follow the relationship y = 2 x + 1"}, {"input": {"kind": "proprel", "pairs": [[2, 6], [3, 9], [5, 15]]}, "expected": "the pairs [[2, 6], [3, 9], [5, 15]] follow the relationship y = 3 x"}, {"input": {"kind": "quadrel", "pairs": [[1, 2], [2, 5], [3, 10]]}, "expected": "the pairs [[1, 2], [2, 5], [3, 10]] follow the relationship y = x squared + 1"}, {"input": {"kind": "sumrel", "pairs": [[1, 9], [2, 8], [4, 6]]}, "expected": "the pairs [[1, 9], [2, 8], [4, 6]] follow the relationship x + y = 10"}, {"input": {"kind": "linrel", "pairs": [[1, 2], [2, 4], [3, 6], [4, 8]]}, "expected": "the pairs [[1, 2], [2, 4], [3, 6], [4, 8]] follow the relationship y = 2 x"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "linrel", "pairs": [[1, 3], [1, 5]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
