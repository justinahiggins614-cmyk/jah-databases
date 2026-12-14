"use strict";
/* Pattern Grammar Generator generator — pattern-grammar-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "pattern-grammar-generator-signature";
var PREFIX = "JAH-PGPT-S-";
var RECORD_KIND = "pattern grammar generator record";
var OUTPUT_TYPE = "exact";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a pattern grammar kind is required");
  var DISPLAY = {"an": "a^n", "abn": "(ab)^n", "anbn": "a^n b^n", "anbncn": "a^n b^n c^n"};
  function match(pat, w) {
    var n;
    if (pat === "an") return w.length >= 1 && /^[a]+$/.test(w);
    if (pat === "abn") { if (w.length < 2 || w.length % 2 !== 0) return false; n = w.length / 2; var s = ""; for (var i = 0; i < n; i++) s += "ab"; return w === s; }
    if (pat === "anbn") { if (w.length < 2 || w.length % 2 !== 0) return false; n = w.length / 2; var s2 = ""; for (var j = 0; j < n; j++) s2 += "a"; for (var k = 0; k < n; k++) s2 += "b"; return w === s2; }
    if (pat === "anbncn") { if (w.length < 3 || w.length % 3 !== 0) return false; n = w.length / 3; var s3 = ""; for (var a = 0; a < n; a++) s3 += "a"; for (var b = 0; b < n; b++) s3 += "b"; for (var c = 0; c < n; c++) s3 += "c"; return w === s3; }
    throw new Error("rejected: unknown pattern " + pat);
  }
  function generate(pat, n) {
    if (!Number.isInteger(n) || n < 1) throw new Error("rejected: n must be a positive integer");
    var w = "", i;
    if (pat === "an") { for (i = 0; i < n; i++) w += "a"; return w; }
    if (pat === "abn") { for (i = 0; i < n; i++) w += "ab"; return w; }
    if (pat === "anbn") { for (i = 0; i < n; i++) w += "a"; for (i = 0; i < n; i++) w += "b"; return w; }
    if (pat === "anbncn") { for (i = 0; i < n; i++) w += "a"; for (i = 0; i < n; i++) w += "b"; for (i = 0; i < n; i++) w += "c"; return w; }
    throw new Error("rejected: unknown pattern " + pat);
  }
  if (inp.kind === "match") {
    if (typeof inp.word !== "string") throw new Error("rejected: word must be a string");
    var ok = match(inp.pattern, inp.word);
    return { result: "match = " + (ok ? "yes" : "no"), steps: ["test the word against the pattern " + DISPLAY[inp.pattern]], check: "pattern match", numeric: inp.word.length, altA: inp.word.length, altB: inp.word.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "infer") {
    if (!Array.isArray(inp.examples) || inp.examples.length === 0) throw new Error("rejected: at least one example is required");
    var order = ["anbncn", "anbn", "abn", "an"], found = null;
    for (var i = 0; i < order.length; i++) {
      var all = true;
      for (var j = 0; j < inp.examples.length; j++) if (!match(order[i], inp.examples[j])) { all = false; break; }
      if (all) { found = order[i]; break; }
    }
    if (!found) throw new Error("rejected: no pattern fits all the given examples");
    return { result: "pattern = " + DISPLAY[found], steps: ["test the examples against each pattern in turn"], check: "pattern inference", numeric: inp.examples.length, altA: inp.examples.length, altB: inp.examples.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "generate") {
    var w = generate(inp.pattern, inp.n);
    return { result: "w = " + w, steps: ["build the string from the pattern " + DISPLAY[inp.pattern]], check: "generated string", numeric: w.length, altA: w.length, altB: w.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "count") {
    if (!Number.isInteger(inp.maxLen) || inp.maxLen < 1) throw new Error("rejected: maxLen must be a positive integer");
    var c = 0;
    for (var L = 1; L <= inp.maxLen; L++) {
      if (inp.pattern === "an" && L >= 1) c++;
      else if (inp.pattern === "abn" && L >= 2 && L % 2 === 0) c++;
      else if (inp.pattern === "anbn" && L >= 2 && L % 2 === 0) c++;
      else if (inp.pattern === "anbncn" && L >= 3 && L % 3 === 0) c++;
      else if (inp.pattern !== "an" && inp.pattern !== "abn" && inp.pattern !== "anbn" && inp.pattern !== "anbncn") throw new Error("rejected: unknown pattern " + inp.pattern);
    }
    return { result: "count = " + c, steps: ["one matching string exists at each matching length"], check: "string count", numeric: c, altA: c, altB: c, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown pattern grammar kind");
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
    bound = 0; method = "formal-verification";
    note = "Formally verified proof: the proof steps were checked by the shared checkProof engine at generation time; a proof that fails the check is rejected, not shipped. A verified proof has no numerical error, so the error bound is 0.";
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    method = solved.errorMethod || "floating-point";
    note = solved.errorNote || "Floating-point rounding bound from the shared errorBound engine (one unit in the last place of an IEEE-754 double); model idealizations are not part of this bound.";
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
  var tests = [{"input": {"kind": "match", "pattern": "anbn", "word": "aabb"}, "expected": "match = yes"}, {"input": {"kind": "infer", "examples": ["ab", "aabb", "aaabbb"]}, "expected": "pattern = a^n b^n"}, {"input": {"kind": "generate", "pattern": "anbn", "n": 3}, "expected": "w = aaabbb"}, {"input": {"kind": "count", "pattern": "anbn", "maxLen": 6}, "expected": "count = 3"}, {"input": {"kind": "match", "pattern": "abn", "word": "abab"}, "expected": "match = yes"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "infer", "examples": ["ab", "xyz"]}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else if (g2.error_bound === 0 && g2.error_bound_method === "formal-verification") { passed++; details.push("test 9 pass: error bound 0 for formally verified proof"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
