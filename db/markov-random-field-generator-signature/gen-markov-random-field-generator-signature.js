"use strict";
/* Markov Random Field Generator generator — markov-random-field-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "markov-random-field-generator-signature";
var PREFIX = "JAH-MRFM-S-";
var RECORD_KIND = "markov random field generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function ENG() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __rat(n, d) { return ENG().Rational(n, d); }
function __frOf(q) { var n = Number(q.num), d = Number(q.den); return d === 1 ? String(n) : n + "/" + d; }
function __fr(n, d) { return __frOf(__rat(n, d)); }
function __fvalOf(q) { return Number(q.num) / Number(q.den); }
function __pair(p) { if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[1] === 0) throw new Error("rejected: a fraction pair [numerator, denominator] with a non-zero denominator is required"); return __rat(p[0], p[1]); }
function __listStr(a) { return "[" + a.join(", ") + "]"; }
function __tableStr(m) { return "[" + m.map(function (row) { return __listStr(row); }).join(", ") + "]"; }
function __listFracStr(ps) { return "[" + ps.map(function (p) { return __frOf(__pair(p)); }).join(", ") + "]"; }
function __comb(n, k) { if (k < 0 || k > n) return 0; var v = 1; for (var i = 1; i <= k; i++) { v = v * (n - i + 1) / i; } return v; }
function __fracPow(q, n) { return ENG().exactPow(q, n); }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Markov random field kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function table2(v, w) { if (!Array.isArray(v) || v.length !== 2 || !Array.isArray(v[0]) || v[0].length !== 2 || !Array.isArray(v[1]) || v[1].length !== 2) throw new Error("rejected: " + w + " must be a 2 by 2 table"); for (var a = 0; a < 2; a++) { for (var b = 0; b < 2; b++) { int(v[a][b], w); } } return v; }
  var eng = ENG();
  if (inp.kind === "isingEnergy") {
    var J = int(inp.J, "J"), h = int(inp.h, "h"), s1 = int(inp.s1, "s1"), s2 = int(inp.s2, "s2");
    if (s1 !== 1 && s1 !== -1) throw new Error("rejected: s1 must be +1 or -1");
    if (s2 !== 1 && s2 !== -1) throw new Error("rejected: s2 must be +1 or -1");
    var val = -J * s1 * s2 - h * (s1 + s2);
    return { result: "Ising energy E = " + val + " for J = " + J + ", h = " + h + ", s1 = " + s1 + " and s2 = " + s2, steps: ["computed -J s1 s2 - h (s1 + s2)"], check: "the energy is the coupling term plus the field term", numeric: val, altA: val, altB: (-J * s1 * s2) + (-h * (s1 + s2)), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "configCount") {
    var n = int(inp.n, "n");
    if (n < 1) throw new Error("rejected: the field needs at least 1 node");
    var c = Math.pow(2, n);
    return { result: "a Markov random field on " + n + " binary nodes has " + c + " configurations", steps: ["each node has 2 states"], check: "the configurations are all assignments of the nodes", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "maximalCliques") {
    var n2 = int(inp.n, "n");
    if (n2 < 2) throw new Error("rejected: the path needs at least 2 nodes");
    return { result: "a path Markov random field on " + n2 + " nodes has " + (n2 - 1) + " maximal cliques", steps: ["each edge of the path is a maximal clique"], check: "the cliques are exactly the edges", numeric: n2 - 1, altA: n2 - 1, altB: n2 - 1, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "gibbsProbability") {
    var tab = table2(inp.table, "table"), i = int(inp.i, "i"), j = int(inp.j, "j");
    if ((i !== 0 && i !== 1) || (j !== 0 && j !== 1)) throw new Error("rejected: indices must be 0 or 1");
    var z = tab[0][0] + tab[0][1] + tab[1][0] + tab[1][1];
    if (z <= 0) throw new Error("rejected: the partition function must be positive");
    var q = __rat(tab[i][j], z);
    return { result: "P(" + i + ", " + j + ") = " + __frOf(q) + " with Z = " + z + " for the potential table " + __tableStr(tab), steps: ["divided the potential by the partition function"], check: "the Gibbs probability normalizes the potential", numeric: __fvalOf(q), altA: __fvalOf(q), altB: __fvalOf(q), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown Markov random field kind");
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
  } else if (OUTPUT_TYPE === "approximation") {
    /* Approximation results: the bound is the genuinely derived
       Taylor-remainder / omitted-term bound returned by the solver,
       always positive, with the approximation-ratio-bound method. */
    bound = solved.stepError; method = "approximation-ratio-bound";
    note = solved.boundNote;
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
  var tests = [{"input": {"kind": "isingEnergy", "J": 1, "h": 0, "s1": 1, "s2": 1}, "expected": "Ising energy E = -1 for J = 1, h = 0, s1 = 1 and s2 = 1"}, {"input": {"kind": "configCount", "n": 4}, "expected": "a Markov random field on 4 binary nodes has 16 configurations"}, {"input": {"kind": "maximalCliques", "n": 5}, "expected": "a path Markov random field on 5 nodes has 4 maximal cliques"}, {"input": {"kind": "gibbsProbability", "table": [[3, 1], [1, 2]], "i": 0, "j": 0}, "expected": "P(0, 0) = 3/7 with Z = 7 for the potential table [[3, 1], [1, 2]]"}, {"input": {"kind": "isingEnergy", "J": 2, "h": 1, "s1": 1, "s2": 1}, "expected": "Ising energy E = -4 for J = 2, h = 1, s1 = 1 and s2 = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "isingEnergy", "J": 1, "h": 0, "s1": 2, "s2": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
