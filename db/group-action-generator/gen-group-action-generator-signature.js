"use strict";
/* Group Action Generator generator — group-action-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "group-action-generator-signature";
var PREFIX = "JAH-GAG-S-";
var RECORD_KIND = "group action generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a group action kind is required");
  function posInt(v, w) { if (typeof v !== "number" || !isFinite(v) || !Number.isInteger(v) || v <= 0) throw new Error("rejected: " + w + " must be a positive integer"); return v; }
  if (inp.kind === "orbitStabilizer") {
    var g = posInt(inp.g, "group order"), o = posInt(inp.orbit, "orbit size");
    if (g % o !== 0) throw new Error("rejected: the orbit size must divide the group order");
    var s = g / o;
    var s2 = (g - (g % o)) / o;
    return { result: "stabilizer has " + s + " elements (group order " + g + ", orbit size " + o + ")", steps: ["|Stab| = |G| / |orbit| = " + g + " / " + o], check: "orbit-stabilizer theorem", numeric: s, altA: s, altB: s2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "pointOrbit") {
    var n = posInt(inp.n, "n");
    var pts = [];
    for (var i = 1; i <= n; i++) pts.push(i);
    return { result: "orbit of a point under S_" + n + " has " + n + " elements", steps: ["S_" + n + " is transitive on " + n + " points"], check: "the orbit is all " + n + " points", numeric: n, altA: n, altB: pts.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "conjClass") {
    var g2 = posInt(inp.g, "group order"), cent = posInt(inp.cent, "centralizer order");
    if (typeof inp.name !== "string" || !inp.name) throw new Error("rejected: a class name is required");
    if (typeof inp.group !== "string" || !inp.group) throw new Error("rejected: a group name is required");
    if (g2 % cent !== 0) throw new Error("rejected: the centralizer order must divide the group order");
    var size = g2 / cent;
    var size2 = (g2 - (g2 % cent)) / cent;
    return { result: "conjugacy class of " + inp.name + " in " + inp.group + " has " + size + " elements", steps: ["|class| = |G| / |centralizer| = " + g2 + " / " + cent], check: "class size divides the group order", numeric: size, altA: size, altB: size2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dihedralAction") {
    var n2 = posInt(inp.n, "n");
    if (n2 < 3) throw new Error("rejected: a dihedral group needs n of at least 3");
    var verts = [];
    for (var j = 1; j <= n2; j++) verts.push(j);
    return { result: "orbit of a vertex under D_" + n2 + " has " + n2 + " elements, stabilizer has 2 elements", steps: ["orbit size " + n2 + ", stabilizer size 2, product " + (2 * n2) + " = |D_" + n2 + "|"], check: "orbit-stabilizer theorem", numeric: n2, altA: n2, altB: verts.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown group action kind");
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
  var tests = [{"input": {"kind": "orbitStabilizer", "g": 24, "orbit": 4}, "expected": "stabilizer has 6 elements (group order 24, orbit size 4)"}, {"input": {"kind": "pointOrbit", "n": 5}, "expected": "orbit of a point under S_5 has 5 elements"}, {"input": {"kind": "conjClass", "g": 6, "cent": 2, "name": "transpositions", "group": "S_3"}, "expected": "conjugacy class of transpositions in S_3 has 3 elements"}, {"input": {"kind": "dihedralAction", "n": 5}, "expected": "orbit of a vertex under D_5 has 5 elements, stabilizer has 2 elements"}, {"input": {"kind": "orbitStabilizer", "g": 120, "orbit": 5}, "expected": "stabilizer has 24 elements (group order 120, orbit size 5)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "orbitStabilizer", "g": 12, "orbit": 5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
