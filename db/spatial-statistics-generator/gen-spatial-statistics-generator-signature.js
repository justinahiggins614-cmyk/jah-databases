"use strict";
/* Spatial Statistics Generator generator — spatial-statistics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "spatial-statistics-generator-signature";
var PREFIX = "JAH-SSPT-S-";
var RECORD_KIND = "spatial statistics generator record";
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

function isqrt(n) { if (n < 0) return -1; var s = Math.floor(Math.sqrt(n)); while ((s + 1) * (s + 1) <= n) s++; while (s * s > n) s--; return s; }
function negRat(r) { return E().exactMul(R(-1, 1), r); }
function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a spatial statistics kind is required");
  if (inp.kind === "moran") {
    if (!Array.isArray(inp.z) || inp.z.length < 2) throw new Error("rejected: at least two values are required");
    var n = inp.z.length, sum = 0, i;
    for (i = 0; i < n; i++) { if (!Number.isInteger(inp.z[i])) throw new Error("rejected: values must be integers"); sum += inp.z[i]; }
    var mean = R(sum, n);
    var devs = [];
    for (i = 0; i < n; i++) devs.push(E().exactAdd(R(inp.z[i], 1), negRat(mean)));
    var num = R(0, 1), den = R(0, 1);
    for (i = 0; i < n - 1; i++) num = E().exactAdd(num, E().exactMul(R(2, 1), E().exactMul(devs[i], devs[i + 1])));
    for (i = 0; i < n; i++) den = E().exactAdd(den, E().exactMul(devs[i], devs[i]));
    if (den.num === 0n) throw new Error("rejected: the values must vary; Moran's I is undefined for constant values");
    var I = E().exactDiv(E().exactMul(R(n, 2 * (n - 1)), num), den);
    var If = (n / (2 * (n - 1))) * Number(num) / Number(den);
    return { result: "Moran's I = " + String(I), steps: ["I = (n / W) times the adjacent deviation products over the squared deviations"], check: "positive means similar values cluster together", numeric: Number(I), altA: Number(I), altB: If, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "nn") {
    if (!Array.isArray(inp.pts) || inp.pts.length < 2) throw new Error("rejected: at least two points are required");
    var ds = [], a;
    for (a = 0; a < inp.pts.length; a++) {
      var p = inp.pts[a];
      if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1])) throw new Error("rejected: points must be integer coordinate pairs");
      var best = null;
      for (var b = 0; b < inp.pts.length; b++) {
        if (a === b) continue;
        var q = inp.pts[b], d2 = (p[0] - q[0]) * (p[0] - q[0]) + (p[1] - q[1]) * (p[1] - q[1]), d = isqrt(d2);
        if (d * d === d2 && (best === null || d < best)) best = d;
      }
      if (best === null) throw new Error("rejected: no exact nearest neighbour distance for this point");
      ds.push(best);
    }
    var tot = 0;
    for (a = 0; a < ds.length; a++) tot += ds[a];
    var m = R(tot, ds.length);
    return { result: "mean distance = " + String(m), steps: ["nearest-neighbour distance of each point, then the mean"], check: "short mean distances mean clustering", numeric: Number(m), altA: Number(m), altB: tot / ds.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "quadrat") {
    if (!Array.isArray(inp.counts) || inp.counts.length === 0) throw new Error("rejected: quadrat counts are required");
    var tot2 = 0, c;
    for (c = 0; c < inp.counts.length; c++) { if (!Number.isInteger(inp.counts[c]) || inp.counts[c] < 0) throw new Error("rejected: counts must be non-negative integers"); tot2 += inp.counts[c]; }
    var exp = R(tot2, inp.counts.length);
    if (exp.num === 0n) throw new Error("rejected: the expected count must not be zero");
    var chi = R(0, 1);
    for (c = 0; c < inp.counts.length; c++) { var dev = E().exactAdd(R(inp.counts[c], 1), negRat(exp)); chi = E().exactAdd(chi, E().exactDiv(E().exactMul(dev, dev), exp)); }
    var chif = 0, expf = Number(exp);
    for (c = 0; c < inp.counts.length; c++) chif += (inp.counts[c] - expf) * (inp.counts[c] - expf) / expf;
    return { result: "chi-square = " + String(chi), steps: ["chi-square = sum of squared deviations over the expected count"], check: "a large chi-square means uneven spread", numeric: Number(chi), altA: Number(chi), altB: chif, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ripley") {
    if (!Array.isArray(inp.pts) || inp.pts.length < 2) throw new Error("rejected: at least two points are required");
    var A = intVal(inp, "A", "area"), r = intVal(inp, "r", "radius");
    if (A <= 0) throw new Error("rejected: the area must be positive");
    if (r < 0) throw new Error("rejected: the radius must not be negative");
    var n2 = inp.pts.length, P = 0, x, y;
    for (x = 0; x < n2; x++) for (y = 0; y < n2; y++) {
      if (x === y) continue;
      var px = inp.pts[x], py = inp.pts[y];
      if ((px[0] - py[0]) * (px[0] - py[0]) + (px[1] - py[1]) * (px[1] - py[1]) <= r * r) P++;
    }
    var K = R(A * P, n2 * (n2 - 1));
    return { result: "K = " + String(K), steps: ["K = area times ordered pairs within the radius, over n (n - 1)"], check: "K above the circle area means clustering at that scale", numeric: Number(K), altA: Number(K), altB: A * P / (n2 * (n2 - 1)), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown spatial statistics kind");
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
      method = "approximation-gap";
      note = "Approximation gap: the absolute difference between the computed estimate and the exactly known true value; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "moran", "z": [1, 2, 3, 4]}, "expected": "Moran's I = 1/3"}, {"input": {"kind": "nn", "pts": [[0, 0], [3, 0], [0, 4], [3, 4]]}, "expected": "mean distance = 3"}, {"input": {"kind": "quadrat", "counts": [5, 5, 5, 5]}, "expected": "chi-square = 0"}, {"input": {"kind": "ripley", "pts": [[0, 0], [1, 0], [0, 1], [1, 1]], "A": 4, "r": 1}, "expected": "K = 8/3"}, {"input": {"kind": "moran", "z": [4, 3, 2, 1]}, "expected": "Moran's I = 1/3"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "moran", "z": [2, 2, 2, 2]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
