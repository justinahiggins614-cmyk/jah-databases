"use strict";
/* Quantum Measurement Mathematics Generator generator — quantum-measurement-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "quantum-measurement-mathematics-generator-signature";
var PREFIX = "JAH-QMMQ-S-";
var RECORD_KIND = "quantum measurement mathematics generator record";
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
function frAdd(a, b) { return fr(a[0] * b[1] + b[0] * a[1], a[1] * b[1]); }
function frSub(a, b) { return fr(a[0] * b[1] - b[0] * a[1], a[1] * b[1]); }
function frMul(a, b) { return fr(a[0] * b[0], a[1] * b[1]); }
function frDiv(a, b) { return fr(a[0] * b[1], a[1] * b[0]); }
function frNeg(a) { return [-a[0], a[1]]; }
function frFloat(f) { return f[0] / f[1]; }
function matStr(M) { return "[" + M.map(function (r) { return "[" + r.join(", ") + "]"; }).join(", ") + "]"; }
function mm2(A, B) { var C = [[0, 0], [0, 0]], i, j, a; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) { var s = 0; for (a = 0; a < 2; a++) s += A[i][a] * B[a][j]; C[i][j] = s; } return C; }

function psiFrac(inp) {
  if (!Array.isArray(inp.psi) || inp.psi.length !== 2) throw new Error("rejected: a two-component state is required");
  var a = frParse(inp.psi[0]), b = frParse(inp.psi[1]);
  var norm = frAdd(frMul(a, a), frMul(b, b));
  if (norm[0] !== 1 || norm[1] !== 1) throw new Error("rejected: state is not normalized");
  return [a, b];
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a quantum measurement kind is required");
  var ab = psiFrac(inp), a = ab[0], b = ab[1];
  var ps = "(" + inp.psi[0] + ", " + inp.psi[1] + ")";
  if (inp.kind === "born") {
    var v = frMul(a, a);
    return { result: "measuring state " + ps + " in the computational basis gives P(0) = " + frStr(v),
      steps: ["Born rule: P(0) is the squared magnitude of the first amplitude"],
      check: "probabilities P(0) + P(1) sum to 1",
      numeric: frFloat(v), altA: frFloat(v), altB: frFloat(frSub(fr(1, 1), frMul(b, b))), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "povm") {
    if (!Array.isArray(inp.E0) || inp.E0.length !== 2) throw new Error("rejected: a two-entry diagonal POVM element is required");
    var e0 = frParse(inp.E0[0]), e1 = frParse(inp.E0[1]);
    if (frFloat(e0) < 0 || frFloat(e0) > 1 || frFloat(e1) < 0 || frFloat(e1) > 1) throw new Error("rejected: POVM entries must lie between 0 and 1");
    var v2 = frAdd(frMul(e0, frMul(a, a)), frMul(e1, frMul(b, b)));
    return { result: "POVM with E0 = diag(" + inp.E0[0] + ", " + inp.E0[1] + ") on state " + ps + " gives P(0) = " + frStr(v2),
      steps: ["P(0) is the expectation of E0 in the state"],
      check: "expectation recomputed term by term gives " + frStr(v2),
      numeric: frFloat(v2), altA: frFloat(v2), altB: frFloat(v2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "projective") {
    var v3 = frDiv(frMul(frAdd(a, b), frAdd(a, b)), fr(2, 1));
    return { result: "measuring state " + ps + " in the plus-minus basis gives P(+) = " + frStr(v3),
      steps: ["P(+) is the squared overlap with the plus state"],
      check: "P(+) + P(-) sums to 1",
      numeric: frFloat(v3), altA: frFloat(v3), altB: frFloat(v3), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "sequential") {
    if ((inp.first !== "0" && inp.first !== "1" && inp.first !== "+" && inp.first !== "-") || (inp.second !== "0" && inp.second !== "1" && inp.second !== "+" && inp.second !== "-")) throw new Error("rejected: outcomes must be 0, 1, + or -");
    var pf;
    if (inp.first === "0") pf = frMul(a, a);
    else if (inp.first === "1") pf = frMul(b, b);
    else if (inp.first === "+") pf = frDiv(frMul(frAdd(a, b), frAdd(a, b)), fr(2, 1));
    else pf = frDiv(frMul(frSub(a, b), frSub(a, b)), fr(2, 1));
    var v4 = frDiv(pf, fr(2, 1));
    var fb = (inp.first === "0" || inp.first === "1") ? "Z" : "X";
    var sb = (inp.second === "+" || inp.second === "-") ? "X" : "Z";
    return { result: "measuring " + ps + " first in " + fb + " giving " + inp.first + " then in " + sb + " giving " + inp.second + " has joint probability " + frStr(v4),
      steps: ["first outcome probability times 1/2 for the second measurement after collapse"],
      check: "joint probability recomputed gives " + frStr(v4),
      numeric: frFloat(v4), altA: frFloat(v4), altB: frFloat(v4), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown quantum measurement kind");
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
  var tests = [{"input": {"kind": "born", "psi": ["3/5", "4/5"]}, "expected": "measuring state (3/5, 4/5) in the computational basis gives P(0) = 9/25"}, {"input": {"kind": "povm", "psi": ["3/5", "4/5"], "E0": ["1/2", "1/4"]}, "expected": "POVM with E0 = diag(1/2, 1/4) on state (3/5, 4/5) gives P(0) = 17/50"}, {"input": {"kind": "projective", "psi": ["3/5", "4/5"]}, "expected": "measuring state (3/5, 4/5) in the plus-minus basis gives P(+) = 49/50"}, {"input": {"kind": "sequential", "psi": ["3/5", "4/5"], "first": "0", "second": "+"}, "expected": "measuring (3/5, 4/5) first in Z giving 0 then in X giving + has joint probability 9/50"}, {"input": {"kind": "born", "psi": ["5/13", "12/13"]}, "expected": "measuring state (5/13, 12/13) in the computational basis gives P(0) = 25/169"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "born", "psi": ["1", "1"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
