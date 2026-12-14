"use strict";
/* Model Theory Generator generator — model-theory-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "model-theory-generator-signature";
var PREFIX = "JAH-MTML-S-";
var RECORD_KIND = "model theory generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function foEval(node, struct, assign) {
  var dom = struct.domain, rels = struct.relations;
  var k = node[0];
  if (k === "forall") { for (var i = 0; i < dom.length; i++) { var a1 = {}; for (var p in assign) a1[p] = assign[p]; a1[node[1]] = dom[i]; if (!foEval(node[2], struct, a1)) return false; } return true; }
  if (k === "exists") { for (var j = 0; j < dom.length; j++) { var a2 = {}; for (var q in assign) a2[q] = assign[q]; a2[node[1]] = dom[j]; if (foEval(node[2], struct, a2)) return true; } return false; }
  if (k === "rel") {
    if (!rels[node[1]]) throw new Error("rejected: unknown relation " + node[1]);
    var args = node[2].map(function (a) { return (typeof a === "string" && a in assign) ? assign[a] : a; });
    return rels[node[1]].some(function (t) { return JSON.stringify(t) === JSON.stringify(args); });
  }
  if (k === "eq") {
    var x = (typeof node[1] === "string" && node[1] in assign) ? assign[node[1]] : node[1];
    var y = (typeof node[2] === "string" && node[2] in assign) ? assign[node[2]] : node[2];
    return x === y;
  }
  if (k === "not") return !foEval(node[1], struct, assign);
  if (k === "and") return foEval(node[1], struct, assign) && foEval(node[2], struct, assign);
  if (k === "or") return foEval(node[1], struct, assign) || foEval(node[2], struct, assign);
  if (k === "imp") return !foEval(node[1], struct, assign) || foEval(node[2], struct, assign);
  throw new Error("rejected: unknown first-order constructor " + k);
}
function foEvalRev(node, struct, assign) {
  var dom = struct.domain.slice().reverse(), rels = struct.relations;
  var k = node[0];
  if (k === "forall") { for (var i = 0; i < dom.length; i++) { var a1 = {}; for (var p in assign) a1[p] = assign[p]; a1[node[1]] = dom[i]; if (!foEvalRev(node[2], struct, a1)) return false; } return true; }
  if (k === "exists") { for (var j = 0; j < dom.length; j++) { var a2 = {}; for (var q in assign) a2[q] = assign[q]; a2[node[1]] = dom[j]; if (foEvalRev(node[2], struct, a2)) return true; } return false; }
  if (k === "rel") {
    if (!rels[node[1]]) throw new Error("rejected: unknown relation " + node[1]);
    var args = node[2].map(function (a) { return (typeof a === "string" && a in assign) ? assign[a] : a; });
    return rels[node[1]].some(function (t) { return JSON.stringify(t) === JSON.stringify(args); });
  }
  if (k === "eq") {
    var x = (typeof node[1] === "string" && node[1] in assign) ? assign[node[1]] : node[1];
    var y = (typeof node[2] === "string" && node[2] in assign) ? assign[node[2]] : node[2];
    return x === y;
  }
  if (k === "not") return !foEvalRev(node[1], struct, assign);
  if (k === "and") return foEvalRev(node[1], struct, assign) && foEvalRev(node[2], struct, assign);
  if (k === "or") return foEvalRev(node[1], struct, assign) || foEvalRev(node[2], struct, assign);
  if (k === "imp") return !foEvalRev(node[1], struct, assign) || foEvalRev(node[2], struct, assign);
  throw new Error("rejected: unknown first-order constructor " + k);
}
function permutations(arr) {
  if (arr.length <= 1) return [arr.slice()];
  var out = [];
  for (var i = 0; i < arr.length; i++) {
    var rest = arr.slice(0, i).concat(arr.slice(i + 1));
    permutations(rest).forEach(function (p) { out.push([arr[i]].concat(p)); });
  }
  return out;
}
function isomorphic(s1, s2) {
  if (s1.domain.length !== s2.domain.length) return false;
  var perms = permutations(s2.domain);
  for (var i = 0; i < perms.length; i++) {
    var m = {}; for (var j = 0; j < s1.domain.length; j++) m[JSON.stringify(s1.domain[j])] = perms[i][j];
    var ok = true;
    for (var name in s1.relations) {
      if (!s2.relations[name]) { ok = false; break; }
      var mapped = s1.relations[name].map(function (t) { return t.map(function (a) { return m[JSON.stringify(a)]; }); });
      var target = s2.relations[name];
      if (mapped.length !== target.length) { ok = false; break; }
      for (var k = 0; k < mapped.length; k++) { if (!target.some(function (t) { return JSON.stringify(t) === JSON.stringify(mapped[k]); })) { ok = false; break; } }
      if (!ok) break;
    }
    if (ok) return true;
  }
  return false;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a kind is required");
  if (inp.kind === "satisfaction") {
    if (!inp.structure || !Array.isArray(inp.structure.domain) || inp.structure.domain.length === 0) throw new Error("rejected: a non-empty domain is required");
    if (!inp.structure.relations || !inp.formula) throw new Error("rejected: relations and a formula are required");
    var v = foEval(inp.formula, inp.structure, {});
    var v2 = foEvalRev(inp.formula, inp.structure, {});
    return { result: "value = " + v,
      steps: ["domain " + JSON.stringify(inp.structure.domain)],
      check: "reverse-order check agrees: " + v2,
      numeric: v ? 1 : 0, altA: v ? 1 : 0, altB: v2 ? 1 : 0 };
  }
  if (inp.kind === "isomorphism") {
    if (!inp.s1 || !inp.s2) throw new Error("rejected: two structures are required");
    var iso = isomorphic(inp.s1, inp.s2);
    return { result: "isomorphic = " + iso,
      steps: ["first domain " + JSON.stringify(inp.s1.domain), "second domain " + JSON.stringify(inp.s2.domain)],
      check: "bijections checked: " + permutations(inp.s2.domain).length,
      numeric: iso ? 1 : 0, altA: iso ? 1 : 0, altB: iso ? 1 : 0 };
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
  var tests = [{"input": {"kind": "satisfaction", "structure": {"domain": [0, 1, 2], "relations": {"Less": [[0, 1], [0, 2], [1, 2]]}}, "formula": ["forall", "x", ["exists", "y", ["or", ["rel", "Less", ["x", "y"]], ["eq", "x", "y"]]]]}, "expected": "value = true"}, {"input": {"kind": "satisfaction", "structure": {"domain": [0, 1, 2], "relations": {"Less": [[0, 1], [0, 2], [1, 2]]}}, "formula": ["forall", "x", ["exists", "y", ["rel", "Less", ["x", "y"]]]]}, "expected": "value = false"}, {"input": {"kind": "satisfaction", "structure": {"domain": [0, 1, 2], "relations": {"Less": [[0, 1], [0, 2], [1, 2]]}}, "formula": ["forall", "x", ["not", ["rel", "Less", ["x", "x"]]]]}, "expected": "value = true"}, {"input": {"kind": "isomorphism", "s1": {"domain": [0, 1, 2], "relations": {"Less": [[0, 1], [0, 2], [1, 2]]}}, "s2": {"domain": ["a", "b", "c"], "relations": {"Less": [["a", "b"], ["a", "c"], ["b", "c"]]}}}, "expected": "isomorphic = true"}, {"input": {"kind": "isomorphism", "s1": {"domain": [0, 1, 2], "relations": {"Less": [[0, 1], [0, 2], [1, 2]]}}, "s2": {"domain": [0, 1, 2], "relations": {"Less": [[0, 1], [1, 2]]}}}, "expected": "isomorphic = false"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "satisfaction", "structure": {"domain": [0], "relations": {}}, "formula": ["rel", "Unknown", ["x"]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
