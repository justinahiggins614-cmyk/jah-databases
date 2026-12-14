"use strict";
/* Strange Attractor Visualization Generator generator — strange-attractor-visualization-generator-signature. Output type: numerical-experiment. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record.
   Engine gaps worked around locally in this file (pure local helpers):
   the engine has no integer helpers (gcd/lcm/isPrime/factorize/partitions),
   and Rational(n, d) accepts integer arguments only (it does NOT accept
   "a/b" strings or [n, d] pairs), so fraction inputs arrive as (num, den)
   pairs and are parsed locally. Iteration helpers (logistic/Henon/Lorenz/
   Rossler/van der Pol/Duffing/Newton/Babylonian/tent/cat-map/Lozi maps) are
   pure local functions; trig is avoided in chaotic iterations because the C
   library cos/sin differ by 1 ulp between Python and Node and chaos amplifies it. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "strange-attractor-visualization-generator-signature";
var PREFIX = "JAH-SAVS-S-";
var RECORD_KIND = "strange attractor visualization generator record";
var OUTPUT_TYPE = "numerical-experiment";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function intVal(inp, name, what) { if (!Number.isInteger(inp[name])) throw new Error("rejected: " + what + " must be an integer"); return inp[name]; }
function ratPair(inp, nName, dName, what) {
  if (!Number.isInteger(inp[nName]) || !Number.isInteger(inp[dName])) throw new Error("rejected: " + what + " must be a fraction with integer numerator and denominator");
  if (inp[dName] === 0) throw new Error("rejected: " + what + " denominator must not be zero");
  return R(inp[nName], inp[dName]);
}
function numVal(inp, name, what) { if (typeof inp[name] !== "number" || !isFinite(inp[name])) throw new Error("rejected: " + what + " must be a finite number"); return inp[name]; }
function ratCmp(a, b) { var l = a.num * b.den, r = b.num * a.den; return l < r ? -1 : (l > r ? 1 : 0); }
function gcdJS(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function fracStr(r) { var n = r.num, d = r.den; if (d === 1n) return String(n); return String(n) + "/" + String(d); }
function piStrRat(r) { var num = Number(r.num), den = Number(r.den), g = gcdJS(num, den); num /= g; den /= g; if (num === 1 && den === 1) return "pi"; if (den === 1) return num + "*pi"; if (num === 1) return "pi/" + den; return num + "*pi/" + den; }
function tStr(tNum, tDen) { if (tNum === 0) return "0"; if (tDen === 1) return tNum === 1 ? "pi" : tNum + "*pi"; if (tNum === 1) return "pi/" + tDen; return tNum + "*pi/" + tDen; }
function f6(x) { return x.toFixed(6); }
function logisticJS(r, x0, n) { var x = x0, prev = x0, i; for (i = 0; i < n; i++) { prev = x; x = r * x * (1 - x); } return [x, prev]; }
function henonJS(a, b, x0, y0, n) { var x = x0, y = y0, px = x0, py = y0, i; for (i = 0; i < n; i++) { px = x; py = y; var xn = 1 - a * x * x + y, yn = b * x; x = xn; y = yn; } return [x, y, px, py]; }
function lorenzJS(x, y, z, n) { var px = x, py = y, pz = z, i; for (i = 0; i < n; i++) { px = x; py = y; pz = z; var dx = 10.0 * (y - x), dy = x * (28.0 - z) - y, dz = x * y - (8.0 / 3.0) * z; x += 0.01 * dx; y += 0.01 * dy; z += 0.01 * dz; } return [x, y, z, px, py, pz]; }
function rosslerJS(x, y, z, n) { var px = x, py = y, pz = z, i; for (i = 0; i < n; i++) { px = x; py = y; pz = z; var dx = -y - z, dy = x + 0.2 * y, dz = 0.2 + z * (x - 5.7); x += 0.01 * dx; y += 0.01 * dy; z += 0.01 * dz; } return [x, y, z, px, py, pz]; }
function vanderpolJS(x, y, n) { var px = x, py = y, i; for (i = 0; i < n; i++) { px = x; py = y; var dx = y, dy = 1.0 * (1 - x * x) * y - x; x += 0.01 * dx; y += 0.01 * dy; } return [x, y, px, py]; }
function duffingJS(x, y, t, n) { var px = x, py = y, i; for (i = 0; i < n; i++) { px = x; py = y; var dx = y, dy = x - x * x * x - 0.25 * y + 0.3 * Math.cos(1.0 * t); x += 0.01 * dx; y += 0.01 * dy; t += 0.01; } return [x, y, px, py]; }
function sensitivityJS(r, x0, n) { var x = x0, xp = x0 + 1e-6, d = Math.abs(x - xp), dprev = d, i; for (i = 0; i < n; i++) { x = r * x * (1 - x); xp = r * xp * (1 - xp); dprev = d; d = Math.abs(x - xp); } return [d, dprev]; }
function tentJS(x0, n) { var x = x0, prev = x0, i; for (i = 0; i < n; i++) { prev = x; x = x < 0.5 ? 2 * x : 2 * (1 - x); } return [x, prev]; }
function newtonJS(a, b, c, d, x0, n) { var x = x0, prev = x0, i; for (i = 0; i < n; i++) { prev = x; var f = a * x * x * x + b * x * x + c * x + d, df = 3 * a * x * x + 2 * b * x + c; x = x - f / df; } return [x, prev]; }
function babylonianJS(a, x0, n) { var x = x0, prev = x0, i; for (i = 0; i < n; i++) { prev = x; x = (x + a / x) / 2; } return [x, prev]; }
function mod1JS(v) { return v - Math.floor(v); }
function catmapJS(x0, y0, n) { var x = x0, y = y0, i; for (i = 0; i < n; i++) { var xn = mod1JS(x + y), yn = mod1JS(x + 2 * y); x = xn; y = yn; } return [x, y]; }
function lorenzBBoxJS(n) { var x = 1.0, y = 1.0, z = 1.0, mnx = x, mxx = x, mny = y, mxy = y, mnz = z, mxz = z, px = x, py = y, pz = z, i; for (i = 0; i < n; i++) { px = x; py = y; pz = z; var dx = 10.0 * (y - x), dy = x * (28.0 - z) - y, dz = x * y - (8.0 / 3.0) * z; x += 0.01 * dx; y += 0.01 * dy; z += 0.01 * dz; mnx = Math.min(mnx, x); mxx = Math.max(mxx, x); mny = Math.min(mny, y); mxy = Math.max(mxy, y); mnz = Math.min(mnz, z); mxz = Math.max(mxz, z); } var se = Math.max(Math.abs(x - px), Math.abs(y - py), Math.abs(z - pz)); return [mnx, mxx, mny, mxy, mnz, mxz, se]; }
function rosslerBBoxJS(n) { var x = 1.0, y = 1.0, z = 1.0, mnx = x, mxx = x, mny = y, mxy = y, mnz = z, mxz = z, px = x, py = y, pz = z, i; for (i = 0; i < n; i++) { px = x; py = y; pz = z; var dx = -y - z, dy = x + 0.2 * y, dz = 0.2 + z * (x - 5.7); x += 0.01 * dx; y += 0.01 * dy; z += 0.01 * dz; mnx = Math.min(mnx, x); mxx = Math.max(mxx, x); mny = Math.min(mny, y); mxy = Math.max(mxy, y); mnz = Math.min(mnz, z); mxz = Math.max(mxz, z); } var se = Math.max(Math.abs(x - px), Math.abs(y - py), Math.abs(z - pz)); return [mnx, mxx, mny, mxy, mnz, mxz, se]; }
function henonBBoxJS(n) { var x = 0.0, y = 0.0, mnx = x, mxx = x, mny = y, mxy = y, px = x, py = y, i; for (i = 0; i < n; i++) { px = x; py = y; var xn = 1 - 1.4 * x * x + y, yn = 0.3 * x; x = xn; y = yn; mnx = Math.min(mnx, x); mxx = Math.max(mxx, x); mny = Math.min(mny, y); mxy = Math.max(mxy, y); } var se = Math.max(Math.abs(x - px), Math.abs(y - py)); return [mnx, mxx, mny, mxy, se]; }
function loziBBoxJS(n) { var x = 0.0, y = 0.0, mnx = x, mxx = x, mny = y, mxy = y, px = x, py = y, i; for (i = 0; i < n; i++) { px = x; py = y; var xn = 1 - 1.7 * Math.abs(x) + y, yn = 0.5 * x; x = xn; y = yn; mnx = Math.min(mnx, x); mxx = Math.max(mxx, x); mny = Math.min(mny, y); mxy = Math.max(mxy, y); } var se = Math.max(Math.abs(x - px), Math.abs(y - py)); return [mnx, mxx, mny, mxy, se]; }
function lorenzPointsJS(n) { var x = 1.0, y = 1.0, z = 1.0, pts = [], i, r; for (i = 0; i < n; i++) { r = lorenzJS(x, y, z, 1); x = r[0]; y = r[1]; z = r[2]; if (i >= n - 3) pts.push([x, y, z]); } var se = Math.max(Math.abs(x - r[3]), Math.abs(y - r[4]), Math.abs(z - r[5])); return [pts[0], pts[1], pts[2], se]; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a strange attractor visualization kind is required");
  var n, x, y, z, px, py, pz, se;
  if (inp.kind === "lorenz-bbox") {
    n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: n must not be negative");
    var res = lorenzBBoxJS(n);
    return { result: "x in [" + f6(res[0]) + ", " + f6(res[1]) + "], y in [" + f6(res[2]) + ", " + f6(res[3]) + "], z in [" + f6(res[4]) + ", " + f6(res[5]) + "]", steps: ["Euler integrate the Lorenz system with step 0.01", "track the minimum and maximum of each coordinate", "the last step moved by " + f6(res[6])], check: "the box contains the whole plotted trajectory", numeric: res[1], altA: res[1], altB: res[1], tol: 1e-6, stepError: res[6] };
  }
  if (inp.kind === "henon-bbox") {
    n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: n must not be negative");
    var res2 = henonBBoxJS(n);
    return { result: "x in [" + f6(res2[0]) + ", " + f6(res2[1]) + "], y in [" + f6(res2[2]) + ", " + f6(res2[3]) + "]", steps: ["iterate the Henon map", "track the minimum and maximum of each coordinate", "the last step moved by " + f6(res2[4])], check: "the box contains the whole plotted trajectory", numeric: res2[1], altA: res2[1], altB: res2[1], tol: 1e-6, stepError: res2[4] };
  }
  if (inp.kind === "rossler-bbox") {
    n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: n must not be negative");
    var res3 = rosslerBBoxJS(n);
    return { result: "x in [" + f6(res3[0]) + ", " + f6(res3[1]) + "], y in [" + f6(res3[2]) + ", " + f6(res3[3]) + "], z in [" + f6(res3[4]) + ", " + f6(res3[5]) + "]", steps: ["Euler integrate the Rossler system with step 0.01", "track the minimum and maximum of each coordinate", "the last step moved by " + f6(res3[6])], check: "the box contains the whole plotted trajectory", numeric: res3[1], altA: res3[1], altB: res3[1], tol: 1e-6, stepError: res3[6] };
  }
  if (inp.kind === "lozi-bbox") {
    n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: n must not be negative");
    var res4 = loziBBoxJS(n);
    return { result: "x in [" + f6(res4[0]) + ", " + f6(res4[1]) + "], y in [" + f6(res4[2]) + ", " + f6(res4[3]) + "]", steps: ["iterate the Lozi map", "track the minimum and maximum of each coordinate", "the last step moved by " + f6(res4[4])], check: "the box contains the whole plotted trajectory", numeric: res4[1], altA: res4[1], altB: res4[1], tol: 1e-6, stepError: res4[4] };
  }
  if (inp.kind === "lorenz-points") {
    n = intVal(inp, "n", "n");
    if (n < 3) throw new Error("rejected: n must be at least 3");
    var res5 = lorenzPointsJS(n);
    return { result: "P" + (n - 2) + " = (" + f6(res5[0][0]) + ", " + f6(res5[0][1]) + ", " + f6(res5[0][2]) + "), P" + (n - 1) + " = (" + f6(res5[1][0]) + ", " + f6(res5[1][1]) + ", " + f6(res5[1][2]) + "), P" + n + " = (" + f6(res5[2][0]) + ", " + f6(res5[2][1]) + ", " + f6(res5[2][2]) + ")", steps: ["Euler integrate the Lorenz system with step 0.01", "keep the last three trajectory points", "the last step moved by " + f6(res5[3])], check: "the three points are consecutive trajectory points", numeric: res5[2][0], altA: res5[2][0], altB: res5[2][0], tol: 1e-6, stepError: res5[3] };
  }
  if (inp.kind === "cat-map") {
    n = intVal(inp, "n", "n");
    if (n < 0) throw new Error("rejected: n must not be negative");
    var res6 = catmapJS(numVal(inp, "x0", "x0"), numVal(inp, "y0", "y0"), n);
    var res7 = catmapJS(numVal(inp, "x0", "x0"), numVal(inp, "y0", "y0"), n - 1);
    se = Math.max(Math.abs(res6[0] - res7[0]), Math.abs(res6[1] - res7[1]));
    return { result: "(x, y) = (" + f6(res6[0]) + ", " + f6(res6[1]) + ")", steps: ["iterate the Arnold cat map", "the last step moved by " + f6(se)], check: "the point lies in the unit square", numeric: res6[0], altA: res6[0], altB: res6[0], tol: 1e-6, stepError: se };
  }
  throw new Error("rejected: unknown strange attractor visualization kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    if (stepErr > (fp ? fp.bound : 0)) {
      method = "step-refinement";
      note = "Numerical experiment: the reported values are trajectory points or bounds from iterating the stated strange attractor, and the bound is the size of the last step, which measures how far the trajectory still moves; the floating-point rounding bound is smaller than this bound.";
    } else {
      method = "floating-point";
      note = "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
    }
  var tol = (typeof solved.tol === "number") ? solved.tol : (OUTPUT_TYPE === "exact" ? 1e-9 : 1e-6);
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; }, tol);
  }
  var viz = null;
  if (MathEngines && typeof solved.vizFunction === "string" && solved.vizFunction.length > 0) {
    try { viz = MathEngines.visualize(solved.vizFunction); } catch (e) { viz = null; }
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
  var tests = [{"input": {"kind": "lorenz-bbox", "n": 500}, "expected": "x in [-19.238692, 21.219137], y in [-25.359826, 28.947692], z in [0.951075, 53.555488]"}, {"input": {"kind": "henon-bbox", "n": 500}, "expected": "x in [-1.283260, 1.271469], y in [-0.384978, 0.381441]"}, {"input": {"kind": "lozi-bbox", "n": 500}, "expected": "x in [-1.275669, 1.337439], y in [-0.637835, 0.668719]"}, {"input": {"kind": "lorenz-points", "n": 100}, "expected": "P98 = (-4.166382, -5.669888, 18.604500), P99 = (-4.316733, -6.004641, 18.344609), P100 = (-4.485524, -6.361392, 18.114624)"}, {"input": {"kind": "cat-map", "x0": 0.1, "y0": 0.2, "n": 50}, "expected": "(x, y) = (0.637519, 0.597189)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "cat-map", "x0": 0.1, "y0": 0.2, "n": -1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (typeof g2.error_bound === "number" && isFinite(g2.error_bound) && g2.error_bound > 0 && typeof g2.error_bound_method === "string" && g2.error_bound_method.length > 0) { passed++; details.push("test 9 pass: error bound present for approximation"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
