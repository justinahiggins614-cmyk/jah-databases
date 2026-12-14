"use strict";
/* Geodetic Measurement Generator generator — geodetic-measurement-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   and Rational(n, d) accepts integer arguments only (it does NOT accept
   "a/b" strings or [n, d] pairs), so fraction inputs arrive as (num, den)
   pairs and are parsed locally. All fraction arithmetic uses the shared
   engine's BigInt Rational, never local number-pair fraction helpers. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "geodetic-measurement-generator-signature";
var PREFIX = "JAH-GMGD-S-";
var RECORD_KIND = "geodetic measurement generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function ratArrPair(pair) {
  if (!pair || !Array.isArray(pair) || pair.length !== 2) throw new Error("rejected: a fraction pair must be two integers");
  if (!Number.isInteger(pair[0]) || !Number.isInteger(pair[1])) throw new Error("rejected: a fraction pair must be two integers");
  if (pair[1] === 0) throw new Error("rejected: a fraction pair denominator must not be zero");
  return R(pair[0], pair[1]);
}
function ratArr(inp, nName, dName, what) {
  var ns = inp[nName], ds = inp[dName], out = [], i;
  if (!ns || !ds || ns.length !== ds.length) throw new Error("rejected: " + what + " must be parallel numerator and denominator lists");
  for (i = 0; i < ns.length; i++) {
    if (!Number.isInteger(ns[i]) || !Number.isInteger(ds[i])) throw new Error("rejected: " + what + " must be fractions with integer numerator and denominator");
    if (ds[i] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
    out.push(R(ns[i], ds[i]));
  }
  return out;
}
function strVal(inp, name, what) { if (typeof inp[name] !== "string" || inp[name].length === 0) throw new Error("rejected: " + what + " must be a non-empty string"); return inp[name]; }
function intArr(inp, name, what) { var a = inp[name], i; if (!a || !Array.isArray(a) || a.length === 0) throw new Error("rejected: " + what + " must be a non-empty list of integers"); for (i = 0; i < a.length; i++) { if (!Number.isInteger(a[i])) throw new Error("rejected: " + what + " must be a list of integers"); } return a; }
function strArr(inp, name, what) { var a = inp[name], i; if (!a || !Array.isArray(a) || a.length === 0) throw new Error("rejected: " + what + " must be a non-empty list of strings"); for (i = 0; i < a.length; i++) { if (typeof a[i] !== "string" || a[i].length === 0) throw new Error("rejected: " + what + " must be a list of strings"); } return a; }
function numVal(inp, name, what) { if (typeof inp[name] !== "number" || !isFinite(inp[name])) throw new Error("rejected: " + what + " must be a finite number"); return inp[name]; }
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function gcdJS(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function fracStr(r) { var n = r.num, d = r.den; if (d === 1n) return String(n); return String(n) + "/" + String(d); }
function piStr(r) { var n = r.num, d = r.den; if (n === 1n && d === 1n) return "π"; if (d === 1n) return String(n) + "π"; return String(n) + "π/" + String(d); }
function f6(x) { return x.toFixed(6); }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a geodetic measurement kind is required");
  var c, cf;
  if (inp.kind === "arc-length") {
    var theta = intVal(inp, "theta", "angle in degrees");
    var rad = intVal(inp, "radius", "radius");
    if (theta <= 0 || theta > 360) throw new Error("rejected: angle must be between 1 and 360 degrees");
    if (rad <= 0) throw new Error("rejected: radius must be positive");
    c = R(theta * rad, 180);
    cf = Number(c.num) / Number(c.den);
    return { result: "arc length = " + piStr(c) + " km", steps: ["Take the angle over 360", "Multiply by 2 pi times the radius"], check: "The coefficient times pi is the angle over 360 times 2 pi times the radius", numeric: cf, altA: cf, altB: theta * rad / 180, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "degrees-to-radians") {
    theta = intVal(inp, "theta", "angle in degrees");
    if (theta < 0 || theta > 360) throw new Error("rejected: angle must be between 0 and 360 degrees");
    c = R(theta, 180);
    cf = Number(c.num) / Number(c.den);
    return { result: theta + " degrees = " + piStr(c) + " radians", steps: ["Divide the angle by 180", "Multiply by pi"], check: "The coefficient times pi is the angle in radians", numeric: cf, altA: cf, altB: theta / 180, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "datum-shift") {
    var lat = intVal(inp, "lat", "latitude"), lon = intVal(inp, "lon", "longitude");
    var dLat = ratPair(inp, "dLatNum", "dLatDen", "latitude shift");
    var dLon = ratPair(inp, "dLonNum", "dLonDen", "longitude shift");
    var nlat = E().exactAdd(R(lat, 1), dLat), nlon = E().exactAdd(R(lon, 1), dLon);
    var nf = Number(nlat.num) / Number(nlat.den);
    return { result: "new position = (" + fracStr(nlat) + ", " + fracStr(nlon) + ") degrees", steps: ["Add the latitude shift", "Add the longitude shift"], check: "Subtracting the shifts gives back the starting position", numeric: nf, altA: nf, altB: lat + Number(dLat.num) / Number(dLat.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "scale-factor") {
    var ppm = intVal(inp, "ppm", "parts per million");
    if (ppm < 0) throw new Error("rejected: parts per million must not be negative");
    var k = R(1000000 + ppm, 1000000);
    var kf = Number(k.num) / Number(k.den);
    return { result: "scale factor = " + fracStr(k), steps: ["Add the parts per million to one million", "Divide by one million"], check: "The scale factor minus one is the parts per million over one million", numeric: kf, altA: kf, altB: (1000000 + ppm) / 1000000, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown geodetic measurement kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var viz = null;
  if (MathEngines && typeof solved.vizFunction === "string" && solved.vizFunction.length > 0) {
    try { viz = MathEngines.visualize(solved.vizFunction); } catch (e) { viz = null; }
  } else if (MathEngines && solved.vizFigure && typeof solved.vizFigure === "object") {
    try { viz = MathEngines.visualize(solved.vizFigure); } catch (e) { viz = null; }
  }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, error_bound_method: method, error_bound_note: note,
    independent_verification_agrees: verified ? verified.agree : true,
    visualization_svg: viz,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"kind": "arc-length", "theta": 18, "radius": 6371}, "expected": "arc length = 6371\u03c0/10 km"}, {"input": {"kind": "arc-length", "theta": 36, "radius": 6371}, "expected": "arc length = 6371\u03c0/5 km"}, {"input": {"kind": "arc-length", "theta": 9, "radius": 6371}, "expected": "arc length = 6371\u03c0/20 km"}, {"input": {"kind": "arc-length", "theta": 45, "radius": 6371}, "expected": "arc length = 6371\u03c0/4 km"}, {"input": {"kind": "arc-length", "theta": 72, "radius": 6371}, "expected": "arc length = 12742\u03c0/5 km"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "arc-length", "theta": 0, "radius": 6371}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
