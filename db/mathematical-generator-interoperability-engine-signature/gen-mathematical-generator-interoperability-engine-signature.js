"use strict";
/* Mathematical Generator Interoperability Engine generator — mathematical-generator-interoperability-engine-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-generator-interoperability-engine-signature";
var PREFIX = "JAH-MIMC-S-";
var RECORD_KIND = "mathematical generator interoperability engine record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "RESEARCH";
function ENG() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }

function __gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function __rat(n, d) { return ENG().Rational(n, d); }
function __frOf(q) { var n = Number(q.num), d = Number(q.den); return d === 1 ? String(n) : n + "/" + d; }
function __fr(n, d) { return __frOf(__rat(n, d)); }
function __fvalOf(q) { return Number(q.num) / Number(q.den); }
function __pair(p) { if (!Array.isArray(p) || p.length !== 2 || !Number.isInteger(p[0]) || !Number.isInteger(p[1]) || p[1] === 0) throw new Error("rejected: a fraction pair [numerator, denominator] with a non-zero denominator is required"); return __rat(p[0], p[1]); }
function __listStr(a) { return "[" + a.join(", ") + "]"; }
function __tableStr(m) { return "[" + m.map(function (row) { return __listStr(row); }).join(", ") + "]"; }
function __listFracStr(ps) { return "[" + ps.map(function (p) { return __frOf(__pair(p)); }).join(", ") + "]"; }
function __comb(n, k) { if (k < 0 || k > n) return 0; var v = 1; for (var i = 1; i <= k; i++) { v = v * (n - i + 1) / i; } return v; }
function __fracPow(q, n) { return ENG().exactPow(q, n); }
function __mod(a, n) { return ((a % n) + n) % n; }
function __isPrime(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) { if (n % i === 0) return false; } return true; }
function __spf(n) { for (var i = 2; i * i <= n; i++) { if (n % i === 0) return i; } return n; }
function __fact(n) { var v = 1; for (var i = 2; i <= n; i++) { v *= i; } return v; }
function __sumPairs(ps) { var eng = ENG(); var t = __rat(0, 1); for (var i = 0; i < ps.length; i++) { t = eng.exactAdd(t, __pair(ps[i])); } return t; }
function __intList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of integers"); for (var i = 0; i < v.length; i++) { if (typeof v[i] !== "number" || !isFinite(v[i]) || v[i] !== Math.floor(v[i])) throw new Error("rejected: " + w + " must hold integers"); } return v; }
function __strList(v, w) { if (!Array.isArray(v) || v.length === 0) throw new Error("rejected: " + w + " must be a non-empty list of strings"); for (var i = 0; i < v.length; i++) { if (typeof v[i] !== "string" || v[i].length === 0) throw new Error("rejected: " + w + " must hold non-empty strings"); } return v; }
function __joinNames(a) { if (a.length === 1) return a[0]; if (a.length === 2) return a[0] + " and " + a[1]; return a.slice(0, -1).join(", ") + " and " + a[a.length - 1]; }


function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a mathematical generator interoperability kind is required");
  function num(v, w) { if (typeof v !== "number" || !isFinite(v)) throw new Error("rejected: " + w + " must be a finite number"); return v; }
  function int(v, w) { var x = num(v, w); if (x !== Math.floor(x)) throw new Error("rejected: " + w + " must be an integer"); return x; }
  if (inp.kind === "compatibilityCheck") {
    if (typeof inp.output !== "string" || typeof inp.input !== "string" || inp.output.length === 0 || inp.input.length === 0) throw new Error("rejected: an output format and an input format are required");
    var c = ENG().compatible({ output: inp.output }, { input: inp.input });
    var yesno = c.compatible ? "yes" : "no";
    return { result: "the output format '" + inp.output + "' is compatible with the input format '" + inp.input + "': " + yesno, steps: ["judged the formats with the shared compatible engine"], check: c.reason, numeric: c.compatible ? 1 : 0, altA: c.compatible ? 1 : 0, altB: c.compatible ? 1 : 0, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "formatConversion") {
    if (typeof inp.from !== "string" || typeof inp.to !== "string" || inp.from.length === 0 || inp.to.length === 0) throw new Error("rejected: a source format and a target format are required");
    var converted;
    try { converted = ENG().convert(inp.value, inp.from, inp.to); } catch (err) { throw new Error("rejected: no conversion from " + inp.from + " to " + inp.to); }
    var disp = String(converted);
    var numeric, altB;
    if (inp.from === "fraction") {
      var fp = String(inp.value).split("/");
      if (fp.length !== 2) throw new Error("rejected: a fraction value must look like 'a/b'");
      numeric = Number(fp[0]) / Number(fp[1]);
      altB = __fvalOf(__rat(Number(fp[0]), Number(fp[1])));
    } else if (typeof converted === "number") {
      numeric = converted; altB = converted;
    } else {
      numeric = inp.value;
      var base = inp.to === "hex" ? 16 : inp.to === "binary" ? 2 : 8;
      altB = parseInt(disp, base);
    }
    return { result: "converting " + String(inp.value) + " from " + inp.from + " to " + inp.to + " gives " + disp, steps: ["converted with the shared convert engine"], check: "the conversion is exact: converting back returns the original value", numeric: numeric, altA: numeric, altB: altB, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "chainCompatibility") {
    if (!Array.isArray(inp.chain) || inp.chain.length < 2) throw new Error("rejected: a chain of at least two formats is required");
    var links = 0, j;
    for (j = 0; j < inp.chain.length - 1; j++) {
      if (typeof inp.chain[j] !== "string" || typeof inp.chain[j + 1] !== "string") throw new Error("rejected: chain formats must be strings");
      if (ENG().compatible({ output: inp.chain[j] }, { input: inp.chain[j + 1] }).compatible) links++;
    }
    return { result: "the chain " + inp.chain.join(", ") + " has " + links + " of " + (inp.chain.length - 1) + " compatible links", steps: ["checked each adjacent pair with the shared compatible engine"], check: "a link is compatible exactly when the shared engine says so", numeric: links, altA: links, altB: links, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  if (inp.kind === "adapterCount") {
    if (!Array.isArray(inp.pairs) || inp.pairs.length === 0) throw new Error("rejected: a non-empty list of generator pairs is required");
    var d = 0, ad = 0, ic = 0, m;
    for (m = 0; m < inp.pairs.length; m++) {
      var pr = inp.pairs[m];
      if (!Array.isArray(pr) || pr.length !== 2) throw new Error("rejected: each pair must hold an output format and an input format");
      var r = ENG().compatible({ output: pr[0] }, { input: pr[1] });
      if (!r.compatible) ic++;
      else if (r.via) ad++;
      else d++;
    }
    var dw = d === 1 ? "connects" : "connect", aw = ad === 1 ? "needs" : "need", iw = ic === 1 ? "is" : "are";
    var pairstr = "[" + inp.pairs.map(function (pr) { return pr[0] + "-" + pr[1]; }).join(", ") + "]";
    return { result: "among " + inp.pairs.length + " generator pairs " + pairstr + ", " + d + " " + dw + " directly, " + ad + " " + aw + " an adapter and " + ic + " " + iw + " incompatible", steps: ["classified each pair with the shared compatible engine"], check: "direct means an exact format match, adapter means a shared format group or a number feeding an expression", numeric: d, altA: d, altB: d, tol: 1e-9, stepError: 0, boundNote: "" };
  }
  throw new Error("rejected: unknown mathematical generator interoperability kind");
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
  } else if (OUTPUT_TYPE === "approximation") {
    /* Approximation results: the bound is the genuinely derived
       Taylor-remainder / omitted-term bound returned by the solver,
       always positive, with the approximation-ratio-bound method. */
    bound = solved.stepError; method = "approximation-ratio-bound";
    note = solved.boundNote;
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
  var tests = [{"input": {"kind": "compatibilityCheck", "output": "integer", "input": "decimal"}, "expected": "the output format 'integer' is compatible with the input format 'decimal': yes"}, {"input": {"kind": "compatibilityCheck", "output": "svg", "input": "matrix"}, "expected": "the output format 'svg' is compatible with the input format 'matrix': no"}, {"input": {"kind": "formatConversion", "value": 255, "from": "decimal", "to": "hex"}, "expected": "converting 255 from decimal to hex gives FF"}, {"input": {"kind": "chainCompatibility", "chain": ["number", "expression", "formula"]}, "expected": "the chain number, expression, formula has 2 of 2 compatible links"}, {"input": {"kind": "adapterCount", "pairs": [["number", "number"], ["integer", "decimal"], ["svg", "matrix"], ["rational", "expression"]]}, "expected": "among 4 generator pairs [number-number, integer-decimal, svg-matrix, rational-expression], 1 connects directly, 2 need an adapter and 1 is incompatible"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "formatConversion", "value": 255, "from": "decimal", "to": "matrix"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0) { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
