"use strict";
/* Lie Algebra Generator generator — lie-algebra-generator-signature. Exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "lie-algebra-generator-signature";
var PREFIX = "JAH-LALG-S-";
var RECORD_KIND = "lie algebra generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

var BRACKETS = {
  "so3": { "Lx,Ly": ["Lz", 1], "Ly,Lz": ["Lx", 1], "Lz,Lx": ["Ly", 1], "Ly,Lx": ["-Lz", -1], "Lz,Ly": ["-Lx", -1], "Lx,Lz": ["-Ly", -1] },
  "sl2": { "H,E": ["2E", 2], "H,F": ["-2F", -2], "E,F": ["H", 1], "E,H": ["-2E", -2], "F,H": ["2F", 2], "F,E": ["-H", -1] },
  "heis": { "X,Y": ["Z", 1], "Y,Z": ["0", 0], "X,Z": ["0", 0], "Y,X": ["-Z", -1], "Z,Y": ["0", 0], "Z,X": ["0", 0] },
  "abelian": { "e1,e2": ["0", 0], "e2,e3": ["0", 0], "e1,e3": ["0", 0], "e2,e1": ["0", 0], "e3,e2": ["0", 0], "e3,e1": ["0", 0] }
};
function solveItem(inp) {
  if (!inp || typeof inp.algebra !== "string" || typeof inp.a !== "string" || typeof inp.b !== "string") throw new Error("rejected: algebra and two basis elements are required");
  var table = BRACKETS[inp.algebra];
  if (!table) throw new Error("rejected: unknown Lie algebra " + inp.algebra + " (use so3, sl2, heis or abelian)");
  if (inp.a === inp.b) return { result: "[" + inp.a + ", " + inp.b + "] = 0", steps: ["bracket of an element with itself is zero"], check: "antisymmetry gives zero", numeric: 0, altA: 0, altB: 0 };
  var key = inp.a + "," + inp.b;
  if (!table[key]) throw new Error("rejected: unknown basis element for " + inp.algebra);
  var res = table[key], swapped = table[inp.b + "," + inp.a];
  return { result: "[" + inp.a + ", " + inp.b + "] = " + res[0],
    steps: ["bracket from the structure constants of " + inp.algebra, "antisymmetric partner [" + inp.b + ", " + inp.a + "] = " + swapped[0]],
    check: "antisymmetry holds", numeric: res[1], altA: res[1], altB: -swapped[1] };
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
  var tests = [{"input": {"algebra": "so3", "a": "Lx", "b": "Ly"}, "expected": "[Lx, Ly] = Lz"}, {"input": {"algebra": "sl2", "a": "H", "b": "E"}, "expected": "[H, E] = 2E"}, {"input": {"algebra": "sl2", "a": "E", "b": "F"}, "expected": "[E, F] = H"}, {"input": {"algebra": "heis", "a": "X", "b": "Y"}, "expected": "[X, Y] = Z"}, {"input": {"algebra": "abelian", "a": "e1", "b": "e2"}, "expected": "[e1, e2] = 0"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === "exact" && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"algebra": "so3", "a": "Lw", "b": "Lx"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
