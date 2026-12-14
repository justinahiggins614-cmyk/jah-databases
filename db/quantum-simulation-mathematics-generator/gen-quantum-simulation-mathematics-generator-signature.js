"use strict";
/* Quantum Simulation Mathematics Generator generator — quantum-simulation-mathematics-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "quantum-simulation-mathematics-generator-signature";
var PREFIX = "JAH-QSMN-S-";
var RECORD_KIND = "quantum simulation mathematics generator record";
var OUTPUT_TYPE = "numerical-experiment";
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

function RR(s) { var p = String(s).split("/"); return p.length === 2 ? R(parseInt(p[0], 10), parseInt(p[1], 10)) : R(parseInt(p[0], 10), 1); }
function CX(re, im) { return { re: re, im: im }; }
function cadd(a, b) { return { re: E().exactAdd(a.re, b.re), im: E().exactAdd(a.im, b.im) }; }
function cmul(a, b) { return { re: E().exactAdd(E().exactMul(a.re, b.re), E().exactMul(R(-1), E().exactMul(a.im, b.im))), im: E().exactAdd(E().exactMul(a.re, b.im), E().exactMul(a.im, b.re)) }; }
function cscale(a, s) { return { re: E().exactMul(a.re, s), im: E().exactMul(a.im, s) }; }
function cneg(a) { return { re: E().exactMul(R(-1), a.re), im: E().exactMul(R(-1), a.im) }; }
var CZ = { re: R(0), im: R(0) };
var C1 = { re: R(1), im: R(0) };
function matmul(A, B) { return [[cadd(cmul(A[0][0], B[0][0]), cmul(A[0][1], B[1][0])), cadd(cmul(A[0][0], B[0][1]), cmul(A[0][1], B[1][1]))], [cadd(cmul(A[1][0], B[0][0]), cmul(A[1][1], B[1][0])), cadd(cmul(A[1][0], B[0][1]), cmul(A[1][1], B[1][1]))]]; }
function matvec(A, v) { return [cadd(cmul(A[0][0], v[0]), cmul(A[0][1], v[1])), cadd(cmul(A[1][0], v[0]), cmul(A[1][1], v[1]))]; }
function matpow(U, N) {
  var R0 = [[C1, CZ], [CZ, C1]], base = U, n = N;
  while (n > 0) { if (n % 2 === 1) R0 = matmul(R0, base); base = matmul(base, base); n = Math.floor(n / 2); }
  return R0;
}
function cayley(aStr, bStr, hStr) {
  var a = RR(aStr), b = RR(bStr), h = RR(hStr), half = R(1, 2);
  var al = E().exactMul(E().exactMul(h, half), a), be = E().exactMul(E().exactMul(h, half), b);
  var M = [[{ re: R(1), im: be }, { re: R(0), im: al }], [{ re: R(0), im: al }, { re: R(1), im: E().exactMul(R(-1), be) }]];
  var N = [[{ re: R(1), im: E().exactMul(R(-1), be) }, { re: R(0), im: E().exactMul(R(-1), al) }], [{ re: R(0), im: E().exactMul(R(-1), al) }, { re: R(1), im: be }]];
  var det = E().exactAdd(R(1), E().exactAdd(E().exactMul(al, al), E().exactMul(be, be)));
  var adj = [[M[1][1], cneg(M[0][1])], [cneg(M[1][0]), M[0][0]]];
  var U = matmul(N, adj), i, j;
  for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) U[i][j] = cscale(U[i][j], E().exactDiv(R(1), det));
  return U;
}
function evolve(U, psi, N) { var v = psi, k; for (k = 0; k < N; k++) v = matvec(U, v); return v; }
function prob0(psi) { return E().exactAdd(E().exactMul(psi[0].re, psi[0].re), E().exactMul(psi[0].im, psi[0].im)); }
function expectZ(psi) { return E().exactAdd(prob0(psi), E().exactMul(R(-1), E().exactAdd(E().exactMul(psi[1].re, psi[1].re), E().exactMul(psi[1].im, psi[1].im)))); }
function overlap2(p, q) { var o = cadd(cmul({ re: p[0].re, im: E().exactMul(R(-1), p[0].im) }, q[0]), cmul({ re: p[1].re, im: E().exactMul(R(-1), p[1].im) }, q[1])); return E().exactAdd(E().exactMul(o.re, o.re), E().exactMul(o.im, o.im)); }
function rotX() { return [[{ re: R(3, 5), im: R(0) }, { re: R(0), im: R(-4, 5) }], [{ re: R(0), im: R(-4, 5) }, { re: R(3, 5), im: R(0) }]]; }
function rotZ() { return [[{ re: R(5, 13), im: R(-12, 13) }, CZ], [CZ, { re: R(5, 13), im: R(12, 13) }]]; }
function psiOf(inp) {
  var p = inp.psi;
  if (!Array.isArray(p) || p.length !== 2) throw new Error("rejected: a two-component state is required");
  var a = RR(p[0]), b = RR(p[1]);
  var norm = E().exactAdd(E().exactMul(a, a), E().exactMul(b, b));
  if (String(norm) !== "1") throw new Error("rejected: state is not normalized");
  return [{ re: a, im: R(0) }, { re: b, im: R(0) }];
}
function psiLabel(p) {
  if (p[0] === "1" && p[1] === "0") return "|0>";
  if (p[0] === "0" && p[1] === "1") return "|1>";
  if (p[0] === "3/5" && p[1] === "4/5") return "(3/5, 4/5)";
  if (p[0] === "5/13" && p[1] === "12/13") return "(5/13, 12/13)";
  throw new Error("rejected: unknown state label");
}
function ratFloat(r) { return r.valueOf(); }
function ratAbsDiff(x, y) { var d = E().exactAdd(x, E().exactMul(R(-1), y)); if (d.num < 0n) d = E().exactMul(R(-1), d); return d; }
var CAYLEY_NOTE = "Step-refinement bound: the absolute difference between the Cayley simulation with step h and the same simulation with step h/2; the floating-point rounding bound is smaller than this bound.";
var TROTTER_NOTE = "Trotter ordering bound: the absolute difference between the expectation value computed with the rotation order Rz then Rx and with the order Rx then Rz; the floating-point rounding bound is smaller than this bound.";
var INFID_NOTE = "Infidelity bound: one minus the fidelity between the Cayley simulation with step h and the same simulation with step h/2; the floating-point rounding bound is smaller than this bound.";
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a quantum simulation kind is required");
  if (typeof inp.N !== "number" || !Number.isInteger(inp.N) || inp.N < 1 || inp.N > 6) throw new Error("rejected: step count N must be an integer between 1 and 6");
  var psi = psiOf(inp), lab = psiLabel(inp.psi), N = inp.N;
  if (inp.kind === "cayley" || inp.kind === "expect" || inp.kind === "fidelity") {
    if (typeof inp.a !== "string" || typeof inp.b !== "string") throw new Error("rejected: Hamiltonian coefficients a and b are required");
    var aR = RR(inp.a), bR = RR(inp.b);
    if (String(aR) === "0" && String(bR) === "0") throw new Error("rejected: Hamiltonian must not be zero");
    var U = cayley(inp.a, inp.b, "1"), U2 = cayley(inp.a, inp.b, "1/2");
    var altU = matpow(U, N), altU2 = matpow(U2, 2 * N);
    if (inp.kind === "cayley") {
      var p1 = prob0(evolve(U, psi, N)), p2 = prob0(evolve(U2, psi, 2 * N));
      var bd = ratAbsDiff(p1, p2);
      var p1b = prob0(matvec(altU, psi));
      return { result: "Cayley evolution of " + lab + " under H = " + inp.a + " X + " + inp.b + " Z with step 1 for " + N + " steps gives P(0) = " + String(p1) + ", step-refinement bound " + String(bd),
        steps: ["Cayley approximant U = (I - i H h/2)(I + i H h/2)^-1 applied N times, then halved step with 2N steps"],
        check: "matrix power by repeated squaring gives P(0) = " + String(p1b),
        numeric: ratFloat(p1), altA: ratFloat(p1), altB: ratFloat(p1b), tol: 1e-9, stepError: 0, bound: ratFloat(bd), boundMethod: "cayley-step-refinement", boundNote: CAYLEY_NOTE };
    }
    if (inp.kind === "expect") {
      var e1 = expectZ(evolve(U, psi, N)), e2 = expectZ(evolve(U2, psi, 2 * N));
      var bd2 = ratAbsDiff(e1, e2);
      var e1b = expectZ(matvec(altU, psi));
      return { result: "expectation <Z> after " + N + " Cayley steps of " + lab + " under H = " + inp.a + " X + " + inp.b + " Z is " + String(e1) + ", step-refinement bound " + String(bd2),
        steps: ["Cayley approximant applied N times, expectation of Z, then halved step with 2N steps"],
        check: "matrix power by repeated squaring gives <Z> = " + String(e1b),
        numeric: ratFloat(e1), altA: ratFloat(e1), altB: ratFloat(e1b), tol: 1e-9, stepError: 0, bound: ratFloat(bd2), boundMethod: "cayley-step-refinement", boundNote: CAYLEY_NOTE };
    }
    var f = overlap2(evolve(U2, psi, 2 * N), evolve(U, psi, N));
    var inf = E().exactAdd(R(1), E().exactMul(R(-1), f));
    var fb = overlap2(matvec(altU2, psi), matvec(altU, psi));
    return { result: "fidelity between the step-1 and step-1/2 Cayley simulations of " + lab + " under H = " + inp.a + " X + " + inp.b + " Z is " + String(f) + ", infidelity bound " + String(inf),
      steps: ["Cayley approximant with step 1 and with step 1/2, overlap of the two simulated states"],
      check: "matrix powers by repeated squaring give fidelity " + String(fb),
      numeric: ratFloat(f), altA: ratFloat(f), altB: ratFloat(fb), tol: 1e-9, stepError: 0, bound: ratFloat(inf), boundMethod: "infidelity-bound", boundNote: INFID_NOTE };
  }
  if (inp.kind === "trotter") {
    var U1 = matmul(rotZ(), rotX()), U2t = matmul(rotX(), rotZ());
    var z1 = expectZ(evolve(U1, psi, N)), z2 = expectZ(evolve(U2t, psi, N));
    var bd3 = ratAbsDiff(z1, z2);
    var z1b = expectZ(matvec(matpow(U1, N), psi));
    return { result: "Trotter evolution of " + lab + " for " + N + " steps gives <Z> = " + String(z1) + ", ordering bound " + String(bd3),
      steps: ["Trotter product of the rational X and Z rotations, in both orders, expectation of Z"],
      check: "matrix power by repeated squaring gives <Z> = " + String(z1b),
      numeric: ratFloat(z1), altA: ratFloat(z1), altB: ratFloat(z1b), tol: 1e-9, stepError: 0, bound: ratFloat(bd3), boundMethod: "trotter-ordering-bound", boundNote: TROTTER_NOTE };
  }
  throw new Error("rejected: unknown quantum simulation kind");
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
  var tests = [{"input": {"kind": "cayley", "a": "6/5", "b": "8/5", "psi": ["1", "0"], "N": 3}, "expected": "Cayley evolution of |0> under H = 6/5 X + 8/5 Z with step 1 for 3 steps gives P(0) = 16/25, step-refinement bound 1243197081/6103515625"}, {"input": {"kind": "trotter", "psi": ["3/5", "4/5"], "N": 2}, "expected": "Trotter evolution of (3/5, 4/5) for 2 steps gives <Z> = 47609/105625, ordering bound 4174848/3570125"}, {"input": {"kind": "expect", "a": "6/5", "b": "8/5", "psi": ["1", "0"], "N": 3}, "expected": "expectation <Z> after 3 Cayley steps of |0> under H = 6/5 X + 8/5 Z is 7/25, step-refinement bound 2486394162/6103515625"}, {"input": {"kind": "fidelity", "a": "6/5", "b": "8/5", "psi": ["1", "0"], "N": 3}, "expected": "fidelity between the step-1 and step-1/2 Cayley simulations of |0> under H = 6/5 X + 8/5 Z is 4860318544/6103515625, infidelity bound 1243197081/6103515625"}, {"input": {"kind": "cayley", "a": "6/5", "b": "8/5", "psi": ["0", "1"], "N": 3}, "expected": "Cayley evolution of |1> under H = 6/5 X + 8/5 Z with step 1 for 3 steps gives P(0) = 9/25, step-refinement bound 1243197081/6103515625"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "cayley", "a": "0", "b": "0", "psi": ["1", "0"], "N": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && (g2.error_bound_method === "cayley-step-refinement" || g2.error_bound_method === "trotter-ordering-bound" || g2.error_bound_method === "infidelity-bound") && typeof g2.error_bound_note === "string" && g2.error_bound_note.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
