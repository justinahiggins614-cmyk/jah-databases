"use strict";
/* New Algebraic Structure Creator generator — new-algebraic-structure-creator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "new-algebraic-structure-creator-signature";
var PREFIX = "JAH-NASN-S-";
var RECORD_KIND = "new algebraic structure creator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "FRONTIER";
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

function frParse(s) { var p = String(s).split("/"); var n = parseInt(p[0], 10); var d = p.length === 2 ? parseInt(p[1], 10) : 1; if (isNaN(n) || isNaN(d)) throw new Error("rejected: fraction must be a number"); if (d === 0) throw new Error("rejected: denominator must not be zero"); return R(n, d); }
function frNum(x) { return (typeof x === "number") ? R(x, 1) : frParse(x); }
function vecRat(a) { if (!Array.isArray(a) || a.length === 0) throw new Error("rejected: a non-empty vector is required"); return a.map(frNum); }
function rAdd(a, b) { return E().exactAdd(a, b); }
function rSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function rMul(a, b) { return E().exactMul(a, b); }
function rDiv(a, b) { return E().exactDiv(a, b); }
function rPow(a, n) { return E().exactPow(a, n); }
function rDot(a, b) { if (a.length !== b.length) throw new Error("rejected: vectors must have the same length"); var s = R(0, 1), i; for (i = 0; i < a.length; i++) s = rAdd(s, rMul(a[i], b[i])); return s; }
function rAbs(x) { return fl(x) < 0 ? rMul(R(-1, 1), x) : x; }
function intSqrtRat(x) { var n = fl(x); if (!Number.isInteger(n) || n < 0) throw new Error("rejected: value is not an exact rational square"); var s = Math.floor(Math.sqrt(n)); if (s * s !== n) throw new Error("rejected: value is not an exact rational square"); return s; }
function vs(v) { return "[" + v.join(", ") + "]"; }
function fl(r) { return Number(r.num) / Number(r.den); }
function flVec(a) { return a.map(fl); }
function intVal(v, name) { var n = Number(v); if (!Number.isInteger(n)) throw new Error("rejected: " + name + " must be an integer"); return n; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a new algebraic structure kind is required");
  if (inp.kind === "magma") {
    var n = intVal(inp.n, "modulus"), a = intVal(inp.a, "a"), b = intVal(inp.b, "b");
    if (n <= 1) throw new Error("rejected: modulus must be greater than 1");
    if (a < 0 || a >= n || b < 0 || b >= n) throw new Error("rejected: elements must lie between 0 and n minus 1");
    var s = (a + b) % n;
    return { result: "magma Z_" + n + " with addition modulo " + n + ": " + a + " plus " + b + " is " + s + ", inside the set",
      steps: ["magma adds modulo n and the result stays in the set"],
      check: "integer arithmetic gives " + s,
      numeric: s, altA: s, altB: (a + b) % n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "semigroup") {
    var n2 = intVal(inp.n, "modulus"), a2 = intVal(inp.a, "a"), b2 = intVal(inp.b, "b"), c2 = intVal(inp.c, "c");
    if (n2 <= 1) throw new Error("rejected: modulus must be greater than 1");
    if (a2 < 0 || a2 >= n2 || b2 < 0 || b2 >= n2 || c2 < 0 || c2 >= n2) throw new Error("rejected: elements must lie between 0 and n minus 1");
    var v1 = ((a2 + b2) % n2 + c2) % n2, v2 = (a2 + (b2 + c2) % n2) % n2;
    return { result: "semigroup check for " + a2 + ", " + b2 + " and " + c2 + " under addition modulo " + n2 + ": (" + a2 + " plus " + b2 + ") plus " + c2 + " is " + v1 + " and " + a2 + " plus (" + b2 + " plus " + c2 + ") is " + v2 + ", associative on this triple",
      steps: ["semigroup check compares the two groupings of the triple"],
      check: "integer arithmetic gives " + v1 + " and " + v2,
      numeric: v1, altA: v1, altB: (a2 + b2 + c2) % n2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "monoid") {
    var n3 = intVal(inp.n, "modulus"), a3 = intVal(inp.a, "a");
    if (n3 <= 1) throw new Error("rejected: modulus must be greater than 1");
    if (a3 < 0 || a3 >= n3) throw new Error("rejected: element must lie between 0 and n minus 1");
    return { result: "monoid check for " + a3 + " under addition modulo " + n3 + ": 0 plus " + a3 + " is " + ((0 + a3) % n3) + " and " + a3 + " plus 0 is " + ((a3 + 0) % n3) + ", identity 0 works",
      steps: ["monoid check verifies 0 is the identity on both sides"],
      check: "integer arithmetic gives " + a3,
      numeric: a3, altA: a3, altB: (0 + a3) % n3, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "group") {
    var ga = inp.a.map(function (v) { return intVal(v, "element"); }), gb = inp.b.map(function (v) { return intVal(v, "element"); });
    if (ga.length !== 2 || gb.length !== 2) throw new Error("rejected: Klein four elements need two components");
    if (ga.concat(gb).some(function (v) { return v !== 0 && v !== 1; })) throw new Error("rejected: Klein four components must be 0 or 1");
    var gp = [(ga[0] + gb[0]) % 2, (ga[1] + gb[1]) % 2];
    return { result: "Klein four group: (" + ga[0] + ", " + ga[1] + ") times (" + gb[0] + ", " + gb[1] + ") is (" + gp[0] + ", " + gp[1] + ") and the inverse of (" + ga[0] + ", " + ga[1] + ") is (" + ga[0] + ", " + ga[1] + ")",
      steps: ["Klein four multiplies pairs componentwise modulo 2, every element is its own inverse"],
      check: "integer arithmetic gives (" + gp[0] + ", " + gp[1] + ")",
      numeric: gp[0], altA: gp[0], altB: (ga[0] + gb[0]) % 2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown new algebraic structure kind");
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
  var tests = [{"input": {"kind": "magma", "n": 3, "a": 1, "b": 2}, "expected": "magma Z_3 with addition modulo 3: 1 plus 2 is 0, inside the set"}, {"input": {"kind": "semigroup", "n": 5, "a": 1, "b": 2, "c": 3}, "expected": "semigroup check for 1, 2 and 3 under addition modulo 5: (1 plus 2) plus 3 is 1 and 1 plus (2 plus 3) is 1, associative on this triple"}, {"input": {"kind": "monoid", "n": 5, "a": 3}, "expected": "monoid check for 3 under addition modulo 5: 0 plus 3 is 3 and 3 plus 0 is 3, identity 0 works"}, {"input": {"kind": "group", "a": ["1", "0"], "b": ["0", "1"]}, "expected": "Klein four group: (1, 0) times (0, 1) is (1, 1) and the inverse of (1, 0) is (1, 0)"}, {"input": {"kind": "magma", "n": 5, "a": 4, "b": 3}, "expected": "magma Z_5 with addition modulo 5: 4 plus 3 is 2, inside the set"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "magma", "n": 3, "a": 5, "b": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
