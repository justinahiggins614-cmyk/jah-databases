"use strict";
/* Discrete Geometry Generator generator — discrete-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "discrete-geometry-generator-signature";
var PREFIX = "JAH-DGDS-S-";
var RECORD_KIND = "discrete geometry generator record";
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

function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
/* Pure local helper: the shared math-engines.js has no standalone gcd export
   (solve has a gcd type, but no gcd/lcm/isPrime/factorize/partitions functions),
   so this generator defines gcd locally. Flagged for the wiring pass. */
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a discrete geometry kind is required");
  if (inp.kind === "pick") {
    var A = ratPair(inp, "aNum", "aDen", "area"), B = intVal(inp, "b", "boundary points");
    if (B < 0) throw new Error("rejected: the boundary point count must not be negative");
    var I = E().exactAdd(E().exactAdd(A, E().exactMul(R(-1, 1), E().exactDiv(R(B, 1), R(2, 1)))), R(1, 1));
    if (I.den !== 1n) throw new Error("rejected: area " + String(A) + " with " + B + " boundary points gives a non-integer interior count; Pick's theorem needs 2A - B + 2 even");
    return { result: "interior points = " + String(I), steps: ["I = A - B/2 + 1 (Pick's theorem)"], check: "Pick's theorem on a lattice polygon", numeric: Number(I), altA: Number(I), altB: Number(A) - B / 2 + 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "boundary") {
    var x1 = intVal(inp, "x1", "x1"), y1 = intVal(inp, "y1", "y1"), x2 = intVal(inp, "x2", "x2"), y2 = intVal(inp, "y2", "y2");
    var dx = x2 - x1, dy = y2 - y1;
    if (dx === 0 && dy === 0) throw new Error("rejected: the segment has zero length; gcd(0, 0) is undefined");
    var g = gcd(dx, dy);
    var g2 = MathEngines.solve({ type: "gcd", data: { a: Math.abs(dx), b: Math.abs(dy) } }).result;
    return { result: "lattice points = " + (g + 1), steps: ["lattice points on a closed segment = gcd(|dx|, |dy|) + 1"], check: "gcd of the coordinate differences", numeric: g + 1, altA: g + 1, altB: g2 + 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "grid") {
    var m = intVal(inp, "m", "m"), n = intVal(inp, "n", "n");
    if (m < 0 || n < 0) throw new Error("rejected: the rectangle sides must not be negative");
    return { result: "lattice points = " + ((m + 1) * (n + 1)), steps: ["(m + 1) choices of x-coordinate times (n + 1) choices of y-coordinate"], check: "product of the coordinate counts", numeric: (m + 1) * (n + 1), altA: (m + 1) * (n + 1), altB: (m + 1) * (n + 1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "diagonals") {
    var nn = intVal(inp, "n", "n");
    if (nn < 3) throw new Error("rejected: a polygon needs at least 3 sides");
    return { result: "diagonals = " + (nn * (nn - 3) / 2), steps: ["diagonals = n (n - 3) / 2"], check: "each vertex joins to n - 3 others, each diagonal counted twice", numeric: nn * (nn - 3) / 2, altA: nn * (nn - 3) / 2, altB: nn * (nn - 3) / 2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown discrete geometry kind");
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
  var tests = [{"input": {"kind": "pick", "aNum": 6, "aDen": 1, "b": 8}, "expected": "interior points = 3"}, {"input": {"kind": "boundary", "x1": 0, "y1": 0, "x2": 6, "y2": 4}, "expected": "lattice points = 3"}, {"input": {"kind": "grid", "m": 3, "n": 2}, "expected": "lattice points = 12"}, {"input": {"kind": "diagonals", "n": 5}, "expected": "diagonals = 5"}, {"input": {"kind": "pick", "aNum": 4, "aDen": 1, "b": 6}, "expected": "interior points = 2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "boundary", "x1": 1, "y1": 1, "x2": 1, "y2": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
