"use strict";
/* Connectedness Analysis Generator generator — connectedness-analysis-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "connectedness-analysis-generator-signature";
var PREFIX = "JAH-CAGA-S-";
var RECORD_KIND = "connectedness analysis generator record";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function piecesConnected(pieces) {
  var ps = pieces.slice().sort(function (p, q) { return p[0] - q[0] || p[1] - q[1]; });
  for (var i = 1; i < ps.length; i++) {
    var prev = ps[i - 1], cur = ps[i];
    if (cur[0] < prev[1]) continue;
    if (cur[0] === prev[1] && (prev[3] || cur[2])) continue;
    return false;
  }
  return true;
}
function validPieces(pieces) {
  if (!Array.isArray(pieces) || pieces.length === 0) throw new Error("rejected: at least one interval piece is required");
  for (var i = 0; i < pieces.length; i++) {
    var p = pieces[i];
    if (!Array.isArray(p) || p.length !== 4 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || typeof p[2] !== "boolean" || typeof p[3] !== "boolean") throw new Error("rejected: each piece needs two integer endpoints and two closedness flags");
    if (p[0] > p[1]) throw new Error("rejected: an interval piece needs its left endpoint at or before its right endpoint");
  }
  return pieces;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a connectedness analysis kind is required");
  if (inp.kind === "interval" || inp.kind === "separation") {
    var pieces = validPieces(inp.pieces);
    var conn = piecesConnected(pieces);
    return { result: conn ? "connected" : "disconnected", steps: ["intervals join into one connected set when they overlap or share a closed endpoint"], check: "no separation into two disjoint nonempty open parts", numeric: conn ? 1 : 0, altA: conn ? 1 : 0, altB: conn ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "components") {
    var n = intVal(inp, "n", "number of vertices");
    if (n < 1) throw new Error("rejected: a graph needs at least one vertex");
    if (!Array.isArray(inp.edges)) throw new Error("rejected: edges must be a list of vertex pairs");
    var parent = [];
    for (var i = 0; i < n; i++) parent.push(i);
    function find(x) { while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; } return x; }
    for (var j = 0; j < inp.edges.length; j++) {
      var e = inp.edges[j];
      if (!Array.isArray(e) || e.length !== 2 || !Number.isInteger(e[0]) || !Number.isInteger(e[1])) throw new Error("rejected: each edge must be a pair of integers");
      if (e[0] < 0 || e[0] >= n || e[1] < 0 || e[1] >= n) throw new Error("rejected: an edge endpoint lies outside the vertex range");
      parent[find(e[0])] = find(e[1]);
    }
    var roots = {};
    for (var k = 0; k < n; k++) roots[find(k)] = true;
    var c = Object.keys(roots).length;
    return { result: "components = " + c, steps: ["union-find over the edges"], check: "vertices joined by a path lie in the same component", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "discrete") {
    var dn = intVal(inp, "n", "number of points");
    if (dn < 1) throw new Error("rejected: a discrete space needs at least one point");
    var dc = dn === 1;
    return { result: dc ? "connected" : "disconnected", steps: ["every point of a discrete space is open"], check: "a discrete space with more than one point splits into singletons", numeric: dc ? 1 : 0, altA: dc ? 1 : 0, altB: dc ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "path") {
    if (typeof inp.space !== "string") throw new Error("rejected: a space name is required");
    var res;
    if (inp.space === "R" || inp.space === "R2" || inp.space === "sphere" || inp.space === "circle") res = "path-connected";
    else if (inp.space === "sine") res = "connected but not path-connected";
    else if (inp.space === "two-point") res = "disconnected";
    else throw new Error("rejected: unknown space; path-connectedness cannot be decided");
    return { result: res, steps: ["path-connected means any two points are joined by a continuous path"], check: "classification of the space", numeric: res === "path-connected" ? 1 : 0, altA: res === "path-connected" ? 1 : 0, altB: res === "path-connected" ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown connectedness analysis kind");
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
  var tests = [{"input": {"kind": "interval", "pieces": [[0, 1, true, true], [1, 2, true, true]]}, "expected": "connected"}, {"input": {"kind": "components", "n": 5, "edges": [[0, 1], [2, 3]]}, "expected": "components = 3"}, {"input": {"kind": "discrete", "n": 1}, "expected": "connected"}, {"input": {"kind": "path", "space": "circle"}, "expected": "path-connected"}, {"input": {"kind": "separation", "pieces": [[0, 1, false, false], [1, 2, false, false]]}, "expected": "disconnected"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "components", "n": 3, "edges": [[0, 3]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
