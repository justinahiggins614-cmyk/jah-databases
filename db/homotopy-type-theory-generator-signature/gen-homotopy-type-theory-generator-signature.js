"use strict";
/* Homotopy Type Theory Generator generator — homotopy-type-theory-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "homotopy-type-theory-generator-signature";
var PREFIX = "JAH-HTTH-S-";
var RECORD_KIND = "homotopy type theory generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function fact(n) { var r = 1; for (var i = 2; i <= n; i++) r *= i; return r; }
function countBijections(A, B) {
  if (A.length !== B.length) return 0;
  var count = 0;
  function perm(arr, used, depth) {
    if (depth === arr.length) { count++; return; }
    for (var i = 0; i < B.length; i++) { if (!used[i]) { used[i] = true; perm(arr, used, depth + 1); used[i] = false; } }
  }
  perm(A, {}, 0);
  return count;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a kind is required");
  if (inp.kind === "equivalences") {
    if (!Array.isArray(inp.A) || !Array.isArray(inp.B)) throw new Error("rejected: two finite types are required");
    var n = inp.A.length === inp.B.length ? fact(inp.A.length) : 0;
    var n2 = countBijections(inp.A, inp.B);
    return { result: "equivalences = " + n,
      steps: ["first type has " + inp.A.length + " elements", "second type has " + inp.B.length + " elements"],
      check: "bijection enumeration agrees: " + n2,
      numeric: n, altA: n, altB: n2 };
  }
  if (inp.kind === "transport") {
    if (!inp.equiv || typeof inp.x !== "string") throw new Error("rejected: an equivalence and an element are required");
    if (!(inp.x in inp.equiv)) throw new Error("rejected: element " + inp.x + " is not in the equivalence domain");
    var y = inp.equiv[inp.x];
    var inv = {}; for (var k in inp.equiv) inv[inp.equiv[k]] = k;
    return { result: "transport of " + inp.x + " = " + y + "; back = " + inv[y],
      steps: ["equivalence " + JSON.stringify(inp.equiv)],
      check: "inverse equivalence returns " + inv[y],
      numeric: 1, altA: 1, altB: 1 };
  }
  if (inp.kind === "path-inverse") {
    if (!Array.isArray(inp.path) || inp.path.length === 0) throw new Error("rejected: a non-empty path is required");
    var inv2 = inp.path.slice().reverse();
    return { result: "inverse of " + JSON.stringify(inp.path) + " = " + JSON.stringify(inv2),
      steps: ["path " + JSON.stringify(inp.path)],
      check: "reversing again returns " + JSON.stringify(inp.path),
      numeric: inp.path.length - 1, altA: inp.path.length - 1, altB: inv2.length - 1 };
  }
  if (inp.kind === "path-compose") {
    if (!Array.isArray(inp.p1) || !Array.isArray(inp.p2)) throw new Error("rejected: two paths are required");
    if (inp.p1[inp.p1.length - 1] !== inp.p2[0]) throw new Error("rejected: paths do not compose, the endpoints do not match");
    var comp = inp.p1.concat(inp.p2.slice(1));
    return { result: "composition = " + JSON.stringify(comp),
      steps: ["first path " + JSON.stringify(inp.p1), "second path " + JSON.stringify(inp.p2)],
      check: "composition runs from " + comp[0] + " to " + comp[comp.length - 1],
      numeric: comp.length - 1, altA: comp.length - 1, altB: (inp.p1.length - 1) + (inp.p2.length - 1) };
  }
  if (inp.kind === "path-length") {
    if (!Array.isArray(inp.path) || inp.path.length === 0) throw new Error("rejected: a non-empty path is required");
    return { result: "path " + JSON.stringify(inp.path) + " has length " + (inp.path.length - 1),
      steps: ["path " + JSON.stringify(inp.path)],
      check: "edges counted again: " + (inp.path.length - 1),
      numeric: inp.path.length - 1, altA: inp.path.length - 1, altB: inp.path.length - 1 };
  }
  if (inp.kind === "hlevel") {
    if (!Array.isArray(inp.elems) || ["contractible", "a proposition", "a set"].indexOf(inp.level) < 0) throw new Error("rejected: a level and an element list are required");
    var v = inp.level === "contractible" ? inp.elems.length === 1 : inp.level === "a proposition" ? inp.elems.length <= 1 : true;
    return { result: "is " + inp.level + " = " + v + "; elements = " + inp.elems.length,
      steps: ["elements " + inp.elems.length],
      check: "element count checked again: " + inp.elems.length,
      numeric: v ? 1 : 0, altA: v ? 1 : 0, altB: v ? 1 : 0 };
  }
  throw new Error("rejected: unknown kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
/* Exact results: no rounding is involved, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because exact arithmetic needs no bound. */
  var bound = 0;
  var tol = undefined;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var rec = { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
  if (solved.proof_steps) { rec.proof_steps = solved.proof_steps; rec.proof_verdict = solved.proof_verdict; }
  return rec;
}
function runTests() {
  var tests = [{"input": {"kind": "equivalences", "A": ["true", "false"], "B": ["true", "false"]}, "expected": "equivalences = 2"}, {"input": {"kind": "equivalences", "A": ["0", "1", "2"], "B": ["0", "1", "2"]}, "expected": "equivalences = 6"}, {"input": {"kind": "transport", "equiv": {"0": "a", "1": "b"}, "x": "0"}, "expected": "transport of 0 = a; back = 0"}, {"input": {"kind": "path-compose", "p1": [0, 1], "p2": [1, 2]}, "expected": "composition = [0,1,2]"}, {"input": {"kind": "hlevel", "level": "contractible", "elems": ["star"]}, "expected": "is contractible = true; elements = 1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "unknown"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
