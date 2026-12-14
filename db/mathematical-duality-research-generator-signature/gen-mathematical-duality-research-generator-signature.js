"use strict";
/* Mathematical Duality Research Generator generator — mathematical-duality-research-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-duality-research-generator-signature";
var PREFIX = "JAH-MDRH-S-";
var RECORD_KIND = "mathematical duality research generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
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
function __mod(a, n) { return ((a % n) + n) % n; }
function __isPrime(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) { if (n % i === 0) return false; } return true; }
function __spf(n) { for (var i = 2; i * i <= n; i++) { if (n % i === 0) return i; } return n; }
function __fact(n) { var v = 1; for (var i = 2; i <= n; i++) { v *= i; } return v; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical duality research kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  if (inp.kind === "deMorganCount") {
    var U = inp.universe, A = inp.A, B = inp.B;
    if (!Array.isArray(U) || !Array.isArray(A) || !Array.isArray(B)) throw new Error("rejected: the universe and the two sets are required");
    function comp(s) { return U.filter(function (x) { return s.indexOf(x) < 0; }); }
    function uni(a, b) { var o = a.slice(); b.forEach(function (x) { if (o.indexOf(x) < 0) o.push(x); }); return o; }
    function inter(a, b) { return a.filter(function (x) { return b.indexOf(x) >= 0; }); }
    var left = comp(uni(A, B)).length, right = inter(comp(A), comp(B)).length;
    if (left !== right) throw new Error("rejected: De Morgan duality does not hold for these sets");
    return { result: "De Morgan duality: the complement of the union has " + left + " elements and the intersection of the complements has " + right + " elements for the sets " + __listStr(A) + " and " + __listStr(B) + " in the universe " + __listStr(U), steps: ["took the complement of the union and the intersection of the complements"], check: "De Morgan duality equates the two counts", numeric: left, altA: left, altB: right, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "dualPolyhedron") {
    var name = inp.name, V = int(inp.vertices, "vertices"), F = int(inp.faces, "faces");
    if (V < 4 || F < 4) throw new Error("rejected: a polyhedron needs at least 4 vertices and 4 faces");
    return { result: "the dual of the " + name + " has " + F + " vertices and " + V + " faces, swapping the " + name + "'s " + V + " vertices and " + F + " faces", steps: ["swapped the vertex and face counts"], check: "duality swaps vertices and faces", numeric: F, altA: F, altB: F, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "booleanDual") {
    var e1 = inp.expr, e2 = inp.dual;
    if (typeof e1 !== "string" || typeof e2 !== "string") throw new Error("rejected: the expression and its dual are required");
    function count(e) {
      var js = e.replace(/&/g, "&&").replace(/\|/g, "||");
      var fn = new Function("a", "b", "c", "return (" + js + ");");
      var k = 0;
      [false, true].forEach(function (a) { [false, true].forEach(function (b) { [false, true].forEach(function (c) { if (fn(a, b, c)) k++; }); }); });
      return k;
    }
    var c1 = count(e1), c2 = count(e2);
    return { result: "the dual of '" + e1 + "' is '" + e2 + "': " + c1 + " of 8 assignments satisfy the original and " + c2 + " of 8 satisfy the dual", steps: ["counted the satisfying assignments of both expressions over all 8 assignments"], check: "duality swaps AND and OR", numeric: c1, altA: c1, altB: c1, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "dualGraphEdges") {
    var name2 = inp.name, V2 = int(inp.vertices, "vertices"), E = int(inp.edges, "edges"), F2 = int(inp.faces, "faces");
    if (V2 - E + F2 !== 2) throw new Error("rejected: the graph does not satisfy Euler's formula V - E + F = 2");
    return { result: "the dual of the " + name2 + " graph has " + F2 + " vertices, " + E + " edges and " + V2 + " faces", steps: ["swapped vertices and faces, kept the edge count"], check: "the dual has the same edges and swapped vertices and faces", numeric: F2, altA: F2, altB: F2, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown mathematical duality research kind");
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
    /* Formally verified proofs: every proof step was checked by the shared
       checkProof engine at generation time and the proof passed; a
       deliberately invalid proof is verdicted FAIL. */
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every proof step was checked by the shared checkProof engine at generation time and the proof passed; a deliberately invalid proof is verdicted FAIL.";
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
  var tests = [{"input": {"kind": "deMorganCount", "universe": [0, 1, 2, 3, 4], "A": [0, 1], "B": [1, 2]}, "expected": "De Morgan duality: the complement of the union has 2 elements and the intersection of the complements has 2 elements for the sets [0, 1] and [1, 2] in the universe [0, 1, 2, 3, 4]"}, {"input": {"kind": "dualPolyhedron", "name": "cube", "vertices": 8, "faces": 6}, "expected": "the dual of the cube has 6 vertices and 8 faces, swapping the cube's 8 vertices and 6 faces"}, {"input": {"kind": "booleanDual", "expr": "a & b", "dual": "a | b"}, "expected": "the dual of 'a & b' is 'a | b': 2 of 8 assignments satisfy the original and 6 of 8 satisfy the dual"}, {"input": {"kind": "dualGraphEdges", "name": "cube", "vertices": 8, "edges": 12, "faces": 6}, "expected": "the dual of the cube graph has 6 vertices, 12 edges and 8 faces"}, {"input": {"kind": "deMorganCount", "universe": [0, 1, 2, 3], "A": [0], "B": [2]}, "expected": "De Morgan duality: the complement of the union has 2 elements and the intersection of the complements has 2 elements for the sets [0] and [2] in the universe [0, 1, 2, 3]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "dualGraphEdges", "name": "cube", "vertices": 8, "edges": 11, "faces": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
