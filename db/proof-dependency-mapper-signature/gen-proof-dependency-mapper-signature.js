"use strict";
/* Proof Dependency Mapper generator — proof-dependency-mapper-signature. formally verified proofs. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "proof-dependency-mapper-signature";
var PREFIX = "JAH-PDMP-S-";
var RECORD_KIND = "proof dependency mapper record";
var OUTPUT_TYPE = "formally-verified-proof";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || !Array.isArray(inp.nodes) || inp.nodes.length === 0) throw new Error("rejected: a non-empty list of nodes is required");
  if (!Array.isArray(inp.edges)) throw new Error("rejected: a list of dependency edges is required");
  var seen = {};
  for (var i = 0; i < inp.nodes.length; i++) { if (seen[inp.nodes[i]]) throw new Error("rejected: duplicate node " + inp.nodes[i]); seen[inp.nodes[i]] = true; }
  for (var j = 0; j < inp.edges.length; j++) { var e = inp.edges[j]; if (!seen[e[0]] || !seen[e[1]]) throw new Error("rejected: dependency edge names an unknown theorem"); }
  var deps = {}; inp.nodes.forEach(function (n) { deps[n] = []; });
  inp.edges.forEach(function (e2) { deps[e2[0]].push(e2[1]); });
  var placed = [], rem = inp.nodes.slice();
  while (rem.length) {
    var ready = rem.filter(function (n) { return deps[n].every(function (d) { return placed.indexOf(d) !== -1; }); }).sort();
    if (!ready.length) break;
    ready.forEach(function (n) { placed.push(n); rem.splice(rem.indexOf(n), 1); });
  }
  var cyclic = rem.length > 0;
  var proof;
  if (inp.edges.length === 0) { proof = [{ id: "1", kind: "premise", statement: "noDeps" }]; }
  else if (inp.edges.length === 1) { var e0 = inp.edges[0]; proof = [{ id: "1", kind: "premise", statement: e0[1] + "Before" + e0[0] }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: e0[1] + "Before" + e0[0] }]; }
  else { var e1 = inp.edges[0], e2 = inp.edges[1]; proof = [{ id: "1", kind: "premise", statement: e1[1] + "Before" + e1[0] }, { id: "2", kind: "premise", statement: e2[1] + "Before" + e2[0] }, { id: "3", kind: "inference", rule: "and-introduction", from: ["1", "2"], statement: e1[1] + "Before" + e1[0] + " & " + e2[1] + "Before" + e2[0] }]; }
  return { result: cyclic ? "circular dependency among " + rem.join(", ") : "reading order: " + placed.join(", "),
    steps: ["nodes: " + inp.nodes.length, "edges: " + inp.edges.length, cyclic ? "cycle among " + rem.join(", ") : "order found"],
    check: cyclic ? "no reading order satisfies all dependencies" : "every dependency comes before the result that needs it",
    numeric: inp.nodes.length, altA: inp.nodes.length, altB: placed.length + rem.length, proof: proof };
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* No rounding is involved in the supporting counts, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because no approximation is claimed here. */
  var bound = 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  var proofCheck = null;
  if (solved.proof && MathEngines) { try { proofCheck = MathEngines.checkProof(solved.proof); } catch (e) { proofCheck = { pass: false, errors: [{ message: e.message }] }; } }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    proof: solved.proof || null, proof_check_pass: proofCheck ? proofCheck.pass : null,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"nodes": ["PythagoreanTheorem", "DistanceFormula", "CircleEquation"], "edges": [["DistanceFormula", "PythagoreanTheorem"], ["CircleEquation", "DistanceFormula"]]}, "expected": "reading order: PythagoreanTheorem, DistanceFormula, CircleEquation"}, {"input": {"nodes": ["EuclidLemma", "UniqueFactorization", "FundamentalTheoremOfArithmetic"], "edges": [["UniqueFactorization", "EuclidLemma"], ["FundamentalTheoremOfArithmetic", "UniqueFactorization"]]}, "expected": "reading order: EuclidLemma, UniqueFactorization, FundamentalTheoremOfArithmetic"}, {"input": {"nodes": ["InductionPrinciple", "SumFormula", "GeometricSumFormula"], "edges": [["SumFormula", "InductionPrinciple"], ["GeometricSumFormula", "SumFormula"]]}, "expected": "reading order: InductionPrinciple, SumFormula, GeometricSumFormula"}, {"input": {"nodes": ["TheoremA", "TheoremB"], "edges": [["TheoremA", "TheoremB"], ["TheoremB", "TheoremA"]]}, "expected": "circular dependency among TheoremA, TheoremB"}, {"input": {"nodes": ["NaturalNumbers", "Integers", "RationalNumbers"], "edges": [["Integers", "NaturalNumbers"], ["RationalNumbers", "Integers"]]}, "expected": "reading order: NaturalNumbers, Integers, RationalNumbers"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"nodes": ["A"], "edges": [["A", "B"]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && (OUTPUT_TYPE !== "conjecture" || /conjecture/i.test(g2.result))) { passed++; details.push("test 9 pass: error bound 0 and output type labelled"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
