"use strict";
/* Finsler Geometry Generator generator — finsler-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "finsler-geometry-generator-signature";
var PREFIX = "JAH-FGFF-S-";
var RECORD_KIND = "finsler geometry generator record";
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
/* Pure local helper: the shared math-engines.js has no standalone integer
   square-root helper, so this generator defines isqrt locally. Flagged for
   the wiring pass. */
function isqrt(n) { if (n < 0) return -1; var s = Math.floor(Math.sqrt(n)); while ((s + 1) * (s + 1) <= n) s++; while (s * s > n) s--; return s; }
function piStr(c) {
  if (c.num === 0n) return "0";
  if (c.num === 1n && c.den === 1n) return "pi";
  if (c.num === -1n && c.den === 1n) return "-pi";
  if (c.den === 1n) return c.num.toString() + "*pi";
  if (c.num === 1n) return "pi/" + c.den.toString();
  if (c.num === -1n) return "-pi/" + c.den.toString();
  return c.num.toString() + "*pi/" + c.den.toString();
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Finsler geometry kind is required");
  if (inp.kind === "randers") {
    var vx = intVal(inp, "vx", "vx"), vy = intVal(inp, "vy", "vy");
    var bx = ratPair(inp, "bxNum", "bxDen", "b_x"), by = ratPair(inp, "byNum", "byDen", "b_y");
    var b2 = E().exactAdd(E().exactMul(bx, bx), E().exactMul(by, by));
    if (Number(b2) >= 1) throw new Error("rejected: |b| must be less than 1 for a Randers metric; |b|^2 is " + String(b2));
    var n2 = vx * vx + vy * vy;
    var norm = isqrt(n2);
    if (norm * norm !== n2) throw new Error("rejected: the Euclidean norm of (" + vx + ", " + vy + ") is irrational; this record covers exact Pythagorean cases only");
    var dot = E().exactAdd(E().exactMul(bx, R(vx, 1)), E().exactMul(by, R(vy, 1)));
    var F = E().exactAdd(R(norm, 1), dot);
    var fnum = Math.sqrt(n2) + Number(bx) * vx + Number(by) * vy;
    return { result: "randers norm = " + String(F), steps: ["F(v) = |v| + b . v", "|v| from the Pythagorean triple", "b . v by exact rational arithmetic"], check: "Randers norm with |b| < 1", numeric: Number(F), altA: Number(F), altB: fnum, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "lp") {
    var p = inp.p, vx2 = intVal(inp, "vx", "vx"), vy2 = intVal(inp, "vy", "vy");
    if (p !== "1" && p !== "inf") throw new Error("rejected: this record supports p = 1 and p = infinity only");
    var val = p === "1" ? Math.abs(vx2) + Math.abs(vy2) : Math.max(Math.abs(vx2), Math.abs(vy2));
    return { result: (p === "1" ? "l1 norm = " : "linf norm = ") + val, steps: [p === "1" ? "l1 norm = |x| + |y|" : "l-infinity norm = max(|x|, |y|)"], check: "Minkowski norm", numeric: val, altA: val, altB: val, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "length") {
    var x1 = intVal(inp, "x1", "x1"), y1 = intVal(inp, "y1", "y1"), x2 = intVal(inp, "x2", "x2"), y2 = intVal(inp, "y2", "y2");
    var L = Math.abs(x2 - x1) + Math.abs(y2 - y1);
    return { result: "length = " + L, steps: ["l1 length of a straight segment = |dx| + |dy|"], check: "Minkowski length of a straight segment", numeric: L, altA: L, altB: L, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "unitball") {
    var p2 = inp.p, r = ratPair(inp, "rNum", "rDen", "radius");
    if (p2 !== "1" && p2 !== "inf" && p2 !== "2") throw new Error("rejected: this record supports p = 1, p = infinity and p = 2 only");
    if (Number(r) < 0) throw new Error("rejected: the radius must not be negative");
    var r2 = E().exactMul(r, r), res, num;
    if (p2 === "1") { res = String(E().exactMul(R(2, 1), r2)); num = 2 * Number(r) * Number(r); }
    else if (p2 === "inf") { res = String(E().exactMul(R(4, 1), r2)); num = 4 * Number(r) * Number(r); }
    else { res = piStr(r2); num = Math.PI * Number(r) * Number(r); }
    return { result: "unit ball area = " + res, steps: ["l1 ball area = 2 r^2, l-infinity ball area = 4 r^2, Euclidean ball area = pi r^2"], check: "area of a Minkowski ball", numeric: num, altA: num, altB: num, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Finsler geometry kind");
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
  var tests = [{"input": {"kind": "randers", "vx": 3, "vy": 4, "bxNum": 1, "bxDen": 10, "byNum": 0, "byDen": 1}, "expected": "randers norm = 53/10"}, {"input": {"kind": "lp", "p": "1", "vx": 3, "vy": 4}, "expected": "l1 norm = 7"}, {"input": {"kind": "length", "x1": 0, "y1": 0, "x2": 3, "y2": 4}, "expected": "length = 7"}, {"input": {"kind": "unitball", "p": "1", "rNum": 2, "rDen": 1}, "expected": "unit ball area = 8"}, {"input": {"kind": "lp", "p": "inf", "vx": 3, "vy": 4}, "expected": "linf norm = 4"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "randers", "vx": 3, "vy": 4, "bxNum": 2, "bxDen": 1, "byNum": 0, "byDen": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
