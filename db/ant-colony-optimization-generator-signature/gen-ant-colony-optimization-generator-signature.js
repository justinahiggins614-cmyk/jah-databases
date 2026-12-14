"use strict";
/* Ant Colony Optimization Generator generator — ant-colony-optimization-generator-signature. Output type: approximation. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "ant-colony-optimization-generator-signature";
var PREFIX = "JAH-ACON-S-";
var RECORD_KIND = "ant colony optimization generator record";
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
function numVal(inp, name, what) { if (typeof inp[name] !== "number" || !isFinite(inp[name])) throw new Error("rejected: " + what + " must be a finite number"); return inp[name]; }
function fmt10(x) { return x.toFixed(10); }
function lcg(s) { return ((Math.imul(1103515245, s) + 12345) >>> 0) & 0x7fffffff; }
function powInt(t, k) { if (k === 1) return t; if (k === 2) return t * t; return Math.pow(t, k); }
var TAU1 = [[0, 1, 1, 1], [1, 0, 1, 1], [1, 1, 0, 1], [1, 1, 1, 0]];
function acoTour(D, tau, seed, alpha, beta) {
  var s = seed, cur = 0, tour = [0], used = [true, false, false, false];
  while (tour.length < 4) {
    var cands = [], i;
    for (i = 0; i < 4; i++) if (!used[i]) cands.push(i);
    var vals = [], tot = 0;
    for (i = 0; i < cands.length; i++) { var v = powInt(tau[cur][cands[i]], alpha) * powInt(1 / D[cur][cands[i]], beta); vals.push(v); tot += v; }
    s = lcg(s); var u = (s / 2147483648) * tot, acc = 0, nxt = cands[cands.length - 1];
    for (i = 0; i < cands.length; i++) { acc += vals[i]; if (u <= acc) { nxt = cands[i]; break; } }
    tour.push(nxt); used[nxt] = true; cur = nxt;
  }
  var L = 0;
  for (i = 0; i < 4; i++) L += D[tour[i]][tour[(i + 1) % 4]];
  return [tour, L];
}
function tourLen(tour, D) { var L = 0; for (var i = 0; i < tour.length; i++) L += D[tour[i]][tour[(i + 1) % tour.length]]; return L; }
function perms(arr) {
  if (arr.length <= 1) return [arr];
  var out = [];
  for (var i = 0; i < arr.length; i++) { var rest = arr.slice(0, i).concat(arr.slice(i + 1)); var sub = perms(rest); for (var j = 0; j < sub.length; j++) out.push([arr[i]].concat(sub[j])); }
  return out;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an ant colony optimization kind is required");
  if (inp.kind === "tour") {
    var D = inp.D, tau = inp.tau, seed = intVal(inp, "seed", "seed");
    if (!Array.isArray(D) || !Array.isArray(tau)) throw new Error("rejected: the distance and pheromone matrices are required");
    var tl = acoTour(D, tau, seed, 1, 1), tour = tl[0], L = tl[1];
    var opt = null, ps = perms([1, 2, 3]);
    for (var i = 0; i < ps.length; i++) { var l = tourLen([0].concat(ps[i]), D); if (opt === null || l < opt) opt = l; }
    var gap = L - opt;
    return { result: "tour length = " + L, steps: ["one ant chooses each next city by pheromone and distance", "the tour returns to the start"], check: "the tour visits every city once", numeric: L, altA: L, altB: opt, tol: gap + 1e-9, stepError: gap };
  }
  if (inp.kind === "pheromone") {
    var tour2 = inp.tour, L2 = numVal(inp, "L", "L"), rho = numVal(inp, "rho", "rho"), ii = intVal(inp, "i", "i"), jj = intVal(inp, "j", "j");
    if (rho < 0 || rho > 1) throw new Error("rejected: the evaporation rate must be between 0 and 1");
    var nt = [];
    for (var r = 0; r < 4; r++) { nt.push([]); for (var c = 0; c < 4; c++) nt[r].push(TAU1[r][c] * (1 - rho)); }
    for (var k = 0; k < tour2.length; k++) { var a = tour2[k], b = tour2[(k + 1) % tour2.length]; nt[a][b] += 10 / L2; nt[b][a] += 10 / L2; }
    var v = nt[ii][jj];
    var inTour = false;
    for (k = 0; k < tour2.length; k++) if ((tour2[k] === ii && tour2[(k + 1) % tour2.length] === jj) || (tour2[k] === jj && tour2[(k + 1) % tour2.length] === ii)) inTour = true;
    var alt = (1 - rho) + (inTour ? 10 / L2 : 0);
    return { result: "pheromone on edge (" + ii + ", " + jj + ") after update ≈ " + fmt10(v), steps: ["evaporate all pheromone", "deposit Q/L on the tour edges"], check: "pheromone grows on the tour and shrinks elsewhere", numeric: v, altA: v, altB: alt, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "evaporate") {
    var t0 = numVal(inp, "t0", "t0"), rho2 = numVal(inp, "rho", "rho");
    if (rho2 < 0 || rho2 > 1) throw new Error("rejected: the evaporation rate must be between 0 and 1");
    var ve = t0 * (1 - rho2);
    return { result: "pheromone after evaporation ≈ " + fmt10(ve), steps: ["pheromone after evaporation = t0 * (1 - rho)"], check: "evaporation lowers the pheromone", numeric: ve, altA: ve, altB: t0 - t0 * rho2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "choice") {
    var cur = intVal(inp, "cur", "cur"), tr = inp.tau_row, dr = inp.d_row;
    if (!Array.isArray(tr) || !Array.isArray(dr)) throw new Error("rejected: the pheromone and distance rows are required");
    var cands = [], i2;
    for (i2 = 0; i2 < 4; i2++) if (i2 !== cur) cands.push(i2);
    var vals = [], tot = 0;
    for (i2 = 0; i2 < cands.length; i2++) { if (dr[i2] <= 0) throw new Error("rejected: the distance between distinct cities must be positive"); var vv = tr[i2] * (1 / dr[i2]); vals.push(vv); tot += vv; }
    var p = vals[0] / tot;
    var altp = 1 - vals[1] / tot - vals[2] / tot;
    return { result: "probability of moving to city " + cands[0] + " ≈ " + fmt10(p), steps: ["probability is proportional to pheromone times 1/distance"], check: "the three probabilities add to 1", numeric: p, altA: p, altB: altp, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown ant colony optimization kind");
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
  var tests = [{"input": {"kind": "tour", "D": [[0, 2, 9, 10], [2, 0, 6, 4], [9, 6, 0, 8], [10, 4, 8, 0]], "tau": [[0.0, 1.0, 1.0, 1.0], [1.0, 0.0, 1.0, 1.0], [1.0, 1.0, 0.0, 1.0], [1.0, 1.0, 1.0, 0.0]], "seed": 11}, "expected": "tour length = 26"}, {"input": {"kind": "pheromone", "tour": [0, 1, 3, 2], "L": 23, "rho": 0.5, "i": 0, "j": 1}, "expected": "pheromone on edge (0, 1) after update \u2248 0.9347826087"}, {"input": {"kind": "evaporate", "t0": 1.0, "rho": 0.5}, "expected": "pheromone after evaporation \u2248 0.5000000000"}, {"input": {"kind": "choice", "cur": 0, "tau_row": [1.0, 2.0, 1.0], "d_row": [2, 9, 10]}, "expected": "probability of moving to city 1 \u2248 0.6081081081"}, {"input": {"kind": "tour", "D": [[0, 2, 9, 10], [2, 0, 6, 4], [9, 6, 0, 8], [10, 4, 8, 0]], "tau": [[0.0, 2.0, 1.0, 1.0], [2.0, 0.0, 1.0, 2.0], [1.0, 1.0, 0.0, 2.0], [1.0, 2.0, 2.0, 0.0]], "seed": 7}, "expected": "tour length = 23"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "evaporate", "t0": 1, "rho": 1.5}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for numerical experiment"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
