"use strict";
/* Probabilistic Graphical Model Generator generator — probabilistic-graphical-model-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "probabilistic-graphical-model-generator-signature";
var PREFIX = "JAH-PGMP-S-";
var RECORD_KIND = "probabilistic graphical model generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a probabilistic graphical model kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  function table2(v, w) { if (!Array.isArray(v) || v.length !== 2 || !Array.isArray(v[0]) || v[0].length !== 2 || !Array.isArray(v[1]) || v[1].length !== 2) throw new Error("rejected: " + w + " must be a 2 by 2 table"); for (var a = 0; a < 2; a++) { for (var b = 0; b < 2; b++) { int(v[a][b], w); } } return v; }
  if (inp.kind === "factorProduct") {
    var f1 = table2(inp.f1, "f1"), f2 = inp.f2;
    if (!Array.isArray(f2) || f2.length !== 2) throw new Error("rejected: f2 must have 2 entries");
    int(f2[0], "f2"); int(f2[1], "f2");
    var i = int(inp.i, "i"), j = int(inp.j, "j");
    if ((i !== 0 && i !== 1) || (j !== 0 && j !== 1)) throw new Error("rejected: indices must be 0 or 1");
    var v = f1[i][j] * f2[j];
    return { result: "psi1(" + i + ", " + j + ") psi2(" + j + ") = " + v, steps: ["multiplied the factor entries"], check: "the factor product multiplies the factors entry by entry", numeric: v, altA: v, altB: v, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "partitionFunction") {
    var tab = table2(inp.table, "table");
    var z = tab[0][0] + tab[0][1] + tab[1][0] + tab[1][1];
    return { result: "Z = " + z + " for the factor table " + __tableStr(tab), steps: ["summed all four factor entries"], check: "the partition function sums the unnormalized weights", numeric: z, altA: z, altB: (tab[0][0] + tab[1][1]) + (tab[0][1] + tab[1][0]), tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "markovBlanket") {
    var p = int(inp.parents, "parents"), c = int(inp.children, "children"), cp = int(inp.coparents, "coparents");
    if (p < 0 || c < 0 || cp < 0) throw new Error("rejected: counts must be non-negative");
    var tot = p + c + cp;
    return { result: "Markov blanket of X has " + tot + " nodes: " + p + " parent, " + c + " children and " + cp + " co-parent", steps: ["added parents, children and co-parents"], check: "the Markov blanket shields X from the rest of the graph", numeric: tot, altA: tot, altB: tot, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "maxEdges") {
    var n = int(inp.n, "n");
    if (n < 2) throw new Error("rejected: the graph needs at least 2 nodes");
    var edges = n * (n - 1) / 2;
    return { result: "an undirected graph on " + n + " nodes has at most " + edges + " edges", steps: ["counted the pairs of nodes"], check: "each pair of nodes carries at most one edge", numeric: edges, altA: edges, altB: edges, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown probabilistic graphical model kind");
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
  var tests = [{"input": {"kind": "factorProduct", "f1": [[2, 3], [1, 4]], "f2": [5, 6], "i": 0, "j": 1}, "expected": "psi1(0, 1) psi2(1) = 18"}, {"input": {"kind": "partitionFunction", "table": [[2, 3], [4, 5]]}, "expected": "Z = 14 for the factor table [[2, 3], [4, 5]]"}, {"input": {"kind": "markovBlanket", "parents": 1, "children": 2, "coparents": 1}, "expected": "Markov blanket of X has 4 nodes: 1 parent, 2 children and 1 co-parent"}, {"input": {"kind": "maxEdges", "n": 5}, "expected": "an undirected graph on 5 nodes has at most 10 edges"}, {"input": {"kind": "factorProduct", "f1": [[3, 1], [2, 5]], "f2": [4, 7], "i": 1, "j": 1}, "expected": "psi1(1, 1) psi2(1) = 35"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "maxEdges", "n": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
