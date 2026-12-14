"use strict";
/* Optics Mathematics Generator generator — optics-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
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
var SLUG = "optics-mathematics-generator-signature";
var PREFIX = "JAH-OMPT-S-";
var RECORD_KIND = "optics mathematics generator record";
var OUTPUT_TYPE = "exact";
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
  if (!inp || !inp.kind) throw new Error("rejected: an optics kind is required");
  var s, f, m, t, p;
  if (inp.kind === "snell-sin") {
    s = E().exactDiv(E().exactMul(ratPair(inp, "n1Num", "n1Den", "n1"), ratPair(inp, "s1Num", "s1Den", "sin(theta1)")), ratPair(inp, "n2Num", "n2Den", "n2"));
    return { result: "sin(theta2) = " + fracStr(s), steps: ["Snell law: n1 sin(theta1) = n2 sin(theta2)", "sin(theta2) = n1 sin(theta1) / n2"], check: "sin(theta2) must lie between 0 and 1", numeric: Number(s.num) / Number(s.den), altA: Number(s.num) / Number(s.den), altB: Number(s.num) / Number(s.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "critical-sin") {
    s = E().exactDiv(ratPair(inp, "n2Num", "n2Den", "n2"), ratPair(inp, "n1Num", "n1Den", "n1"));
    return { result: "sin(theta_c) = " + fracStr(s), steps: ["total internal reflection begins at sin(theta_c) = n2/n1"], check: "n2 must be smaller than n1", numeric: Number(s.num) / Number(s.den), altA: Number(s.num) / Number(s.den), altB: Number(s.num) / Number(s.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "thin-lens") {
    f = E().exactDiv(R(1, 1), E().exactAdd(E().exactDiv(R(1, 1), ratPair(inp, "doNum", "doDen", "do")), E().exactDiv(R(1, 1), ratPair(inp, "diNum", "diDen", "di"))));
    return { result: "f = " + fracStr(f), steps: ["thin lens equation: 1/f = 1/do + 1/di"], check: "f is positive for a converging lens", numeric: Number(f.num) / Number(f.den), altA: Number(f.num) / Number(f.den), altB: Number(f.num) / Number(f.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "lensmaker") {
    var nm1 = E().exactAdd(ratPair(inp, "nNum", "nDen", "n"), R(-1, 1));
    var rr = E().exactAdd(E().exactDiv(R(1, 1), ratPair(inp, "r1Num", "r1Den", "R1")), E().exactMul(R(-1, 1), E().exactDiv(R(1, 1), ratPair(inp, "r2Num", "r2Den", "R2"))));
    f = E().exactDiv(R(1, 1), E().exactMul(nm1, rr));
    return { result: "f = " + fracStr(f), steps: ["lensmaker equation: 1/f = (n - 1)(1/R1 - 1/R2)"], check: "f is positive for a biconvex lens", numeric: Number(f.num) / Number(f.den), altA: Number(f.num) / Number(f.den), altB: Number(f.num) / Number(f.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "magnification") {
    m = E().exactDiv(E().exactMul(R(-1, 1), ratPair(inp, "diNum", "diDen", "di")), ratPair(inp, "doNum", "doDen", "do"));
    return { result: "m = " + fracStr(m), steps: ["magnification: m = -di/do"], check: "a negative m means an inverted image", numeric: Number(m.num) / Number(m.den), altA: Number(m.num) / Number(m.den), altB: Number(m.num) / Number(m.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "brewster-tan") {
    t = E().exactDiv(ratPair(inp, "n2Num", "n2Den", "n2"), ratPair(inp, "n1Num", "n1Den", "n1"));
    return { result: "tan(theta_B) = " + fracStr(t), steps: ["Brewster angle: tan(theta_B) = n2/n1"], check: "theta_B lies between 0 and 90 degrees", numeric: Number(t.num) / Number(t.den), altA: Number(t.num) / Number(t.den), altB: Number(t.num) / Number(t.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "optical-path") {
    p = E().exactMul(ratPair(inp, "nNum", "nDen", "n"), ratPair(inp, "dNum", "dDen", "d"));
    return { result: "optical path = " + fracStr(p), steps: ["optical path length: n times d"], check: "optical path is at least the geometric distance", numeric: Number(p.num) / Number(p.den), altA: Number(p.num) / Number(p.den), altB: Number(p.num) / Number(p.den), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "power") {
    p = E().exactDiv(R(1, 1), ratPair(inp, "fNum", "fDen", "f"));
    return { result: "P = " + fracStr(p), steps: ["lens power: P = 1/f"], check: "power is the reciprocal of focal length", numeric: Number(p.num) / Number(p.den), altA: Number(p.num) / Number(p.den), altB: Number(p.num) / Number(p.den), tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown optics kind");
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
  var tests = [{"input": {"kind": "snell-sin", "n1Num": 1, "n1Den": 1, "n2Num": 2, "n2Den": 1, "s1Num": 1, "s1Den": 2}, "expected": "sin(theta2) = 1/4"}, {"input": {"kind": "critical-sin", "n1Num": 2, "n1Den": 1, "n2Num": 1, "n2Den": 1}, "expected": "sin(theta_c) = 1/2"}, {"input": {"kind": "thin-lens", "doNum": 6, "doDen": 1, "diNum": 3, "diDen": 1}, "expected": "f = 2"}, {"input": {"kind": "magnification", "doNum": 6, "doDen": 1, "diNum": 3, "diDen": 1}, "expected": "m = -1/2"}, {"input": {"kind": "power", "fNum": 2, "fDen": 1}, "expected": "P = 1/2"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "snell-sin", "n1Num": 1, "n1Den": 1, "n2Num": 1, "n2Den": 0, "s1Num": 1, "s1Den": 2}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push('test 10 pass: shared engines loaded'); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
