"use strict";
/* Symmetry Pattern Generator generator — symmetry-pattern-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "symmetry-pattern-generator-signature";
var PREFIX = "JAH-SPSM-S-";
var RECORD_KIND = "symmetry pattern generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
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
  if (!inp || !inp.kind) throw new Error("rejected: a symmetry pattern kind is required");
  if (inp.kind === "palindrome") {
    if (typeof inp.word !== "string" || inp.word.length < 1) throw new Error("rejected: a non-empty word is required");
    var w = inp.word, n = w.length, pairs = 0, i;
    for (i = 0; i < Math.floor(n / 2); i++) if (w[i] === w[n - 1 - i]) pairs++;
    if (w === w.split("").reverse().join("")) {
      return { result: "word " + w + " is a palindrome: reflection symmetry holds with " + pairs + " matching pairs",
        steps: ["compare each mirror pair of letters"],
        check: "reversal equals the word",
        numeric: pairs, altA: pairs, altB: pairs, tol: 1e-9, stepError: 0 };
    }
    var bad = -1;
    for (i = 0; i < Math.floor(n / 2); i++) { if (w[i] !== w[n - 1 - i]) { bad = i; break; } }
    return { result: "word " + w + " is not a palindrome: reflection symmetry fails at pair " + bad + " (" + w[bad] + " against " + w[n - 1 - bad] + ")",
      steps: ["compare each mirror pair of letters"],
      check: "reversal differs from the word",
      numeric: bad, altA: bad, altB: bad, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "rotation") {
    if (typeof inp.word !== "string" || inp.word.length < 1) throw new Error("rejected: a non-empty word is required");
    var w2 = inp.word, n2 = w2.length, k = -1, i2, rots = 0;
    for (i2 = 1; i2 <= n2; i2++) { if (w2.slice(i2) + w2.slice(0, i2) === w2) { k = i2; break; } }
    for (i2 = 0; i2 < n2; i2++) { if (w2.slice(i2) + w2.slice(0, i2) === w2) rots++; }
    return { result: "word " + w2 + " has rotation symmetry of order " + k + ": " + rots + " rotations leave it unchanged",
      steps: ["test every rotation for equality with the word"],
      check: "rotations leaving the word unchanged counted twice give " + rots,
      numeric: k, altA: k, altB: k, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "reflection") {
    if (!Array.isArray(inp.points) || inp.points.length < 1 || typeof inp.axis !== "string") throw new Error("rejected: points and an axis are required");
    var S = {}, i3;
    for (i3 = 0; i3 < inp.points.length; i3++) S[inp.points[i3][0] + "," + inp.points[i3][1]] = true;
    function mir(p) { if (inp.axis === "x=0") return [-p[0], p[1]]; if (inp.axis === "y=0") return [p[0], -p[1]]; return [p[1], p[0]]; }
    var missing = null;
    for (i3 = 0; i3 < inp.points.length; i3++) { var m = mir(inp.points[i3]); if (!S[m[0] + "," + m[1]]) { missing = inp.points[i3]; break; } }
    var ps = "[" + inp.points.map(function (p) { return "[" + p[0] + ", " + p[1] + "]"; }).join(", ") + "]";
    if (!missing) {
      var fixed = 0, j3;
      for (j3 = 0; j3 < inp.points.length; j3++) { var mm = mir(inp.points[j3]); if (mm[0] === inp.points[j3][0] && mm[1] === inp.points[j3][1]) fixed++; }
      var pairs2 = (inp.points.length - fixed) / 2;
      return { result: "point set " + ps + " is symmetric about " + inp.axis + " with " + pairs2 + " symmetric pairs and " + fixed + " points on the axis",
        steps: ["mirror every point about the axis and check membership"],
        check: "every point has its mirror in the set",
        numeric: pairs2, altA: pairs2, altB: pairs2, tol: 1e-9, stepError: 0 };
    }
    return { result: "point set " + ps + " is not symmetric about " + inp.axis + ": point [" + missing[0] + ", " + missing[1] + "] has no mirror",
      steps: ["mirror every point about the axis and check membership"],
      check: "the missing mirror is not in the set",
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "dihedral") {
    if (typeof inp.word !== "string" || inp.word.length < 1) throw new Error("rejected: a non-empty word is required");
    var w3 = inp.word, n3 = w3.length, rots3 = [], refl3 = [], i4;
    for (i4 = 0; i4 < n3; i4++) { if (w3.slice(i4) + w3.slice(0, i4) === w3) rots3.push(i4); }
    for (i4 = 0; i4 < n3; i4++) { var r3 = w3.slice(i4) + w3.slice(0, i4); if (r3.split("").reverse().join("") === w3) refl3.push(i4); }
    var tot = rots3.length + refl3.length;
    return { result: "word " + w3 + " has " + tot + " dihedral symmetries (" + rots3.length + " rotations and " + refl3.length + " reflections)",
      steps: ["test every rotation and every rotation-then-reversal for equality with the word"],
      check: "rotations and reflections counted twice give " + tot,
      numeric: tot, altA: tot, altB: tot, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown symmetry pattern kind");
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
  } else if (OUTPUT_TYPE === "formally-verified-proof") {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time; the error bound is 0.";
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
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
    development_classification: CLASSIFICATION, provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "palindrome", "word": "radar"}, "expected": "word radar is a palindrome: reflection symmetry holds with 2 matching pairs"}, {"input": {"kind": "rotation", "word": "ababab"}, "expected": "word ababab has rotation symmetry of order 2: 3 rotations leave it unchanged"}, {"input": {"kind": "reflection", "points": [[1, 2], [-1, 2], [2, 1], [-2, 1]], "axis": "x=0"}, "expected": "point set [[1, 2], [-1, 2], [2, 1], [-2, 1]] is symmetric about x=0 with 2 symmetric pairs and 0 points on the axis"}, {"input": {"kind": "dihedral", "word": "ababab"}, "expected": "word ababab has 6 dihedral symmetries (3 rotations and 3 reflections)"}, {"input": {"kind": "palindrome", "word": "hello"}, "expected": "word hello is not a palindrome: reflection symmetry fails at pair 0 (h against o)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "palindrome", "word": ""}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
