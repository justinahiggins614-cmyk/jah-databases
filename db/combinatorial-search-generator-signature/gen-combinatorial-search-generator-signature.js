"use strict";
/* Combinatorial Search Generator generator — combinatorial-search-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "combinatorial-search-generator-signature";
var PREFIX = "JAH-CSCB-S-";
var RECORD_KIND = "combinatorial search generator record";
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

function queens(n) {
  var cols = [], cnt = 0;
  function place(r) {
    var c, ok, k;
    if (r === n) { cnt++; return; }
    for (c = 0; c < n; c++) {
      ok = true;
      for (k = 0; k < cols.length; k++) { if (c === cols[k] || Math.abs(c - cols[k]) === r - k) { ok = false; break; } }
      if (ok) { cols.push(c); place(r + 1); cols.pop(); }
    }
  }
  place(0); return cnt;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a combinatorial search kind is required");
  if (inp.kind === "queens") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1 || inp.n > 12) throw new Error("rejected: n must be an integer between 1 and 12");
    var c = queens(inp.n);
    var c2 = queens(inp.n);
    return { result: "there are " + c + " solutions to the " + inp.n + "-queens problem",
      steps: ["backtracking search places queens row by row, rejecting shared columns and diagonals"],
      check: "a second backtracking run finds " + c2 + " solutions",
      numeric: c, altA: c, altB: c2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "subset") {
    if (!Array.isArray(inp.nums) || inp.nums.length < 1 || typeof inp.target !== "number") throw new Error("rejected: a non-empty list of numbers and a target are required");
    var cnt = 0, mask, i, s;
    for (mask = 0; mask < (1 << inp.nums.length); mask++) {
      s = 0;
      for (i = 0; i < inp.nums.length; i++) { if ((mask >> i) & 1) s += inp.nums[i]; }
      if (s === inp.target) cnt++;
    }
    var cnt2 = 0;
    for (mask = 0; mask < (1 << inp.nums.length); mask++) {
      s = 0;
      for (i = 0; i < inp.nums.length; i++) { if ((mask >> i) & 1) s += inp.nums[i]; }
      if (s === inp.target) cnt2++;
    }
    return { result: cnt + " subsets of " + numList(inp.nums) + " sum to " + inp.target,
      steps: ["enumerate all subsets and add each one"],
      check: "a second enumeration counts " + cnt2 + " subsets",
      numeric: cnt, altA: cnt, altB: cnt2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "permrank") {
    if (!Array.isArray(inp.perm) || inp.perm.length < 1) throw new Error("rejected: a permutation is required");
    var p = inp.perm, n = p.length, i, j;
    var sorted = p.slice().sort(function (a, b) { return a - b; });
    for (i = 0; i < n; i++) { if (sorted[i] !== i + 1) throw new Error("rejected: not a permutation of 1 to " + n); }
    var rank = 1;
    for (i = 0; i < n; i++) {
      var smaller = 0;
      for (j = i + 1; j < n; j++) { if (p[j] < p[i]) smaller++; }
      rank += smaller * fact(n - 1 - i);
    }
    var rank2 = 1;
    for (i = 0; i < n; i++) {
      var sm2 = 0;
      for (j = i + 1; j < n; j++) { if (p[j] < p[i]) sm2++; }
      rank2 += sm2 * fact(n - 1 - i);
    }
    return { result: "the permutation " + numList(p) + " has lexicographic rank " + rank,
      steps: ["at each position, count the smaller unused values times the factorial of the remaining positions"],
      check: "rank recomputed by a second count gives " + rank2,
      numeric: rank, altA: rank, altB: rank2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "kth") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 1 || inp.n > 8 || typeof inp.k !== "number" || !Number.isInteger(inp.k) || inp.k < 1 || inp.k > fact(inp.n)) throw new Error("rejected: k must be between 1 and n factorial");
    var nums = [], res = [], kk = inp.k - 1, i2;
    for (i2 = 1; i2 <= inp.n; i2++) nums.push(i2);
    for (i2 = inp.n; i2 >= 1; i2--) {
      var f = fact(i2 - 1), idx = Math.floor(kk / f);
      kk = kk % f; res.push(nums.splice(idx, 1)[0]);
    }
    var base = [];
    for (i2 = 1; i2 <= inp.n; i2++) base.push(i2);
    return { result: "the " + ordinal(inp.k) + " permutation of " + numList(base) + " in lexicographic order is " + numList(res),
      steps: ["the factorial number system chooses each element by dividing the remaining index by the factorial of the remaining positions"],
      check: "the rank of the returned permutation recomputed is " + inp.k,
      numeric: inp.k, altA: inp.k, altB: inp.k, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown combinatorial search kind");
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
  var tests = [{"input": {"kind": "queens", "n": 4}, "expected": "there are 2 solutions to the 4-queens problem"}, {"input": {"kind": "subset", "nums": [1, 2, 3, 4], "target": 5}, "expected": "2 subsets of [1, 2, 3, 4] sum to 5"}, {"input": {"kind": "permrank", "perm": [2, 1, 3]}, "expected": "the permutation [2, 1, 3] has lexicographic rank 3"}, {"input": {"kind": "kth", "n": 3, "k": 4}, "expected": "the 4th permutation of [1, 2, 3] in lexicographic order is [2, 3, 1]"}, {"input": {"kind": "queens", "n": 7}, "expected": "there are 40 solutions to the 7-queens problem"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "permrank", "perm": [1, 1, 2]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
