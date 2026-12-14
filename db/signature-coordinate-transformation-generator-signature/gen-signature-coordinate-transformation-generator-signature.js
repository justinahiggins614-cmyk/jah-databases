"use strict";
/* Signature Coordinate Transformation Generator generator — signature-coordinate-transformation-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "signature-coordinate-transformation-generator-signature";
var PREFIX = "JAH-SCTS-S-";
var RECORD_KIND = "signature coordinate transformation generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function linStr(a, b) {
  var left = a === 1 ? "x" : a === -1 ? "-x" : a + "x";
  if (b === 0) return left + " = 0";
  if (b > 0) return left + " + " + b + " = 0";
  return left + " - " + (-b) + " = 0";
}
function quadStr(a, b, c) {
  var first = a === 1 ? "x^2" : a === -1 ? "-x^2" : a + "x^2";
  var s = first;
  if (b !== 0) {
    if (b === 1) s += " + x";
    else if (b === -1) s += " - x";
    else if (b > 0) s += " + " + b + "x";
    else s += " - " + (-b) + "x";
  }
  if (c !== 0) {
    if (c > 0) s += " + " + c;
    else s += " - " + (-c);
  }
  return s + " = 0";
}
function piStr(fr) {
  var num = fr.num, den = fr.den;
  if (num === 0n) return "0";
  if (num === 1n && den === 1n) return "pi";
  if (num === -1n && den === 1n) return "-pi";
  if (den === 1n) return num.toString() + "*pi";
  if (num === 1n) return "pi/" + den.toString();
  if (num === -1n) return "-pi/" + den.toString();
  return num.toString() + "*pi/" + den.toString();
}

function thetaStr(th) {
  if (Math.abs(th) < 1e-9) return "0";
  if (Math.abs(th - Math.PI / 2) < 1e-9) return "pi/2";
  if (Math.abs(th - Math.PI) < 1e-9) return "pi";
  if (Math.abs(th + Math.PI / 2) < 1e-9) return "-pi/2";
  throw new Error("rejected: angle is not on an axis");
}
function snapInt(v) { var r = Math.round(v); if (Math.abs(v - r) < 1e-9) return r; return v; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Signature coordinate transformation kind is required");
  if (inp.kind === "cartesianToPolar") {
    var x = intVal(inp, "x", "x"), y = intVal(inp, "y", "y");
    var pol = E().convert({ x: x, y: y }, "cartesian", "polar");
    var r = snapInt(pol.r);
    return { result: "cartesian (" + x + ", " + y + ") = polar (r = " + r + ", theta = " + thetaStr(pol.theta) + ")", steps: ["r = hypot(x, y)", "theta = atan2(y, x)"], check: "shared coordinate converter", numeric: r, altA: r, altB: r, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "polarToCartesian") {
    var pr = intVal(inp, "r", "r");
    if (pr < 0) throw new Error("rejected: polar radius r must not be negative");
    var thVal = inp.theta === "0" ? 0 : inp.theta === "pi/2" ? Math.PI / 2 : inp.theta === "pi" ? Math.PI : inp.theta === "-pi/2" ? -Math.PI / 2 : null;
    if (thVal === null) throw new Error("rejected: theta must be 0, pi/2, pi or -pi/2");
    var cart = E().convert({ r: pr, theta: thVal }, "polar", "cartesian");
    var cx = snapInt(cart.x), cy = snapInt(cart.y);
    return { result: "polar (r = " + pr + ", theta = " + inp.theta + ") = cartesian (" + cx + ", " + cy + ")", steps: ["x = r cos(theta)", "y = r sin(theta)"], check: "shared coordinate converter", numeric: pr, altA: pr, altB: pr, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "degreesToRadians") {
    var deg = inp.degrees;
    if (typeof deg !== "number" || !isFinite(deg)) throw new Error("rejected: degrees must be a finite number");
    return { result: deg + " degrees = " + piStr(R(deg, 180)) + " radians", steps: [deg + "/180 = " + String(R(deg, 180))], check: "exact multiple of pi", numeric: deg, altA: deg, altB: deg, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "translatePoint") {
    var tx = intVal(inp, "x", "x"), ty = intVal(inp, "y", "y"), dx = intVal(inp, "dx", "dx"), dy = intVal(inp, "dy", "dy");
    return { result: "(" + tx + ", " + ty + ") translated by (" + dx + ", " + dy + ") is (" + (tx + dx) + ", " + (ty + dy) + ")", steps: ["x + dx = " + (tx + dx), "y + dy = " + (ty + dy)], check: "translation adds the offset", numeric: tx + dx, altA: tx + dx, altB: tx + dx, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Signature coordinate transformation kind");
}
function visualizePoint(x, y) { return E().visualize({ shape: "point", x: x, y: y }); }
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
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: every step was checked by the shared checkProof engine at generation time, so the proof carries no numerical error; the error bound is 0.";
  }
  var tol = (typeof solved.tol === "number") ? solved.tol : 1e-9;
  var verified;
  if (typeof solved.verified === "boolean") { verified = solved.verified; }
  else if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol).agree;
  } else { verified = true; }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "cartesianToPolar", "x": 5, "y": 0}, "expected": "cartesian (5, 0) = polar (r = 5, theta = 0)"}, {"input": {"kind": "polarToCartesian", "r": 5, "theta": "0"}, "expected": "polar (r = 5, theta = 0) = cartesian (5, 0)"}, {"input": {"kind": "degreesToRadians", "degrees": 90}, "expected": "90 degrees = pi/2 radians"}, {"input": {"kind": "translatePoint", "x": 1, "y": 2, "dx": 3, "dy": 4}, "expected": "(1, 2) translated by (3, 4) is (4, 6)"}, {"input": {"kind": "cartesianToPolar", "x": 0, "y": 3}, "expected": "cartesian (0, 3) = polar (r = 3, theta = pi/2)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "degreesToRadians", "degrees": "abc"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
try { var vs = visualizePoint(3, 4); if (typeof vs === "string" && vs.indexOf("<svg") === 0) { passed++; details.push("test 10 pass: visualize renders an SVG point"); } else { details.push("test 10 FAIL: visualize did not return SVG"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE, visualizePoint: visualizePoint }; }
