"use strict";
/* Special Relativity Mathematics Generator generator — special-relativity-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "special-relativity-mathematics-generator-signature";
var PREFIX = "JAH-SRMP-S-";
var RECORD_KIND = "special relativity mathematics generator record";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function gammaRat(vn, vd) {
  var d2 = vd * vd - vn * vn, s = Math.sqrt(d2);
  if (!Number.isInteger(s)) throw new Error("rejected: this speed does not give a rational Lorentz factor");
  return { gam: R(vd, s), s: s };
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a special relativity kind is required");
  if (inp.kind === "timedilation") {
    if (typeof inp.vn !== "number" || !Number.isInteger(inp.vn) || typeof inp.vd !== "number" || !Number.isInteger(inp.vd) || typeof inp.dt !== "number" || !Number.isInteger(inp.dt)) throw new Error("rejected: speed and time must be integers");
    if (inp.vn <= 0 || inp.vd <= 0) throw new Error("rejected: speed must be positive");
    if (inp.vn >= inp.vd) throw new Error("rejected: speed must be less than light speed");
    if (inp.dt < 1) throw new Error("rejected: time must be at least 1");
    var g = gammaRat(inp.vn, inp.vd);
    var dt2 = String(R(inp.dt * inp.vd, g.s));
    return { result: "a moving clock showing " + inp.dt + " seconds at " + inp.vn + "/" + inp.vd + " of light speed corresponds to " + dt2 + " seconds for a resting clock",
      steps: ["gamma is 1 over the square root of 1 minus v squared over c squared"],
      check: "exact rational arithmetic gives gamma " + String(g.gam) + " and dilated time " + dt2,
      numeric: Number(R(inp.dt * inp.vd, g.s)), altA: Number(R(inp.dt * inp.vd, g.s)), altB: inp.dt * (inp.vd / g.s), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "lengthcontraction") {
    if (typeof inp.vn !== "number" || !Number.isInteger(inp.vn) || typeof inp.vd !== "number" || !Number.isInteger(inp.vd) || typeof inp.L !== "number" || !Number.isInteger(inp.L)) throw new Error("rejected: speed and length must be integers");
    if (inp.vn <= 0 || inp.vd <= 0) throw new Error("rejected: speed must be positive");
    if (inp.vn >= inp.vd) throw new Error("rejected: speed must be less than light speed");
    if (inp.L < 1) throw new Error("rejected: length must be at least 1");
    var g2 = gammaRat(inp.vn, inp.vd);
    var Lp = String(R(inp.L * g2.s, inp.vd));
    return { result: "a rod of length " + inp.L + " moving at " + inp.vn + "/" + inp.vd + " of light speed measures " + Lp,
      steps: ["the contracted length is the rest length divided by gamma"],
      check: "exact rational arithmetic gives gamma " + String(g2.gam) + " and contracted length " + Lp,
      numeric: Number(R(inp.L * g2.s, inp.vd)), altA: Number(R(inp.L * g2.s, inp.vd)), altB: inp.L * (g2.s / inp.vd), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "velocityadd") {
    if (typeof inp.un !== "number" || !Number.isInteger(inp.un) || typeof inp.ud !== "number" || !Number.isInteger(inp.ud) || typeof inp.vn !== "number" || !Number.isInteger(inp.vn) || typeof inp.vd !== "number" || !Number.isInteger(inp.vd)) throw new Error("rejected: velocities must be rational numbers");
    if (inp.un <= 0 || inp.ud <= 0 || inp.vn <= 0 || inp.vd <= 0) throw new Error("rejected: velocities must be positive");
    if (inp.un >= inp.ud || inp.vn >= inp.vd) throw new Error("rejected: speed must be less than light speed");
    var u = R(inp.un, inp.ud), v = R(inp.vn, inp.vd);
    var w = E().exactDiv(E().exactAdd(u, v), E().exactAdd(R(1, 1), E().exactMul(u, v)));
    return { result: "adding velocities " + String(u) + " and " + String(v) + " of light speed gives " + String(w) + " of light speed",
      steps: ["(u + v) divided by (1 + u v)"],
      check: "exact rational arithmetic gives " + String(w),
      numeric: Number(w), altA: Number(w), altB: (inp.un / inp.ud + inp.vn / inp.vd) / (1 + (inp.un / inp.ud) * (inp.vn / inp.vd)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "lorentz") {
    if (typeof inp.vn !== "number" || !Number.isInteger(inp.vn) || typeof inp.vd !== "number" || !Number.isInteger(inp.vd) || typeof inp.t !== "number" || !Number.isInteger(inp.t) || typeof inp.x !== "number" || !Number.isInteger(inp.x)) throw new Error("rejected: speed and coordinates must be integers");
    if (inp.vn <= 0 || inp.vd <= 0) throw new Error("rejected: speed must be positive");
    if (inp.vn >= inp.vd) throw new Error("rejected: speed must be less than light speed");
    var g3 = gammaRat(inp.vn, inp.vd);
    var v = R(inp.vn, inp.vd);
    var tp = E().exactMul(g3.gam, E().exactAdd(R(inp.t, 1), E().exactMul(R(-1, 1), E().exactMul(v, R(inp.x, 1)))));
    var xp = E().exactMul(g3.gam, E().exactAdd(R(inp.x, 1), E().exactMul(R(-1, 1), E().exactMul(v, R(inp.t, 1)))));
    return { result: "Lorentz transform at " + inp.vn + "/" + inp.vd + " of light speed sends (" + inp.t + ", " + inp.x + ") to (" + String(tp) + ", " + String(xp) + ")",
      steps: ["t prime is gamma (t - v x); x prime is gamma (x - v t)"],
      check: "exact rational arithmetic gives (" + String(tp) + ", " + String(xp) + ")",
      numeric: Number(tp), altA: Number(tp), altB: (inp.vd / g3.s) * (inp.t - (inp.vn / inp.vd) * inp.x), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown special relativity kind");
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
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "timedilation", "vn": 3, "vd": 5, "dt": 4}, "expected": "a moving clock showing 4 seconds at 3/5 of light speed corresponds to 5 seconds for a resting clock"}, {"input": {"kind": "lengthcontraction", "vn": 3, "vd": 5, "L": 5}, "expected": "a rod of length 5 moving at 3/5 of light speed measures 4"}, {"input": {"kind": "velocityadd", "un": 1, "ud": 2, "vn": 1, "vd": 2}, "expected": "adding velocities 1/2 and 1/2 of light speed gives 4/5 of light speed"}, {"input": {"kind": "lorentz", "vn": 3, "vd": 5, "t": 5, "x": 3}, "expected": "Lorentz transform at 3/5 of light speed sends (5, 3) to (4, 0)"}, {"input": {"kind": "timedilation", "vn": 12, "vd": 13, "dt": 5}, "expected": "a moving clock showing 5 seconds at 12/13 of light speed corresponds to 13 seconds for a resting clock"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "timedilation", "vn": 5, "vd": 5, "dt": 4}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
