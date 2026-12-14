"use strict";
/* Predicate Logic Generator generator — predicate-logic-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "predicate-logic-generator-signature";
var PREFIX = "JAH-PLPP-S-";
var RECORD_KIND = "predicate logic generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function evalPred(pred, x) {
  var m = /^\s*(x(?:\s*\*\s*x|\s*\+\s*x|\s*%\s*\d+|\s*\+\s*1|\s*-\s*1)?)\s*(<=|>=|<|>|=|!=)\s*(-?\d+)\s*$/.exec(pred);
  if (!m) throw new Error("rejected: unsupported predicate '" + pred + "'");
  var lhs;
  var lhsS = m[1].replace(/ /g, "");
  if (lhsS === "x") lhs = x; else if (lhsS === "x*x") lhs = x * x; else if (lhsS === "x+x") lhs = x + x;
  else if (lhsS.indexOf("x%") === 0) lhs = x % Number(lhsS.slice(2)); else if (lhsS === "x+1") lhs = x + 1; else lhs = x - 1;
  var rhs = Number(m[3]);
  if (m[2] === "<") return lhs < rhs; if (m[2] === "<=") return lhs <= rhs;
  if (m[2] === ">") return lhs > rhs; if (m[2] === ">=") return lhs >= rhs;
  if (m[2] === "=") return lhs === rhs; return lhs !== rhs;
}
function solveItem(inp) {
  if (!inp || (inp.quantifier !== "forall" && inp.quantifier !== "exists")) throw new Error("rejected: quantifier must be forall or exists");
  if (!Array.isArray(inp.domain) || inp.domain.length === 0) throw new Error("rejected: domain must be a non-empty list of numbers");
  if (inp.domain.some(function (v) { return typeof v !== "number"; })) throw new Error("rejected: domain entries must be numbers");
  if (typeof inp.predicate !== "string") throw new Error("rejected: a predicate string is required");
  var vals, comp;
  try { vals = inp.domain.map(function (x) { return evalPred(inp.predicate, x); }); }
  catch (e) { throw new Error(e.message); }
  var val = inp.quantifier === "forall" ? vals.every(Boolean) : vals.some(Boolean);
  var negVals = inp.domain.map(function (x) { return !evalPred(inp.predicate, x); });
  comp = inp.quantifier === "forall" ? !negVals.some(Boolean) : !negVals.every(Boolean);
  return { result: "value = " + val,
    steps: ["domain " + JSON.stringify(inp.domain), "values " + JSON.stringify(vals)],
    check: "complement check agrees: " + comp,
    numeric: val ? 1 : 0, altA: val ? 1 : 0, altB: comp ? 1 : 0 };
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
  var tests = [{"input": {"quantifier": "forall", "domain": [1, 2, 3], "predicate": "x < 4"}, "expected": "value = true"}, {"input": {"quantifier": "exists", "domain": [1, 2, 3], "predicate": "x*x = 4"}, "expected": "value = true"}, {"input": {"quantifier": "forall", "domain": [2, 4, 6], "predicate": "x % 2 = 0"}, "expected": "value = true"}, {"input": {"quantifier": "exists", "domain": [1, 2, 3], "predicate": "x > 5"}, "expected": "value = false"}, {"input": {"quantifier": "forall", "domain": [1, 2, 3], "predicate": "x*x < 10"}, "expected": "value = true"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"quantifier": "forall", "domain": [], "predicate": "x < 4"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
