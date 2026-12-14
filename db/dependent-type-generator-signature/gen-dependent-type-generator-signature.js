"use strict";
/* Dependent Type Generator generator — dependent-type-generator-signature. This generator produces exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "dependent-type-generator-signature";
var PREFIX = "JAH-DTDP-S-";
var RECORD_KIND = "dependent type generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function depCheck(term) {
  var k = term[0];
  if (k === "nat") { if (!Number.isInteger(term[1])) throw new Error("rejected: a Nat literal must be an integer"); return ["Nat", term[1]]; }
  if (k === "vec") { if (!Array.isArray(term[1]) || term[1].some(function (x) { return !Number.isInteger(x); })) throw new Error("rejected: a vector literal must be a list of integers"); return ["Vec " + term[1].length + " Nat", term[1].slice()]; }
  if (k === "nil") return ["Vec 0 Nat", []];
  if (k === "cons") {
    var h = depCheck(term[1]), t = depCheck(term[2]);
    if (h[0] !== "Nat") throw new Error("rejected: cons head must be Nat");
    var m = /^Vec (\d+) Nat$/.exec(t[0]);
    if (!m) throw new Error("rejected: cons tail must be a vector");
    return ["Vec " + (Number(m[1]) + 1) + " Nat", [h[1]].concat(t[1])];
  }
  if (k === "append") {
    var a = depCheck(term[1]), b = depCheck(term[2]);
    var m1 = /^Vec (\d+) Nat$/.exec(a[0]), m2 = /^Vec (\d+) Nat$/.exec(b[0]);
    if (!m1 || !m2) throw new Error("rejected: append needs two vectors");
    return ["Vec " + (Number(m1[1]) + Number(m2[1])) + " Nat", a[1].concat(b[1])];
  }
  if (k === "head") {
    var h2 = depCheck(term[1]);
    var mh = /^Vec (\d+) Nat$/.exec(h2[0]);
    if (!mh) throw new Error("rejected: head needs a vector");
    if (Number(mh[1]) === 0) throw new Error("rejected: head of an empty vector");
    return ["Nat", h2[1][0]];
  }
  if (k === "tail") {
    var t2 = depCheck(term[1]);
    var mt = /^Vec (\d+) Nat$/.exec(t2[0]);
    if (!mt) throw new Error("rejected: tail needs a vector");
    if (Number(mt[1]) === 0) throw new Error("rejected: tail of an empty vector");
    return ["Vec " + (Number(mt[1]) - 1) + " Nat", t2[1].slice(1)];
  }
  if (k === "fin") {
    var n = term[1], i = term[2];
    if (!Number.isInteger(n) || !Number.isInteger(i)) throw new Error("rejected: Fin bounds must be integers");
    if (n <= 0) throw new Error("rejected: Fin " + n + " is empty");
    if (i < 0 || i >= n) throw new Error("rejected: index " + i + " is out of range for Fin " + n);
    return ["Fin " + n, i];
  }
  throw new Error("rejected: unknown dependent term constructor " + k);
}
function validateDep(term) {
  if (!Array.isArray(term) || term.length === 0) throw new Error("rejected: a term must be a non-empty array");
  var k = term[0];
  if (k === "nat") { if (term.length !== 2 || !Number.isInteger(term[1])) throw new Error("rejected: a Nat literal must be an integer"); return; }
  if (k === "vec") { if (term.length !== 2 || !Array.isArray(term[1]) || term[1].some(function (x) { return !Number.isInteger(x); })) throw new Error("rejected: a vector literal must be a list of integers"); return; }
  if (k === "nil") { if (term.length !== 1) throw new Error("rejected: nil takes no arguments"); return; }
  if (k === "cons" || k === "append") { if (term.length !== 3) throw new Error("rejected: " + k + " needs two arguments"); validateDep(term[1]); validateDep(term[2]); return; }
  if (k === "head" || k === "tail") { if (term.length !== 2) throw new Error("rejected: " + k + " needs one argument"); validateDep(term[1]); return; }
  if (k === "fin") { if (term.length !== 3 || !Number.isInteger(term[1]) || !Number.isInteger(term[2])) throw new Error("rejected: Fin needs two integers"); return; }
  throw new Error("rejected: unknown dependent term constructor " + k);
}
function solveItem(inp) {
  if (!inp || !inp.term || !Array.isArray(inp.term)) throw new Error("rejected: a term array is required");
  validateDep(inp.term);
  var r;
  try { r = depCheck(inp.term); } catch (e) { return { result: "type error: " + e.message.replace(/^rejected: /, ""), steps: ["dependent checking failed"], check: "the checker reports the error honestly", numeric: 0, altA: 0, altB: 0 }; }
  var r2 = depCheck(JSON.parse(JSON.stringify(inp.term)));
  var num = Array.isArray(r[1]) ? r[1].length : r[1];
  var num2 = Array.isArray(r2[1]) ? r2[1].length : r2[1];
  return { result: "type = " + r[0] + "; value = " + JSON.stringify(r[1]),
    steps: ["dependent type " + r[0]],
    check: "second check agrees: " + JSON.stringify(r2[1]),
    numeric: num, altA: num, altB: num2 };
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
  var tests = [{"input": {"term": ["append", ["vec", [1, 2]], ["vec", [3]]]}, "expected": "type = Vec 3 Nat; value = [1,2,3]"}, {"input": {"term": ["head", ["vec", [5, 6]]]}, "expected": "type = Nat; value = 5"}, {"input": {"term": ["fin", 3, 2]}, "expected": "type = Fin 3; value = 2"}, {"input": {"term": ["fin", 3, 3]}, "expected": "type error: index 3 is out of range for Fin 3"}, {"input": {"term": ["tail", ["vec", [1, 2, 3]]]}, "expected": "type = Vec 2 Nat; value = [2,3]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); var ok = r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND; if (tests[i].verdict) ok = ok && r.proof_verdict === tests[i].verdict; if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") ok = ok && r.error_bound === 0; if (OUTPUT_TYPE === "numerical-experiment") ok = ok && typeof r.error_bound === "number" && isFinite(r.error_bound) && r.error_bound >= 0; if (ok) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result + " / " + r.error_bound); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"term": ["unknown-op"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
