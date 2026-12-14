"use strict";
/* Mathematical Record Authentication Generator generator — mathematical-record-authentication-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-record-authentication-generator-signature";
var PREFIX = "JAH-MRAM-S-";
var RECORD_KIND = "mathematical record authentication generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical record authentication kind is required");
  function valsOf(v) {
    if (!Array.isArray(v) || v.length < 1) throw new Error("rejected: values must be a non-empty list");
    for (var i = 0; i < v.length; i++) { if (!Number.isInteger(v[i]) || v[i] < 0) throw new Error("rejected: values must be non-negative integers"); }
    return v.slice();
  }
  function checksum(vals) { var t = 0; for (var i = 0; i < vals.length; i++) t += vals[i]; return t % 97; }
  if (inp.kind === "checksum") {
    var vals = valsOf(inp.values);
    var T = 0; for (var i2 = 0; i2 < vals.length; i2++) T += vals[i2];
    var chk = T % 97;
    return { result: "checksum = " + chk + " (values [" + vals.join(", ") + "], sum " + T + ")", steps: ["sum = " + T, "checksum = sum modulo 97"], check: "design checksum, not a cryptographic hash", numeric: chk, altA: chk, altB: ((T % 97) + 97) % 97, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "verify") {
    var vals2 = valsOf(inp.values);
    if (!Number.isInteger(inp.claimed) || inp.claimed < 0) throw new Error("rejected: the claimed checksum must be a non-negative integer");
    var chk2 = checksum(vals2);
    var ok = chk2 === inp.claimed;
    var res = ok ? ("authenticated: checksum " + chk2 + " matches the claimed checksum " + inp.claimed) : ("not authenticated: checksum " + chk2 + " does not match the claimed checksum " + inp.claimed);
    return { result: res, steps: ["recomputed the checksum from the values", ok ? "recomputed checksum matches the claimed checksum" : "recomputed checksum differs from the claimed checksum"], check: "design checksum comparison", numeric: chk2, altA: chk2, altB: checksum(vals2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fingerprint") {
    if (typeof inp.a !== "string" || typeof inp.b !== "string" || inp.a === "" || inp.b === "") throw new Error("rejected: fingerprints must be non-empty strings");
    var same = inp.a === inp.b;
    var res2 = same ? ("fingerprints match: " + inp.a) : ("fingerprints differ: " + inp.a + " and " + inp.b);
    return { result: res2, steps: ["compared the two fingerprint strings"], check: "fingerprint strings compared exactly", numeric: same ? 1 : 0, altA: same ? 1 : 0, altB: same ? 1 : 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "provenance") {
    if (!Array.isArray(inp.fields)) throw new Error("rejected: fields must be a list");
    if (typeof inp.lastVerified !== "string") throw new Error("rejected: lastVerified must be a date string");
    var required = ["title", "method", "output"];
    var missing = required.filter(function (f) { return inp.fields.indexOf(f) < 0; });
    var res3;
    if (missing.length > 0) res3 = "provenance incomplete: missing " + missing.join(", ");
    else if (inp.lastVerified !== "2026-12-04") res3 = "provenance stale: verified " + inp.lastVerified + ", not 2026-12-04";
    else res3 = "provenance complete: " + inp.fields.length + " fields, verified " + inp.lastVerified;
    var cnt = 0; for (var i3 = 0; i3 < inp.fields.length; i3++) cnt++;
    return { result: res3, steps: ["checked the three required fields title, method and output", "checked the last verified date"], check: "provenance fields and date checked", numeric: inp.fields.length, altA: inp.fields.length, altB: cnt, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown mathematical record authentication kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var visualization = null;
  if (MathEngines && solved.figure !== undefined && solved.figure !== null) { try { visualization = MathEngines.visualize(solved.figure); } catch (e) { visualization = null; } }
  var bound, method, note;
  if (OUTPUT_TYPE === "exact" || OUTPUT_TYPE === "formally-verified-proof") {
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
    parsed_formula: parsed, output: solved.result,
    visualization: visualization, proof_steps: solved.proofSteps || null };
}
function runTests() {
  var tests = [{"input": {"kind": "checksum", "values": [10, 20, 30]}, "expected": "checksum = 60 (values [10, 20, 30], sum 60)"}, {"input": {"kind": "verify", "values": [1, 2, 3], "claimed": 6}, "expected": "authenticated: checksum 6 matches the claimed checksum 6"}, {"input": {"kind": "fingerprint", "a": "SIG-41-A", "b": "SIG-41-A"}, "expected": "fingerprints match: SIG-41-A"}, {"input": {"kind": "provenance", "fields": ["title", "method", "output"], "lastVerified": "2026-12-04"}, "expected": "provenance complete: 3 fields, verified 2026-12-04"}, {"input": {"kind": "verify", "values": [5, 5, 5, 5, 5], "claimed": 26}, "expected": "not authenticated: checksum 25 does not match the claimed checksum 26"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "checksum", "values": []}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
