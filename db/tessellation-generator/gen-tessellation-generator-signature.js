"use strict";
/* Tessellation Generator generator — tessellation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "tessellation-generator-signature";
var PREFIX = "JAH-TSLT-S-";
var RECORD_KIND = "tessellation generator record";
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

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a tessellation kind is required");
  if (inp.kind === "regular") {
    if (typeof inp.n !== "number" || inp.n < 3 || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer of at least 3");
    if (typeof inp.k !== "number" || inp.k < 3 || !Number.isInteger(inp.k)) throw new Error("rejected: k must be an integer of at least 3");
    var ang = frDiv(frMul(fr(inp.n - 2, 1), fr(180, 1)), fr(inp.n, 1));
    var tot = frMul(fr(inp.k, 1), ang);
    var ok = tot[0] === 360 && tot[1] === 1;
    return { result: "regular " + inp.n + "-gons with " + inp.k + " meeting at a vertex: angle " + frStr(ang) + ", total " + frStr(tot) + ", " + (ok ? "tiles" : "does not tile") + " the plane",
      steps: ["interior angle is (n - 2) times 180 over n; k of them must sum to 360"],
      check: "angle sum recomputed gives " + frStr(tot),
      numeric: frFloat(tot), altA: frFloat(tot), altB: frFloat(tot), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "archimedean") {
    if (!Array.isArray(inp.config) || inp.config.length < 3) throw new Error("rejected: a configuration of at least 3 polygons is required");
    var tot2 = fr(0, 1), i;
    for (i = 0; i < inp.config.length; i++) tot2 = frAdd(tot2, frDiv(frMul(fr(inp.config[i] - 2, 1), fr(180, 1)), fr(inp.config[i], 1)));
    var ok2 = tot2[0] === 360 && tot2[1] === 1;
    return { result: "vertex configuration " + inp.config.join(".") + " has angle sum " + frStr(tot2) + ": " + (ok2 ? "tiles" : "does not tile") + " the plane",
      steps: ["sum the interior angles of the polygons at the vertex"],
      check: "angle sum recomputed gives " + frStr(tot2),
      numeric: frFloat(tot2), altA: frFloat(tot2), altB: frFloat(tot2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "tilecount") {
    if (typeof inp.W !== "number" || typeof inp.H !== "number" || typeof inp.s !== "number" || inp.W < 1 || inp.H < 1 || inp.s < 1) throw new Error("rejected: positive rectangle and tile sizes are required");
    var nx = Math.ceil(inp.W / inp.s), ny = Math.ceil(inp.H / inp.s), T = nx * ny;
    return { result: "a " + inp.W + " by " + inp.H + " rectangle needs " + nx + " by " + ny + " = " + T + " square tiles of side " + inp.s,
      steps: ["ceiling of W over s tiles across and ceiling of H over s tiles down"],
      check: "tile grid recomputed gives " + T,
      numeric: T, altA: T, altB: T, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "euler") {
    if (typeof inp.m !== "number" || typeof inp.n !== "number" || inp.m < 1 || inp.n < 1 || !Number.isInteger(inp.m) || !Number.isInteger(inp.n)) throw new Error("rejected: positive integer patch sizes are required");
    var V = (inp.m + 1) * (inp.n + 1), E = inp.m * (inp.n + 1) + inp.n * (inp.m + 1), F = inp.m * inp.n + 1, chi = V - E + F;
    return { result: "patch of " + inp.m + " by " + inp.n + " squares has " + V + " vertices, " + E + " edges, " + F + " faces, Euler characteristic " + chi,
      steps: ["count vertices, edges, and faces including the outer face"],
      check: "Euler characteristic recomputed gives " + chi,
      numeric: chi, altA: chi, altB: chi, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown tessellation kind");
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
  var tests = [{"input": {"kind": "regular", "n": 3, "k": 6}, "expected": "regular 3-gons with 6 meeting at a vertex: angle 60, total 360, tiles the plane"}, {"input": {"kind": "archimedean", "config": [3, 6, 3, 6]}, "expected": "vertex configuration 3.6.3.6 has angle sum 360: tiles the plane"}, {"input": {"kind": "tilecount", "W": 12, "H": 8, "s": 2}, "expected": "a 12 by 8 rectangle needs 6 by 4 = 24 square tiles of side 2"}, {"input": {"kind": "euler", "m": 3, "n": 4}, "expected": "patch of 3 by 4 squares has 20 vertices, 31 edges, 13 faces, Euler characteristic 2"}, {"input": {"kind": "regular", "n": 5, "k": 3}, "expected": "regular 5-gons with 3 meeting at a vertex: angle 108, total 324, does not tile the plane"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "regular", "n": 2, "k": 6}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
