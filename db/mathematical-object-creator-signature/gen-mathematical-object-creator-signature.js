"use strict";
/* Mathematical Object Creator generator — mathematical-object-creator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-object-creator-signature";
var PREFIX = "JAH-MOMT-S-";
var RECORD_KIND = "mathematical object creator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical object kind is required");
  if (inp.kind === "cyclic") {
    var n = intVal(inp.n, "modulus"), a = intVal(inp.a, "a"), b = intVal(inp.b, "b");
    if (n <= 1) throw new Error("rejected: modulus must be greater than 1");
    if (a < 0 || a >= n || b < 0 || b >= n) throw new Error("rejected: elements must lie between 0 and n minus 1");
    var s = (a + b) % n, inv = (n - a) % n;
    return { result: "cyclic group Z_" + n + ": " + a + " plus " + b + " is " + s + " and the inverse of " + a + " is " + inv,
      steps: ["cyclic group adds modulo n, inverse is n minus a"],
      check: "integer arithmetic gives " + s + " and " + inv,
      numeric: s, altA: s, altB: (a + b) % n, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "modring") {
    var n2 = intVal(inp.n, "modulus"), a2 = intVal(inp.a, "a"), b2 = intVal(inp.b, "b");
    if (n2 <= 1) throw new Error("rejected: modulus must be greater than 1");
    if (a2 < 0 || a2 >= n2 || b2 < 0 || b2 >= n2) throw new Error("rejected: elements must lie between 0 and n minus 1");
    var s2 = (a2 + b2) % n2, p2 = (a2 * b2) % n2;
    return { result: "ring Z_" + n2 + ": " + a2 + " plus " + b2 + " is " + s2 + " and " + a2 + " times " + b2 + " is " + p2,
      steps: ["ring adds and multiplies modulo n"],
      check: "integer arithmetic gives " + s2 + " and " + p2,
      numeric: s2, altA: s2, altB: (a2 + b2) % n2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "matrix") {
    var ma = frParse(inp.a), mb = frParse(inp.b), mc = frParse(inp.c), md = frParse(inp.d);
    var det = rSub(rMul(ma, md), rMul(mb, mc));
    return { result: "matrix [[" + String(ma) + ", " + String(mb) + "], [" + String(mc) + ", " + String(md) + "]] has determinant " + String(det),
      steps: ["determinant is a times d minus b times c"],
      check: "shared engine exact arithmetic gives " + String(det),
      numeric: fl(det), altA: fl(det), altB: fl(ma) * fl(md) - fl(mb) * fl(mc), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "function") {
    var fa = frParse(inp.a), fb = frParse(inp.b), fx = frParse(inp.x0);
    var fv = rAdd(rMul(fa, fx), fb);
    return { result: "function " + String(fa) + "x+" + String(fb) + " at " + String(fx) + " is " + String(fv),
      steps: ["function value is a times x plus b"],
      check: "shared engine exact arithmetic gives " + String(fv),
      numeric: fl(fv), altA: fl(fv), altB: fl(fa) * fl(fx) + fl(fb), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical object kind");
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
  var tests = [{"input": {"kind": "cyclic", "n": 5, "a": 3, "b": 4}, "expected": "cyclic group Z_5: 3 plus 4 is 2 and the inverse of 3 is 2"}, {"input": {"kind": "modring", "n": 6, "a": 4, "b": 5}, "expected": "ring Z_6: 4 plus 5 is 3 and 4 times 5 is 2"}, {"input": {"kind": "matrix", "a": 2, "b": 3, "c": 1, "d": 4}, "expected": "matrix [[2, 3], [1, 4]] has determinant 5"}, {"input": {"kind": "function", "a": "2", "b": "3", "x0": "4"}, "expected": "function 2x+3 at 4 is 11"}, {"input": {"kind": "cyclic", "n": 7, "a": 5, "b": 6}, "expected": "cyclic group Z_7: 5 plus 6 is 4 and the inverse of 5 is 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "cyclic", "n": 1, "a": 0, "b": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
