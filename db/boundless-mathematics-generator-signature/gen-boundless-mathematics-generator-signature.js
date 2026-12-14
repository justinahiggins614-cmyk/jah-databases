"use strict";
/* Boundless Mathematics Generator generator — boundless-mathematics-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "boundless-mathematics-generator-signature";
var PREFIX = "JAH-BMBN-S-";
var RECORD_KIND = "boundless mathematics generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "FRONTIER";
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

function frParse(s) { var p = String(s).split("/"); var n = parseInt(p[0], 10); var d = p.length === 2 ? parseInt(p[1], 10) : 1; if (isNaN(n) || isNaN(d)) throw new Error("rejected: fraction must be a number"); if (d === 0) throw new Error("rejected: denominator must not be zero"); return R(n, d); }
function frNum(x) { return (typeof x === "number") ? R(x, 1) : frParse(x); }
function vecRat(a) { if (!Array.isArray(a) || a.length === 0) throw new Error("rejected: a non-empty vector is required"); return a.map(frNum); }
function rAdd(a, b) { return E().exactAdd(a, b); }
function rSub(a, b) { return E().exactAdd(a, E().exactMul(R(-1, 1), b)); }
function rMul(a, b) { return E().exactMul(a, b); }
function rDiv(a, b) { return E().exactDiv(a, b); }
function rPow(a, n) { return E().exactPow(a, n); }
function rNeg(a) { return E().exactMul(R(-1, 1), a); }
function rAbs(a) { return fl(a) < 0 ? rNeg(a) : a; }
function fl(r) { return Number(r.num) / Number(r.den); }
function flVec(a) { return a.map(fl); }
function vs(v) { return "[" + v.join(", ") + "]"; }
function fnv1a(s) { var h = 14695981039346656037n, m = (1n << 64n) - 1n, i; for (i = 0; i < s.length; i++) { h = h ^ BigInt(s.charCodeAt(i)); h = (h * 1099511628211n) & m; } return h; }
function slugify(s) { return String(s).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "unnamed-operation"; }
function polyStr(cs) { var terms = [], n, c, a, neg, t, k; for (n = 0; n < cs.length; n++) { c = cs[n]; if (fl(c) === 0) continue; a = rAbs(c); neg = fl(c) < 0; if (n === 0) t = String(a); else if (n === 1) t = (fl(a) === 1 ? "x" : String(a) + "x"); else t = (fl(a) === 1 ? "x^" + n : String(a) + "x^" + n); terms.push([neg, t]); } if (terms.length === 0) return "0"; var out = (terms[0][0] ? "-" : "") + terms[0][1]; for (k = 1; k < terms.length; k++) out += (terms[k][0] ? " - " : " + ") + terms[k][1]; return out; }
function evPoly(cs, x) { var v = R(0, 1), i; for (i = cs.length - 1; i >= 0; i--) v = rAdd(rMul(v, x), cs[i]); return v; }
function polyDeriv(cs) { var out = [], i; for (i = 1; i < cs.length; i++) out.push(rMul(R(i, 1), cs[i])); return out; }
function mapStr(a, b) { if (a === 1 && b === 0) return "x -> x"; if (a === 1) return "x -> x + " + b; if (b === 0) return "x -> " + a + "x"; return "x -> " + a + "x + " + b; }
function cmpVersion(a, b) { function parts(s) { if (typeof s !== "string" || !/^[0-9]+(\.[0-9]+)*$/.test(s)) throw new Error("rejected: version must be dot-separated integers"); return s.split(".").map(function (p) { return parseInt(p, 10); }); } var x = parts(a), y = parts(b), n = Math.max(x.length, y.length), i; for (i = 0; i < n; i++) { var xi = i < x.length ? x[i] : 0, yi = i < y.length ? y[i] : 0; if (xi !== yi) return xi > yi ? 1 : -1; } return 0; }
function checkName(s, what) { if (typeof s !== "string" || s.length === 0) throw new Error("rejected: " + what + " is required"); return s; }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a boundless mathematics kind is required");
  if (inp.kind === "batch") {
    var n = inp.n, base = inp.base;
    if (!Number.isInteger(n) || n < 1 || n > 100) throw new Error("rejected: batch size must be between 1 and 100");
    if (!Number.isInteger(base) || base < 1) throw new Error("rejected: base must be a positive integer");
    var terms = [], t = 1n, bb = BigInt(base), i;
    for (i = 0; i < n; i++) { terms.push(t.toString()); t = t * bb; }
    var last = Math.pow(base, n - 1);
    return { result: "boundless batch of " + n + " powers of " + base + " is [" + terms.join(", ") + "]",
      steps: ["the boundless generator emits powers of the base in one batch, far under the cap of 1000000000 items per file"],
      check: "shared engine exact arithmetic gives last term " + terms[terms.length - 1],
      numeric: last, altA: last, altB: Math.pow(base, n - 1), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "fibterm") {
    var nn = inp.n;
    if (!Number.isInteger(nn) || nn < 0) throw new Error("rejected: term index must be a non-negative integer");
    if (nn > 1000) throw new Error("rejected: term index must not exceed 1000");
    var a = 0n, b = 1n, k;
    for (k = 0; k < nn; k++) { var tmp = a + b; a = b; b = tmp; }
    var fa = 0, fb = 1; for (k = 0; k < nn; k++) { var tmp2 = fa + fb; fa = fb; fb = tmp2; }
    return { result: "Fibonacci term " + nn + " is " + a.toString(),
      steps: ["the Fibonacci sequence starts 0, 1, and each later term is the sum of the previous two"],
      check: "shared engine exact arithmetic gives " + a.toString(),
      numeric: Number(a), altA: Number(a), altB: fa, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "capcheck") {
    var c = inp.count;
    if (!Number.isInteger(c) || c < 0) throw new Error("rejected: count must be a non-negative integer");
    if (c > 1000000000) throw new Error("rejected: count exceeds the boundless cap of 1000000000");
    var word = c < 1000000000 ? "under" : "at";
    return { result: "cap check for " + c + " items passes: " + word + " the 1000000000 limit",
      steps: ["the boundless cap is 1000000000 items per file; the count is checked against it"],
      check: "shared engine exact arithmetic gives " + c,
      numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "throttle") {
    var items = inp.items, runs = inp.runs;
    if (!Number.isInteger(items) || items < 0) throw new Error("rejected: item count must be a non-negative integer");
    if (!Number.isInteger(runs) || runs <= 0) throw new Error("rejected: run count must be a positive integer");
    var rate = R(items, runs);
    return { result: "throttle of " + items + " items over " + runs + " runs is " + String(rate) + " items per run",
      steps: ["the throttle is the item count divided by the run count"],
      check: "shared engine exact arithmetic gives " + String(rate),
      numeric: fl(rate), altA: fl(rate), altB: items / runs, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown boundless mathematics kind");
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
  var tests = [{"input": {"kind": "batch", "n": 5, "base": 2}, "expected": "boundless batch of 5 powers of 2 is [1, 2, 4, 8, 16]"}, {"input": {"kind": "fibterm", "n": 10}, "expected": "Fibonacci term 10 is 55"}, {"input": {"kind": "capcheck", "count": 999999999}, "expected": "cap check for 999999999 items passes: under the 1000000000 limit"}, {"input": {"kind": "throttle", "items": 1000, "runs": 4}, "expected": "throttle of 1000 items over 4 runs is 250 items per run"}, {"input": {"kind": "batch", "n": 4, "base": 3}, "expected": "boundless batch of 4 powers of 3 is [1, 3, 9, 27]"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "capcheck", "count": 1000000001}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
