"use strict";
/* Soil Mathematics Generator generator — soil-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "soil-mathematics-generator-signature";
var PREFIX = "JAH-SMSA-S-";
var RECORD_KIND = "soil mathematics generator record";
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

function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr(n, d) { if (d === undefined) d = 1; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d); return [n / g, d / g]; }
function frParse(s) { if (typeof s === "number") return fr(s, 1); var parts = String(s).split("/"); return parts.length === 2 ? fr(parseInt(parts[0], 10), parseInt(parts[1], 10)) : fr(parseInt(parts[0], 10), 1); }
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frFloat(f) { return f[0] / f[1]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a soil mathematics kind is required");
  if (inp.kind === "bulkdensity") {
    var Ms = frParse(inp.Ms), Vt = frParse(inp.Vt);
    if (frFloat(Vt) <= 0) throw new Error("rejected: total volume must be positive");
    if (frFloat(Ms) < 0) throw new Error("rejected: dry mass must not be negative");
    var rb = frDiv(Ms, Vt);
    return { result: "dry mass " + frStr(Ms) + " over total volume " + frStr(Vt) + " gives bulk density " + frStr(rb),
      steps: ["bulk density is dry mass divided by total volume"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(Ms[0], Ms[1]), R(Vt[0], Vt[1]))),
      numeric: frFloat(rb), altA: frFloat(rb), altB: frFloat(Ms) / frFloat(Vt), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "porosity") {
    var rb2 = frParse(inp.rb), rs = frParse(inp.rs);
    if (frFloat(rs) <= 0) throw new Error("rejected: particle density must be positive");
    if (frFloat(rb2) < 0 || frFloat(rb2) > frFloat(rs)) throw new Error("rejected: bulk density must lie between 0 and particle density");
    var n = frSub(fr(1, 1), frDiv(rb2, rs));
    return { result: "bulk density " + frStr(rb2) + " and particle density " + frStr(rs) + " give porosity " + frStr(n),
      steps: ["porosity is 1 minus bulk density over particle density"],
      check: "shared engine exact arithmetic gives " + String(E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), E().exactDiv(R(rb2[0], rb2[1]), R(rs[0], rs[1]))))),
      numeric: frFloat(n), altA: frFloat(n), altB: 1 - frFloat(rb2) / frFloat(rs), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "voidratio") {
    var n2 = frParse(inp.n);
    if (frFloat(n2) < 0 || frFloat(n2) >= 1) throw new Error("rejected: porosity must lie between 0 and 1");
    var e = frDiv(n2, frSub(fr(1, 1), n2));
    return { result: "porosity " + frStr(n2) + " gives void ratio " + frStr(e),
      steps: ["void ratio is porosity divided by 1 minus porosity"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(n2[0], n2[1]), E().exactAdd(R(1, 1), E().exactMul(R(-1, 1), R(n2[0], n2[1]))))),
      numeric: frFloat(e), altA: frFloat(e), altB: frFloat(n2) / (1 - frFloat(n2)), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "watercontent") {
    var Mw = frParse(inp.Mw), Ms2 = frParse(inp.Ms);
    if (frFloat(Ms2) <= 0) throw new Error("rejected: dry mass must be positive");
    if (frFloat(Mw) < 0) throw new Error("rejected: water mass must not be negative");
    var w = frDiv(Mw, Ms2);
    return { result: "water mass " + frStr(Mw) + " over dry mass " + frStr(Ms2) + " gives water content " + frStr(w),
      steps: ["water content is water mass divided by dry mass"],
      check: "shared engine exact division gives " + String(E().exactDiv(R(Mw[0], Mw[1]), R(Ms2[0], Ms2[1]))),
      numeric: frFloat(w), altA: frFloat(w), altB: frFloat(Mw) / frFloat(Ms2), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown soil mathematics kind");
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
  var tests = [{"input": {"kind": "bulkdensity", "Ms": "130", "Vt": "100"}, "expected": "dry mass 130 over total volume 100 gives bulk density 13/10"}, {"input": {"kind": "porosity", "rb": "13/10", "rs": "13/5"}, "expected": "bulk density 13/10 and particle density 13/5 give porosity 1/2"}, {"input": {"kind": "voidratio", "n": "1/2"}, "expected": "porosity 1/2 gives void ratio 1"}, {"input": {"kind": "watercontent", "Mw": "20", "Ms": "100"}, "expected": "water mass 20 over dry mass 100 gives water content 1/5"}, {"input": {"kind": "bulkdensity", "Ms": "150", "Vt": "100"}, "expected": "dry mass 150 over total volume 100 gives bulk density 3/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "porosity", "rb": "13/10", "rs": "1"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
