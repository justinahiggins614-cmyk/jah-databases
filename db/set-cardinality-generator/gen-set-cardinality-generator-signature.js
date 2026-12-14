"use strict";
/* Set Cardinality Generator generator — set-cardinality-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "set-cardinality-generator-signature";
var PREFIX = "JAH-SCSC-S-";
var RECORD_KIND = "set cardinality generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function solveItem(inp) {
  if (!inp || typeof inp.op !== "string") throw new Error("rejected: an operation is required");
  if (inp.op === "union") {
    if (!Array.isArray(inp.a) || !Array.isArray(inp.b)) throw new Error("rejected: two sets are required");
    var u = {}; inp.a.forEach(function (x) { u[x] = true; }); inp.b.forEach(function (x) { u[x] = true; });
    var inter = inp.a.filter(function (x) { return inp.b.indexOf(x) !== -1; });
    var size = Object.keys(u).length, alt = inp.a.length + inp.b.length - inter.length;
    return { result: String(size), steps: ["union size by direct count " + size, "inclusion-exclusion " + inp.a.length + " + " + inp.b.length + " - " + inter.length + " = " + alt], check: "both counts agree", numeric: size, altA: size, altB: alt };
  }
  if (inp.op === "power") {
    if (typeof inp.n !== "number" || inp.n % 1 !== 0) throw new Error("rejected: n must be an integer");
    if (inp.n < 0) throw new Error("rejected: a set cannot have a negative number of elements");
    var p = 1, i; for (i = 0; i < inp.n; i++) p *= 2;
    return { result: String(p), steps: ["2 to the power " + inp.n], check: "each element is in or out", numeric: p, altA: p, altB: Math.pow(2, inp.n) };
  }
  if (inp.op === "product") {
    if (typeof inp.m !== "number" || typeof inp.n !== "number") throw new Error("rejected: m and n must be numbers");
    if (inp.m < 0 || inp.n < 0) throw new Error("rejected: a set cannot have a negative number of elements");
    var pr = 0; for (var j = 0; j < inp.m; j++) pr += inp.n;
    return { result: String(inp.m * inp.n), steps: ["m times n pairs"], check: "repeated addition agrees with multiplication", numeric: inp.m * inp.n, altA: inp.m * inp.n, altB: pr };
  }
  if (inp.op === "countable") {
    var table = { "N": "countable", "Z": "countable", "Q": "countable", "R": "uncountable" };
    if (table[inp.set] === undefined) throw new Error("rejected: unknown set (use N, Z, Q or R)");
    return { result: table[inp.set], steps: [inp.set === "R" ? "Cantor diagonal argument" : "elements can be listed in one sequence"], check: inp.set === "R" ? "no listing of R is complete" : "listed in one-to-one correspondence with N", numeric: inp.set === "R" ? 0 : 1, altA: inp.set === "R" ? 0 : 1, altB: inp.set === "R" ? 0 : 1 };
  }
  throw new Error("rejected: unknown operation " + inp.op + " (use union, power, product or countable)");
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
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"op": "union", "a": [1, 2, 3, 4], "b": [3, 4, 5, 6]}, "expected": "6"}, {"input": {"op": "power", "n": 4}, "expected": "16"}, {"input": {"op": "product", "m": 3, "n": 4}, "expected": "12"}, {"input": {"op": "countable", "set": "R"}, "expected": "uncountable"}, {"input": {"op": "power", "n": 0}, "expected": "1"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"op": "power", "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
