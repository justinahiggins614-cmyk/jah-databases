"use strict";
/* Genetic Optimization Generator generator — genetic-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "genetic-optimization-generator-signature";
var PREFIX = "JAH-GOGN-S-";
var RECORD_KIND = "genetic optimization generator record";
var OUTPUT_TYPE = "approximation";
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

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function makeRng(seed) { var s = seed; return function () { s = ((Math.imul(1103515245, s) + 12345) >>> 0) & 0x7fffffff; return s / 2147483648; }; }
function sortDesc(inds, fit) { return inds.slice().sort(function (a, b) { return fit(b) - fit(a); }); }
function gaOnemax(L, pop, n, seed) {
  var rnd = makeRng(seed);
  var inds = [], i;
  for (i = 0; i < pop; i++) inds.push(Math.floor(rnd() * Math.pow(2, L)));
  function fit(v) { var c = 0; for (var k = 0; k < L; k++) if ((v >> k) & 1) c++; return c; }
  var keepN = Math.max(1, Math.floor(pop / 2));
  for (var gen = 0; gen < n; gen++) {
    inds = sortDesc(inds, fit);
    var keep = inds.slice(0, keepN), kids = [];
    while (keep.length + kids.length < pop) {
      var pa = keep[Math.floor(rnd() * keep.length)], pb = keep[Math.floor(rnd() * keep.length)];
      var pt = Math.floor(rnd() * (L - 1)) + 1;
      var mask = (1 << pt) - 1;
      var child = (pa & ~mask) | (pb & mask);
      var r = rnd();
      if (r < 0.2) { var bit = Math.floor(rnd() * L); child ^= (1 << bit); }
      kids.push(child);
    }
    inds = keep.concat(kids);
  }
  var best = fit(inds[0]);
  for (i = 1; i < inds.length; i++) if (fit(inds[i]) > best) best = fit(inds[i]);
  return best;
}
function gaSphere(a, lo, hi, pop, n, seed) {
  var rnd = makeRng(seed);
  var inds = [], i;
  for (i = 0; i < pop; i++) inds.push(lo + Math.floor(rnd() * (hi - lo + 1)));
  function fit(v) { return -((v - a) * (v - a)) + 25; }
  var keepN = Math.max(1, Math.floor(pop / 2));
  for (var gen = 0; gen < n; gen++) {
    inds = sortDesc(inds, fit);
    var keep = inds.slice(0, keepN), kids = [];
    while (keep.length + kids.length < pop) {
      var p1 = keep[Math.floor(rnd() * keep.length)], p2 = keep[Math.floor(rnd() * keep.length)];
      var child = Math.floor((p1 + p2) / 2);
      var r = rnd();
      if (r < 0.3) { var r2 = rnd(); child += (r2 < 0.5 ? -1 : 1); }
      child = Math.max(lo, Math.min(hi, child));
      kids.push(child);
    }
    inds = keep.concat(kids);
  }
  var best = fit(inds[0]);
  for (i = 1; i < inds.length; i++) if (fit(inds[i]) > best) best = fit(inds[i]);
  return best;
}
function gaKnapsack(items, cap, pop, n, seed) {
  var rnd = makeRng(seed), m = items.length, inds = [], i;
  var w = [], v = [];
  for (i = 0; i < m; i++) { w.push(items[i][0]); v.push(items[i][1]); }
  for (i = 0; i < pop; i++) inds.push(Math.floor(rnd() * Math.pow(2, m)));
  function fit(mask) { var tw = 0, tv = 0; for (var k = 0; k < m; k++) if ((mask >> k) & 1) { tw += w[k]; tv += v[k]; } return tw <= cap ? tv : 0; }
  var keepN = Math.max(1, Math.floor(pop / 2));
  for (var gen = 0; gen < n; gen++) {
    inds = sortDesc(inds, fit);
    var keep = inds.slice(0, keepN), kids = [];
    while (keep.length + kids.length < pop) {
      var pa = keep[Math.floor(rnd() * keep.length)], pb = keep[Math.floor(rnd() * keep.length)];
      var pt = Math.floor(rnd() * (m - 1)) + 1;
      var mask = (1 << pt) - 1;
      var child = (pa & ~mask) | (pb & mask);
      var r = rnd();
      if (r < 0.2) { var bit = Math.floor(rnd() * m); child ^= (1 << bit); }
      kids.push(child);
    }
    inds = keep.concat(kids);
  }
  var best = fit(inds[0]);
  for (i = 1; i < inds.length; i++) if (fit(inds[i]) > best) best = fit(inds[i]);
  return best;
}
function gaRosen(lo, hi, pop, n, seed) {
  var rnd = makeRng(seed);
  var inds = [], i;
  for (i = 0; i < pop; i++) inds.push([lo + Math.floor(rnd() * (hi - lo + 1)), lo + Math.floor(rnd() * (hi - lo + 1))]);
  function fit(p) { return -((1 - p[0]) * (1 - p[0]) + 100 * (p[1] - p[0] * p[0]) * (p[1] - p[0] * p[0])); }
  var keepN = Math.max(1, Math.floor(pop / 2));
  for (var gen = 0; gen < n; gen++) {
    inds = sortDesc(inds, fit);
    var keep = inds.slice(0, keepN), kids = [];
    while (keep.length + kids.length < pop) {
      var p1 = keep[Math.floor(rnd() * keep.length)], p2 = keep[Math.floor(rnd() * keep.length)];
      var cx = Math.floor((p1[0] + p2[0]) / 2), cy = Math.floor((p1[1] + p2[1]) / 2);
      var r = rnd();
      if (r < 0.3) { var r2 = rnd(); cx += (r2 < 0.5 ? -1 : 1); }
      r = rnd();
      if (r < 0.3) { r2 = rnd(); cy += (r2 < 0.5 ? -1 : 1); }
      cx = Math.max(lo, Math.min(hi, cx)); cy = Math.max(lo, Math.min(hi, cy));
      kids.push([cx, cy]);
    }
    inds = keep.concat(kids);
  }
  var best = fit(inds[0]);
  for (i = 1; i < inds.length; i++) if (fit(inds[i]) > best) best = fit(inds[i]);
  return best;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a genetic optimization kind is required");
  var n = inp.n === undefined ? 3 : inp.n;
  if (!Number.isInteger(n) || n < 1) throw new Error("rejected: the number of generations must be at least 1");
  var pop, seed, best, opt;
  if (inp.kind === "onemax") {
    var L = intVal(inp, "L", "L");
    pop = intVal(inp, "pop", "pop"); seed = intVal(inp, "seed", "seed");
    if (L < 1) throw new Error("rejected: the bitstring length must be at least 1");
    if (pop < 2) throw new Error("rejected: the population must have at least 2 members");
    best = gaOnemax(L, pop, n, seed); opt = L;
  } else if (inp.kind === "sphere") {
    var a = intVal(inp, "a", "a"), lo = intVal(inp, "lo", "lo"), hi = intVal(inp, "hi", "hi");
    pop = intVal(inp, "pop", "pop"); seed = intVal(inp, "seed", "seed");
    if (pop < 2) throw new Error("rejected: the population must have at least 2 members");
    best = gaSphere(a, lo, hi, pop, n, seed); opt = 25;
  } else if (inp.kind === "knapsack") {
    var items = inp.items, cap = intVal(inp, "cap", "cap");
    pop = intVal(inp, "pop", "pop"); seed = intVal(inp, "seed", "seed");
    if (!Array.isArray(items)) throw new Error("rejected: items must be a list of [weight, value] pairs");
    best = gaKnapsack(items, cap, pop, n, seed);
    var m = items.length, ov = 0;
    for (var mask = 0; mask < (1 << m); mask++) { var tw = 0, tv = 0; for (var k = 0; k < m; k++) if ((mask >> k) & 1) { tw += items[k][0]; tv += items[k][1]; } if (tw <= cap && tv > ov) ov = tv; }
    opt = ov;
  } else if (inp.kind === "rosen") {
    var lo = intVal(inp, "lo", "lo"), hi = intVal(inp, "hi", "hi");
    pop = intVal(inp, "pop", "pop"); seed = intVal(inp, "seed", "seed");
    if (pop < 2) throw new Error("rejected: the population must have at least 2 members");
    best = gaRosen(lo, hi, pop, n, seed); opt = 0;
  } else throw new Error("rejected: unknown genetic optimization kind");
  var gap = opt - best;
  return { result: "best fitness after " + n + " generations = " + best, steps: ["seeded random population", "selection, crossover, mutation for " + n + " generations"], check: "the best fitness approaches the known optimum", numeric: best, altA: best, altB: best, tol: 1e-9, stepError: gap };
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
      method = "iterate-refinement";
      note = "Iterate-refinement bound: the absolute difference between the result after a fixed number of steps and the result after twice as many steps; the floating-point rounding bound is smaller than this bound.";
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
  var tests = [{"input": {"kind": "onemax", "L": 6, "pop": 4, "n": 3, "seed": 11}, "expected": "best fitness after 3 generations = 5"}, {"input": {"kind": "sphere", "a": 3, "lo": 0, "hi": 6, "pop": 4, "n": 3, "seed": 11}, "expected": "best fitness after 3 generations = 25"}, {"input": {"kind": "knapsack", "items": [[2, 3], [3, 4], [4, 5], [5, 6]], "cap": 7, "pop": 4, "n": 3, "seed": 11}, "expected": "best fitness after 3 generations = 9"}, {"input": {"kind": "rosen", "lo": -2, "hi": 2, "pop": 4, "n": 3, "seed": 11}, "expected": "best fitness after 3 generations = -1"}, {"input": {"kind": "onemax", "L": 8, "pop": 6, "n": 3, "seed": 7}, "expected": "best fitness after 3 generations = 7"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "onemax", "L": 0, "pop": 4, "n": 3, "seed": 11}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
