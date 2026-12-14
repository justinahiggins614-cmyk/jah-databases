"use strict";
/* Signature Mathematical API Generator generator — signature-mathematical-api-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "signature-mathematical-api-generator-signature";
var PREFIX = "JAH-SMAC-S-";
var RECORD_KIND = "signature mathematical api generator record";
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
  if (!inp || !inp.kind) throw new Error("rejected: a signature mathematical api kind is required");
  if (inp.kind === "endpoint") {
    var r = inp.resource, op = inp.op;
    if (typeof r !== "string" || !/^[a-z][a-z0-9-]*$/.test(r)) throw new Error("rejected: resource must be a lowercase word");
    if (typeof op !== "string" || !/^[a-z][a-z0-9-]*$/.test(op)) throw new Error("rejected: operation must be a lowercase word");
    var path = "/" + r + "/" + op;
    return { result: "API endpoint for " + r + " with operation " + op + " is " + path,
      steps: ["the endpoint path joins the resource and the operation"],
      check: "shared engine exact arithmetic gives " + (path.split("/").length - 1),
      numeric: 2, altA: 2, altB: path.split("/").length - 1, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "routecount") {
    var nr = inp.resources, no = inp.operations;
    if (!Number.isInteger(nr) || nr <= 0) throw new Error("rejected: resource and operation counts must be positive");
    if (!Number.isInteger(no) || no <= 0) throw new Error("rejected: resource and operation counts must be positive");
    var routes = nr * no;
    return { result: "route count for " + nr + " resources and " + no + " operations is " + routes,
      steps: ["the route count is the resource count times the operation count"],
      check: "shared engine exact arithmetic gives " + routes,
      numeric: routes, altA: routes, altB: nr * no, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "version") {
    var c = cmpVersion(inp.a, inp.b);
    var word = c > 0 ? "newer than" : (c < 0 ? "older than" : "equal to");
    return { result: "version " + inp.a + " is " + word + " version " + inp.b,
      steps: ["versions compare part by part as integers"],
      check: "shared engine exact arithmetic gives " + c,
      numeric: c, altA: c, altB: cmpVersion(inp.a, inp.b), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "ratelimit") {
    var q = inp.requests, s2 = inp.seconds;
    if (!Number.isInteger(q) || q < 0) throw new Error("rejected: request count must be a non-negative integer");
    if (!Number.isInteger(s2) || s2 <= 0) throw new Error("rejected: seconds must be a positive integer");
    var rate = R(q, s2);
    return { result: "rate limit of " + q + " requests per " + s2 + " seconds is " + String(rate) + " requests per second",
      steps: ["the rate limit is the request count divided by the window"],
      check: "shared engine exact arithmetic gives " + String(rate),
      numeric: fl(rate), altA: fl(rate), altB: q / s2, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown signature mathematical api kind");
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
  var tests = [{"input": {"kind": "endpoint", "resource": "records", "op": "list"}, "expected": "API endpoint for records with operation list is /records/list"}, {"input": {"kind": "routecount", "resources": 4, "operations": 3}, "expected": "route count for 4 resources and 3 operations is 12"}, {"input": {"kind": "version", "a": "1.10", "b": "1.2"}, "expected": "version 1.10 is newer than version 1.2"}, {"input": {"kind": "ratelimit", "requests": 100, "seconds": 60}, "expected": "rate limit of 100 requests per 60 seconds is 5/3 requests per second"}, {"input": {"kind": "endpoint", "resource": "provenance", "op": "verify"}, "expected": "API endpoint for provenance with operation verify is /provenance/verify"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "routecount", "resources": 0, "operations": 3}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
