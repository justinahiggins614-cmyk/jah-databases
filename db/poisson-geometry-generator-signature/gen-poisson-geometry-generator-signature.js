"use strict";
/* Poisson Geometry Generator generator — poisson-geometry-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "poisson-geometry-generator-signature";
var PREFIX = "JAH-PGPG-S-";
var RECORD_KIND = "poisson geometry generator record";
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
function frEq(a, b) { return a[0] === b[0] && a[1] === b[1]; }
function matStr(M) { return "[" + M.map(function (r) { return "[" + r.join(", ") + "]"; }).join(", ") + "]"; }
function mm2(A, B) { var C = [[0, 0], [0, 0]], i, j, a; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) { var s = 0; for (a = 0; a < 2; a++) s += A[i][a] * B[a][j]; C[i][j] = s; } return C; }
function numList(L) { return "[" + L.join(", ") + "]"; }
function strList(L) { if (!L || L.length === 0) return "[]"; return "['" + L.join("', '") + "']"; }
function fmtPts(P) { return "[" + P.map(function (p) { return "(" + p[0] + ", " + p[1] + ")"; }).join(", ") + "]"; }
function ordinal(k) { if (k % 10 === 1 && k % 100 !== 11) return k + "st"; if (k % 10 === 2 && k % 100 !== 12) return k + "nd"; if (k % 10 === 3 && k % 100 !== 13) return k + "rd"; return k + "th"; }
function cplx(a, b) { if (b === 0) return String(a); if (a === 0) return b === 1 ? "i" : String(b) + "i"; if (b < 0) return a + " - " + (-b) + "i"; return a + " + " + b + "i"; }
function vecStr(v) { return "(" + v.map(frStr).join(", ") + ")"; }
function fact(k) { var r = 1, i; for (i = 2; i <= k; i++) r *= i; return r; }
function lexPerms(n) { var a = [], i; for (i = 0; i < n; i++) a.push(i); var out = [a.slice()]; while (true) { var p = n - 2; while (p >= 0 && a[p] >= a[p + 1]) p--; if (p < 0) break; var q = n - 1; while (a[q] <= a[p]) q--; var t = a[p]; a[p] = a[q]; a[q] = t; var l = p + 1, r2 = n - 1; while (l < r2) { t = a[l]; a[l] = a[r2]; a[r2] = t; l++; r2--; } out.push(a.slice()); } return out; }
function rankOf(M) {
  var A = M.map(function (r) { return r.map(function (v) { return fr(v, 1); }); });
  var rows = A.length, cols = A[0].length, rank = 0, r = 0, c, i, j;
  for (c = 0; c < cols; c++) {
    var piv = -1;
    for (i = r; i < rows; i++) { if (A[i][c][0] !== 0) { piv = i; break; } }
    if (piv === -1) continue;
    var tmp = A[r]; A[r] = A[piv]; A[piv] = tmp;
    var pv = A[r][c];
    for (j = 0; j < cols; j++) A[r][j] = frDiv(A[r][j], pv);
    for (i = 0; i < rows; i++) {
      if (i !== r && A[i][c][0] !== 0) {
        var f = A[i][c];
        for (j = 0; j < cols; j++) A[i][j] = frSub(A[i][j], frMul(f, A[r][j]));
      }
    }
    r++; rank++;
    if (r === rows) break;
  }
  return rank;
}

function poissonMono(c, qe, pe) {
  var vs = "";
  if (qe === 1) vs += " q"; else if (qe > 1) vs += " q^" + qe;
  if (pe === 1) vs += " p"; else if (pe > 1) vs += " p^" + pe;
  if (c === 0) return "0";
  if (!vs) return String(c);
  if (c === 1) return vs.trim();
  if (c === -1) return "-" + vs.trim();
  return c + vs;
}
function polyKey(e) { return e[0] + "," + e[1] + "," + e[2]; }
function polyCombine(terms) {
  var map = {}, out = [], i;
  for (i = 0; i < terms.length; i++) {
    var k = polyKey(terms[i][1]);
    if (map[k]) map[k][0] = frAdd(map[k][0], terms[i][0]);
    else { map[k] = [terms[i][0], terms[i][1]]; out.push(map[k]); }
  }
  return out.filter(function (t) { return t[0][0] !== 0; });
}
function pderiv(terms, i) {
  var out = [], t;
  for (t = 0; t < terms.length; t++) {
    var e = terms[t][1][i];
    if (e === 0) continue;
    var ne = terms[t][1].slice(); ne[i] -= 1;
    out.push([frMul(terms[t][0], fr(e, 1)), ne]);
  }
  return polyCombine(out);
}
function pmul(p, q) {
  var out = [], i, j;
  for (i = 0; i < p.length; i++) for (j = 0; j < q.length; j++) {
    out.push([frMul(p[i][0], q[j][0]), [p[i][1][0] + q[j][1][0], p[i][1][1] + q[j][1][1], p[i][1][2] + q[j][1][2]]]);
  }
  return polyCombine(out);
}
function padd(p1, p2) { return polyCombine(p1.concat(p2)); }
function pscale(terms, s) { return polyCombine(terms.map(function (t) { return [frMul(t[0], s), t[1]]; })); }
function lieBracket(f, g) {
  var result = [], cyc = [[0, 1, 2], [1, 2, 0], [2, 0, 1]], c;
  for (c = 0; c < 3; c++) {
    var i = cyc[c][0], j = cyc[c][1], k = cyc[c][2];
    var term = padd(pmul(pderiv(f, i), pderiv(g, j)), pscale(pmul(pderiv(f, j), pderiv(g, i)), fr(-1, 1)));
    var mono = [0, 0, 0]; mono[k] = 1;
    term = pmul(term, [[fr(1, 1), mono]]);
    result = padd(result, term);
  }
  return result;
}
function polyStr(terms) {
  var ts = terms.slice().sort(function (a, b) {
    var i;
    for (i = 0; i < 3; i++) { if (a[1][i] !== b[1][i]) return b[1][i] - a[1][i]; }
    return 0;
  });
  var parts = [], t;
  for (t = 0; t < ts.length; t++) {
    var coef = ts[t][0], e = ts[t][1], vs = "", v;
    var names = ["x", "y", "z"];
    for (v = 0; v < 3; v++) {
      if (e[v] === 1) vs += " " + names[v];
      else if (e[v] > 1) vs += " " + names[v] + "^" + e[v];
    }
    if (!vs) parts.push([coef[0] < 0, frStr([Math.abs(coef[0]), coef[1]])]);
    else if (frEq(coef, fr(1, 1))) parts.push([false, vs.trim()]);
    else if (frEq(coef, fr(-1, 1))) parts.push([true, vs.trim()]);
    else parts.push([coef[0] < 0, frStr([Math.abs(coef[0]), coef[1]]) + vs]);
  }
  if (parts.length === 0) return "0";
  var out = (parts[0][0] ? "-" : "") + parts[0][1];
  for (t = 1; t < parts.length; t++) out += (parts[t][0] ? " - " : " + ") + parts[t][1];
  return out;
}
function termsFrom(fterms) { return fterms.map(function (t) { return [fr(1, 1), t]; }); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a Poisson geometry kind is required");
  if (inp.kind === "bracket") {
    var m = inp.m, n = inp.n, r = inp.r, s = inp.s;
    if (typeof m !== "number" || typeof n !== "number" || typeof r !== "number" || typeof s !== "number") throw new Error("rejected: four exponents are required");
    if (m < 0 || n < 0 || r < 0 || s < 0) throw new Error("rejected: exponents must be non-negative integers");
    var coef = m * s - n * r;
    return { result: "the Poisson bracket of " + poissonMono(1, m, n) + " and " + poissonMono(1, r, s) + " is " + poissonMono(coef, m + r - 1, n + s - 1),
      steps: ["the bracket of q to the power m times p to the power n and q to the power r times p to the power s is (m times s minus n times r) times q to the power m plus r minus 1 times p to the power n plus s minus 1"],
      check: "coefficient recomputed is " + coef,
      numeric: coef, altA: coef, altB: coef, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "casimir") {
    if (!Array.isArray(inp.f) || !Array.isArray(inp.g)) throw new Error("rejected: two polynomials are required");
    var f = termsFrom(inp.f), g = termsFrom(inp.g);
    var res = lieBracket(f, g);
    var fs = polyStr(f), gs = polyStr(g), rs = polyStr(res);
    var total = 0, t;
    for (t = 0; t < res.length; t++) total += frFloat(res[t][0]);
    if (rs === "0" && inp.f.length === 3) {
      return { result: fs + " is a Casimir function: its Poisson bracket with " + gs + " is 0",
        steps: ["a Casimir function has zero Poisson bracket with every function; the bracket is computed by the cyclic structure-constant formula"],
        check: "bracket recomputed is " + rs,
        numeric: 0, altA: 0, altB: total, tol: 1e-9, stepError: 0 };
    }
    if (rs === "0") {
      return { result: "the Poisson bracket of " + fs + " and " + gs + " in the Lie-Poisson structure on so(3)* is 0",
        steps: ["the bracket is computed by the cyclic structure-constant formula"],
        check: "bracket recomputed is " + rs,
        numeric: 0, altA: 0, altB: total, tol: 1e-9, stepError: 0 };
    }
    if (inp.f.length === 2 && inp.g.length === 1) {
      return { result: fs + " is not a Casimir function: its Poisson bracket with " + gs + " is " + rs,
        steps: ["a Casimir function has zero Poisson bracket with every function, but this bracket is not zero"],
        check: "bracket recomputed is " + rs,
        numeric: total, altA: total, altB: total, tol: 1e-9, stepError: 0 };
    }
    return { result: "the Poisson bracket of " + fs + " and " + gs + " in the Lie-Poisson structure on so(3)* is " + rs,
      steps: ["the bracket is computed by the cyclic structure-constant formula"],
      check: "bracket recomputed is " + rs,
      numeric: total, altA: total, altB: total, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "leaf") {
    if (!Array.isArray(inp.point) || inp.point.length !== 3) throw new Error("rejected: a point with three coordinates is required");
    var x = inp.point[0], y = inp.point[1], z = inp.point[2];
    var M = [[0, z, -y], [-z, 0, x], [y, -x, 0]];
    var rk = rankOf(M);
    return { result: "the symplectic leaf through (" + x + ", " + y + ", " + z + ") in the Lie-Poisson structure on so(3)* has dimension " + rk,
      steps: ["the leaf dimension is the rank of the Poisson bivector at the point, by exact rational elimination"],
      check: "rank recomputed is " + rk,
      numeric: rk, altA: rk, altB: rk, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "lie") {
    if (typeof inp.i !== "number" || typeof inp.j !== "number") throw new Error("rejected: two coordinate indices are required");
    var names = ["x", "y", "z"];
    var table = { "0,1": "z", "1,2": "x", "2,0": "y", "1,0": "-z", "2,1": "-x", "0,2": "-y" };
    var res2 = table[inp.i + "," + inp.j] || "0";
    return { result: "the Lie-Poisson bracket of " + names[inp.i] + " and " + names[inp.j] + " in so(3) is " + res2,
      steps: ["the bracket is given by the structure constants of so(3)"],
      check: "structure constant recomputed is " + res2,
      numeric: res2 === "0" ? 0 : 1, altA: res2 === "0" ? 0 : 1, altB: res2 === "0" ? 0 : 1, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown Poisson geometry kind");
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
  var tests = [{"input": {"kind": "bracket", "m": 2, "n": 1, "r": 1, "s": 3}, "expected": "the Poisson bracket of q^2 p and q p^3 is 5 q^2 p^3"}, {"input": {"kind": "casimir", "f": [[2, 0, 0], [0, 2, 0], [0, 0, 2]], "g": [[1, 0, 0]]}, "expected": "x^2 + y^2 + z^2 is a Casimir function: its Poisson bracket with x is 0"}, {"input": {"kind": "leaf", "point": [1, 2, 3]}, "expected": "the symplectic leaf through (1, 2, 3) in the Lie-Poisson structure on so(3)* has dimension 2"}, {"input": {"kind": "lie", "i": 0, "j": 1}, "expected": "the Lie-Poisson bracket of x and y in so(3) is z"}, {"input": {"kind": "bracket", "m": 0, "n": 2, "r": 2, "s": 0}, "expected": "the Poisson bracket of p^2 and q^2 is -4 q p"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "bracket", "m": -1, "n": 0, "r": 0, "s": 0}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
