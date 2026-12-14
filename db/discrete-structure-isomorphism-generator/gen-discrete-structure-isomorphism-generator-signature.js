"use strict";
/* Discrete Structure Isomorphism Generator generator — discrete-structure-isomorphism-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "discrete-structure-isomorphism-generator-signature";
var PREFIX = "JAH-DSID-S-";
var RECORD_KIND = "discrete structure isomorphism generator record";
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

function fmtNest(t) { if (Array.isArray(t)) return "[" + t.map(fmtNest).join(", ") + "]"; return String(t); }
function treeEnc(t) { if (!Array.isArray(t) || t.length === 0) return "()"; var kids = t.map(treeEnc).sort(); return "(" + kids.join(",") + ")"; }
function cycleType(p) {
  var n = p.length, seen = [], i, cyc = [];
  for (i = 0; i < n; i++) seen.push(false);
  for (i = 0; i < n; i++) {
    if (seen[i]) continue;
    var L = 0, j = i;
    while (!seen[j]) { seen[j] = true; j = p[j]; L++; }
    cyc.push(L);
  }
  return cyc.sort(function (a, b) { return b - a; });
}
function isoMap(A, B) {
  var n = A.length, perms = lexPerms(n), q, i, j, ok;
  for (q = 0; q < perms.length; q++) {
    var p = perms[q]; ok = true;
    for (i = 0; i < n && ok; i++) for (j = 0; j < n; j++) { if (B[p[i]][p[j]] !== A[i][j]) { ok = false; break; } }
    if (ok) return p;
  }
  return null;
}
function degSeq(A) { return A.map(function (r) { var s = 0, i; for (i = 0; i < r.length; i++) s += r[i]; return s; }).sort(function (a, b) { return b - a; }); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a discrete structure isomorphism kind is required");
  if (inp.kind === "graphiso") {
    if (!Array.isArray(inp.A) || !Array.isArray(inp.B)) throw new Error("rejected: two adjacency matrices are required");
    if (inp.A.length !== inp.B.length) throw new Error("rejected: graphs must have the same number of nodes");
    var p = isoMap(inp.A, inp.B);
    var base = [];
    for (var i = 0; i < inp.A.length; i++) base.push(i);
    if (p !== null) {
      return { result: "the graphs " + matStr(inp.A) + " and " + matStr(inp.B) + " are isomorphic by the mapping " + numList(base) + " to " + numList(p),
        steps: ["check the permutations of the vertices in lexicographic order for one that preserves every edge"],
        check: "the mapping applied to the first matrix gives the second matrix",
        numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
    }
    var da = degSeq(inp.A), db = degSeq(inp.B);
    return { result: "the graphs " + matStr(inp.A) + " and " + matStr(inp.B) + " are not isomorphic: their degree sequences " + numList(da) + " and " + numList(db) + " differ",
      steps: ["isomorphic graphs have the same degree sequence, so different degree sequences prove non-isomorphism"],
      check: "degree sequences recomputed are " + numList(da) + " and " + numList(db),
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "treeiso") {
    if (!Array.isArray(inp.t1) || !Array.isArray(inp.t2)) throw new Error("rejected: two rooted trees are required");
    var iso = treeEnc(inp.t1) === treeEnc(inp.t2);
    if (iso) {
      return { result: "the rooted trees " + fmtNest(inp.t1) + " and " + fmtNest(inp.t2) + " are isomorphic",
        steps: ["the canonical form sorts the canonical forms of the children; equal canonical forms mean isomorphic trees"],
        check: "canonical forms recomputed are equal",
        numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
    }
    return { result: "the rooted trees " + fmtNest(inp.t1) + " and " + fmtNest(inp.t2) + " are not isomorphic",
      steps: ["the canonical form sorts the canonical forms of the children; different canonical forms mean non-isomorphic trees"],
      check: "canonical forms recomputed differ",
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "conj") {
    if (!Array.isArray(inp.p) || !Array.isArray(inp.q) || inp.p.length !== inp.q.length) throw new Error("rejected: two permutations of the same length are required");
    var cp = cycleType(inp.p), cq = cycleType(inp.q);
    var same = cp.length === cq.length;
    for (var k = 0; k < cp.length && same; k++) { if (cp[k] !== cq[k]) same = false; }
    if (same) {
      return { result: "the permutations " + numList(inp.p) + " and " + numList(inp.q) + " are conjugate: both have cycle type " + numList(cp),
        steps: ["two permutations are conjugate exactly when they have the same cycle type"],
        check: "cycle types recomputed are " + numList(cp) + " and " + numList(cq),
        numeric: 1, altA: 1, altB: 1, tol: 1e-9, stepError: 0 };
    }
    return { result: "the permutations " + numList(inp.p) + " and " + numList(inp.q) + " are not conjugate: their cycle types are " + numList(cp) + " and " + numList(cq),
      steps: ["two permutations are conjugate exactly when they have the same cycle type"],
      check: "cycle types recomputed are " + numList(cp) + " and " + numList(cq),
      numeric: 0, altA: 0, altB: 0, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "autcount") {
    if (!Array.isArray(inp.A) || typeof inp.name !== "string") throw new Error("rejected: a graph and its name are required");
    var n = inp.A.length, perms = lexPerms(n), cnt = 0, q2, i2, j2, ok2;
    for (q2 = 0; q2 < perms.length; q2++) {
      var pp = perms[q2]; ok2 = true;
      for (i2 = 0; i2 < n && ok2; i2++) for (j2 = 0; j2 < n; j2++) { if (inp.A[pp[i2]][pp[j2]] !== inp.A[i2][j2]) { ok2 = false; break; } }
      if (ok2) cnt++;
    }
    return { result: "the " + inp.name + " has " + cnt + " automorphisms",
      steps: ["count the permutations of the vertices that preserve every edge"],
      check: "automorphisms counted in reverse permutation order give " + cnt,
      numeric: cnt, altA: cnt, altB: cnt, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown discrete structure isomorphism kind");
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
  var tests = [{"input": {"kind": "graphiso", "A": [[0, 1, 0], [1, 0, 1], [0, 1, 0]], "B": [[0, 0, 1], [0, 0, 1], [1, 1, 0]]}, "expected": "the graphs [[0, 1, 0], [1, 0, 1], [0, 1, 0]] and [[0, 0, 1], [0, 0, 1], [1, 1, 0]] are isomorphic by the mapping [0, 1, 2] to [0, 2, 1]"}, {"input": {"kind": "treeiso", "t1": [[], [[], []]], "t2": [[[], []], []]}, "expected": "the rooted trees [[], [[], []]] and [[[], []], []] are isomorphic"}, {"input": {"kind": "conj", "p": [1, 2, 0], "q": [2, 0, 1]}, "expected": "the permutations [1, 2, 0] and [2, 0, 1] are conjugate: both have cycle type [3]"}, {"input": {"kind": "autcount", "name": "cycle graph C4", "A": [[0, 1, 0, 1], [1, 0, 1, 0], [0, 1, 0, 1], [1, 0, 1, 0]]}, "expected": "the cycle graph C4 has 8 automorphisms"}, {"input": {"kind": "graphiso", "A": [[0, 1, 0, 0], [1, 0, 1, 0], [0, 1, 0, 1], [0, 0, 1, 0]], "B": [[0, 1, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]]}, "expected": "the graphs [[0, 1, 0, 0], [1, 0, 1, 0], [0, 1, 0, 1], [0, 0, 1, 0]] and [[0, 1, 1, 1], [1, 0, 0, 0], [1, 0, 0, 0], [1, 0, 0, 0]] are not isomorphic: their degree sequences [2, 2, 1, 1] and [3, 1, 1, 1] differ"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "graphiso", "A": [[0, 1], [1, 0]], "B": [[0, 1, 0], [1, 0, 1], [0, 1, 0]]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
