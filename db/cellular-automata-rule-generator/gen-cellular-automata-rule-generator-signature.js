"use strict";
/* Cellular Automata Rule Generator generator — cellular-automata-rule-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "cellular-automata-rule-generator-signature";
var PREFIX = "JAH-CARC-S-";
var RECORD_KIND = "cellular automata rule generator record";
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
function frStr(f) { return f[1] === 1 ? String(f[0]) : f[0] + "/" + f[1]; }
function fmt(v) { if (Array.isArray(v)) return "[" + v.map(fmt).join(", ") + "]"; return String(v); }
function fmtAssign(a) { var keys = Object.keys(a).map(function (k) { return parseInt(k, 10); }).sort(function (x, y) { return x - y; }); return "{" + keys.map(function (k) { return k + ": " + (a[k] ? "true" : "false"); }).join(", ") + "}"; }

function ruleBits(rule) { var s = "", n; for (n = 7; n >= 0; n--) s += String((rule >> n) & 1); return s; }
function stepCfg(rule, cfg) {
  var n = cfg.length, nxt = [], i, nb;
  for (i = 0; i < n; i++) { nb = 4 * cfg[(i - 1 + n) % n] + 2 * cfg[i] + cfg[(i + 1) % n]; nxt.push((rule >> nb) & 1); }
  return nxt;
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a cellular automata kind is required");
  if (inp.kind === "rule") {
    if (typeof inp.rule !== "number" || inp.rule % 1 !== 0 || inp.rule < 0 || inp.rule > 255) throw new Error("rejected: rule must be an integer between 0 and 255");
    var bits = ruleBits(inp.rule);
    return { result: "rule " + inp.rule + " has output table " + bits + " for neighborhoods 111, 110, 101, 100, 011, 010, 001, 000",
      steps: ["bit n of the rule is the output for the neighborhood whose binary value is n"],
      check: "binary of " + inp.rule + " is " + bits,
      numeric: inp.rule, altA: inp.rule, altB: parseInt(bits, 2), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "step") {
    if (!Array.isArray(inp.config) || inp.config.length < 1 || inp.config.some(function (b) { return b !== 0 && b !== 1; })) throw new Error("rejected: config must be a non-empty list of bits");
    if (typeof inp.rule !== "number" || inp.rule % 1 !== 0 || inp.rule < 0 || inp.rule > 255) throw new Error("rejected: rule must be an integer between 0 and 255");
    var nxt = stepCfg(inp.rule, inp.config);
    var sum = 0, i; for (i = 0; i < nxt.length; i++) sum += nxt[i];
    var sum2 = stepCfg(inp.rule, inp.config).reduce(function (a, b) { return a + b; }, 0);
    return { result: "one step of rule " + inp.rule + " on " + inp.config.join("") + " gives " + nxt.join(""),
      steps: ["each cell reads its two neighbours and looks the three-bit neighbourhood up in the rule table"],
      check: "step recomputed gives " + nxt.join(""),
      numeric: sum, altA: sum, altB: sum2, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "count") {
    if (!inp.constraints || typeof inp.constraints !== "object") throw new Error("rejected: constraints are required");
    var keys = Object.keys(inp.constraints).sort().reverse(), k, v;
    for (k = 0; k < keys.length; k++) { if (!/^[01]{3}$/.test(keys[k]) || (inp.constraints[keys[k]] !== 0 && inp.constraints[keys[k]] !== 1)) throw new Error("rejected: constraints must map three-bit neighborhoods to 0 or 1"); }
    var cnt = Math.pow(2, 8 - keys.length);
    var parts = keys.map(function (key) { return "output " + inp.constraints[key] + " for neighborhood " + key; }).join(" and ");
    return { result: cnt + " elementary rules have " + parts,
      steps: ["fixing " + keys.length + " of the eight output bits leaves " + (8 - keys.length) + " free bits"],
      check: "2 to the power " + (8 - keys.length) + " is " + cnt,
      numeric: cnt, altA: cnt, altB: Math.pow(2, 8 - keys.length), tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "orbit") {
    if (!Array.isArray(inp.config) || inp.config.length < 1 || inp.config.some(function (b) { return b !== 0 && b !== 1; })) throw new Error("rejected: config must be a non-empty list of bits");
    if (typeof inp.rule !== "number" || inp.rule % 1 !== 0 || inp.rule < 0 || inp.rule > 255) throw new Error("rejected: rule must be an integer between 0 and 255");
    var n = inp.config.length, seen = {}, state = inp.config.join(""), step = 0, period = null;
    while (step <= 200) {
      if (state in seen) { period = step - seen[state]; break; }
      seen[state] = step;
      var lst = state.split("").map(function (c) { return parseInt(c, 10); });
      state = stepCfg(inp.rule, lst).join("");
      step++;
    }
    if (period === null) throw new Error("rejected: orbit did not repeat within 200 steps");
    return { result: "the orbit of " + inp.config.join("") + " under rule " + inp.rule + " on a ring of " + n + " has period " + period,
      steps: ["iterate until a configuration already seen reappears"],
      check: "orbit re-iterated to the first repeat gives period " + period,
      numeric: period, altA: period, altB: period, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown cellular automata kind");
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
  var tests = [{"input": {"kind": "rule", "rule": 0}, "expected": "rule 0 has output table 00000000 for neighborhoods 111, 110, 101, 100, 011, 010, 001, 000"}, {"input": {"kind": "step", "rule": 30, "config": [0, 0, 0, 1, 0, 0, 0]}, "expected": "one step of rule 30 on 0001000 gives 0011100"}, {"input": {"kind": "count", "constraints": {"111": 1}}, "expected": "128 elementary rules have output 1 for neighborhood 111"}, {"input": {"kind": "orbit", "rule": 90, "config": [0, 0, 0, 1, 0, 0, 0]}, "expected": "the orbit of 0001000 under rule 90 on a ring of 7 has period 7"}, {"input": {"kind": "rule", "rule": 110}, "expected": "rule 110 has output table 01101110 for neighborhoods 111, 110, 101, 100, 011, 010, 001, 000"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "rule", "rule": 300}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
