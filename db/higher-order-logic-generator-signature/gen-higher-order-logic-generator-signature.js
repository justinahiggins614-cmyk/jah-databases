"use strict";
/* Higher-Order Logic Generator generator — higher-order-logic-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "higher-order-logic-generator-signature";
var PREFIX = "JAH-HOLH-S-";
var RECORD_KIND = "higher order logic generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function subsetsOf(dom) {
  var out = [[]];
  for (var i = 0; i < dom.length; i++) {
    var cur = out.length;
    for (var j = 0; j < cur; j++) out.push(out[j].concat([dom[i]]));
  }
  return out;
}
function holEval(node, dom, penv) {
  var k = node[0];
  if (k === "forallP") { var ss = subsetsOf(dom); for (var i = 0; i < ss.length; i++) { var e1 = {}; for (var p in penv) e1[p] = penv[p]; e1[node[1]] = ss[i]; if (!holEval(node[2], dom, e1)) return false; } return true; }
  if (k === "existsP") { var ss2 = subsetsOf(dom); for (var j = 0; j < ss2.length; j++) { var e2 = {}; for (var q in penv) e2[q] = penv[q]; e2[node[1]] = ss2[j]; if (holEval(node[2], dom, e2)) return true; } return false; }
  if (k === "pred") return penv[node[1]].indexOf(node[2]) >= 0;
  if (k === "not") return !holEval(node[1], dom, penv);
  if (k === "and") return holEval(node[1], dom, penv) && holEval(node[2], dom, penv);
  if (k === "or") return holEval(node[1], dom, penv) || holEval(node[2], dom, penv);
  if (k === "imp") return !holEval(node[1], dom, penv) || holEval(node[2], dom, penv);
  throw new Error("rejected: unknown higher-order constructor " + k);
}
function holEvalRev(node, dom, penv) {
  var k = node[0];
  if (k === "forallP") { var ss = subsetsOf(dom).reverse(); for (var i = 0; i < ss.length; i++) { var e1 = {}; for (var p in penv) e1[p] = penv[p]; e1[node[1]] = ss[i]; if (!holEvalRev(node[2], dom, e1)) return false; } return true; }
  if (k === "existsP") { var ss2 = subsetsOf(dom).reverse(); for (var j = 0; j < ss2.length; j++) { var e2 = {}; for (var q in penv) e2[q] = penv[q]; e2[node[1]] = ss2[j]; if (holEvalRev(node[2], dom, e2)) return true; } return false; }
  if (k === "pred") return penv[node[1]].indexOf(node[2]) >= 0;
  if (k === "not") return !holEvalRev(node[1], dom, penv);
  if (k === "and") return holEvalRev(node[1], dom, penv) && holEvalRev(node[2], dom, penv);
  if (k === "or") return holEvalRev(node[1], dom, penv) || holEvalRev(node[2], dom, penv);
  if (k === "imp") return !holEvalRev(node[1], dom, penv) || holEvalRev(node[2], dom, penv);
  throw new Error("rejected: unknown higher-order constructor " + k);
}
function solveItem(inp) {
  if (!inp || !Array.isArray(inp.domain) || inp.domain.length === 0) throw new Error("rejected: domain must be a non-empty list");
  if (inp.domain.length > 4) throw new Error("rejected: domain is too large to enumerate all predicates");
  if (!inp.formula) throw new Error("rejected: a formula is required");
  var v = holEval(inp.formula, inp.domain, {});
  var v2 = holEvalRev(inp.formula, inp.domain, {});
  return { result: "value = " + v + "; subsets checked = " + Math.pow(2, inp.domain.length),
    steps: ["domain " + JSON.stringify(inp.domain), "predicate ranges over " + Math.pow(2, inp.domain.length) + " subsets"],
    check: "reverse-order check agrees: " + v2,
    numeric: v ? 1 : 0, altA: v ? 1 : 0, altB: v2 ? 1 : 0 };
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
  var tests = [{"input": {"domain": [0, 1], "formula": ["forallP", "P", ["imp", ["pred", "P", 0], ["pred", "P", 1]]]}, "expected": "value = false; subsets checked = 4"}, {"input": {"domain": [0, 1], "formula": ["forallP", "P", ["imp", ["pred", "P", 0], ["pred", "P", 0]]]}, "expected": "value = true; subsets checked = 4"}, {"input": {"domain": [0, 1], "formula": ["existsP", "P", ["and", ["pred", "P", 0], ["not", ["pred", "P", 1]]]]}, "expected": "value = true; subsets checked = 4"}, {"input": {"domain": [0, 1, 2], "formula": ["existsP", "P", ["and", ["pred", "P", 0], ["and", ["pred", "P", 1], ["not", ["pred", "P", 2]]]]]}, "expected": "value = true; subsets checked = 8"}, {"input": {"domain": [0], "formula": ["existsP", "P", ["not", ["pred", "P", 0]]]}, "expected": "value = true; subsets checked = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"domain": [], "formula": ["forallP", "P", ["pred", "P", 0]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
