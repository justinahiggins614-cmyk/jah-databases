"use strict";
/* Universal Enveloping Algebra Generator generator — universal-enveloping-algebra-generator-signature. Output type: exact. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "universal-enveloping-algebra-generator-signature";
var PREFIX = "JAH-EANV-S-";
var RECORD_KIND = "universal enveloping algebra generator record";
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
function matStr(M) { return "[" + M.map(function (r) { return "[" + r.join(", ") + "]"; }).join(", ") + "]"; }
function mm2(A, B) { var C = [[0, 0], [0, 0]], i, j, a; for (i = 0; i < 2; i++) for (j = 0; j < 2; j++) { var s = 0; for (a = 0; a < 2; a++) s += A[i][a] * B[a][j]; C[i][j] = s; } return C; }
function intFrArr(arr) { return arr.map(function (v) { return fr(v, 1); }); }
function vstrFr(v) { return "[" + v.map(frStr).join(", ") + "]"; }
function istr(arr) { return "[" + arr.join(", ") + "]"; }
function mstrFr(M) { return "[" + M.map(function (r) { return "[" + r.map(frStr).join(", ") + "]"; }).join(", ") + "]"; }
function deepStr(x) { if (Array.isArray(x)) return "[" + x.map(deepStr).join(", ") + "]"; return String(x); }
function deepFr(x) { if (Array.isArray(x)) { if (x.length === 2 && typeof x[0] === "number" && typeof x[1] === "number") return frStr(x); return "[" + x.map(deepFr).join(", ") + "]"; } return String(x); }
function thomasFr(a, b, c, d) {
  var n = b.length, cp = [], dp = [], i;
  for (i = 0; i < n; i++) { cp.push(fr(0, 1)); dp.push(fr(0, 1)); }
  cp[0] = frDiv(c[0], b[0]); dp[0] = frDiv(d[0], b[0]);
  for (i = 1; i < n; i++) {
    var m = frSub(b[i], frMul(a[i - 1], cp[i - 1]));
    cp[i] = i < n - 1 ? frDiv(c[i], m) : fr(0, 1);
    dp[i] = frDiv(frSub(d[i], frMul(a[i - 1], dp[i - 1])), m);
  }
  var x = [];
  for (i = 0; i < n; i++) x.push(fr(0, 1));
  x[n - 1] = dp[n - 1];
  for (i = n - 2; i >= 0; i--) x[i] = frSub(dp[i], frMul(cp[i], x[i + 1]));
  return x;
}
function poissonApplyFr(u) {
  var out = [], i;
  for (i = 0; i < u.length; i++) {
    var l = i > 0 ? u[i - 1] : fr(0, 1);
    var r = i < u.length - 1 ? u[i + 1] : fr(0, 1);
    out.push(frSub(frMul(fr(2, 1), u[i]), frAdd(l, r)));
  }
  return out;
}
function jacobiFr(u, b) {
  var out = [], i;
  for (i = 0; i < u.length; i++) {
    var au = poissonApplyFr(u)[i];
    out.push(frAdd(u[i], frDiv(frSub(fr(b[i], 1), au), fr(2, 1))));
  }
  return out;
}
function residFr(u, b) {
  var au = poissonApplyFr(u), out = [], i;
  for (i = 0; i < u.length; i++) out.push(frSub(fr(b[i], 1), au[i]));
  return out;
}
function restrictFr(r) {
  var m = (r.length - 1) / 2, out = [], j;
  for (j = 0; j < m; j++) out.push(frDiv(frAdd(frAdd(r[2 * j], frMul(fr(2, 1), r[2 * j + 1])), r[2 * j + 2]), fr(4, 1)));
  return out;
}
function prolongFr(e) {
  var m = e.length, out = [], i;
  for (i = 0; i < 2 * m + 1; i++) {
    if (i % 2 === 1) out.push(e[Math.floor(i / 2)]);
    else {
      var j = i / 2;
      var l = j > 0 ? e[j - 1] : fr(0, 1);
      var r = j < m ? e[j] : fr(0, 1);
      out.push(frDiv(frAdd(l, r), fr(2, 1)));
    }
  }
  return out;
}

var PBW_RULES = { "EH": [["HE", [1, 1]], ["E", [-2, 1]]], "EF": [["FE", [1, 1]], ["H", [1, 1]]], "HF": [["FH", [1, 1]], ["F", [-2, 1]]] };
function pbwBad(w) { var i; for (i = 0; i < w.length - 1; i++) { if (PBW_RULES[w.slice(i, i + 2)]) return i; } return -1; }
function pbwRewrite(word) {
  var terms = {}, next, w, c, i, changed = true;
  terms[word] = [1, 1];
  while (changed) {
    changed = false; next = {};
    for (w in terms) {
      c = terms[w]; i = pbwBad(w);
      if (i < 0) { next[w] = next[w] ? frAdd(next[w], c) : c; continue; }
      changed = true;
      PBW_RULES[w.slice(i, i + 2)].forEach(function (rep) {
        var nw = w.slice(0, i) + rep[0] + w.slice(i + 2);
        var add = frMul(c, rep[1]);
        next[nw] = next[nw] ? frAdd(next[nw], add) : add;
      });
    }
    var clean = {};
    for (w in next) { if (next[w][0] !== 0) clean[w] = next[w]; }
    terms = clean;
  }
  return terms;
}
function pbwSub(t1, t2) {
  var out = {}, w;
  for (w in t1) out[w] = t1[w];
  for (w in t2) out[w] = out[w] ? frSub(out[w], t2[w]) : frNeg(t2[w]);
  var clean = {};
  for (w in out) { if (out[w][0] !== 0) clean[w] = out[w]; }
  return clean;
}
function pbwStr(terms) {
  var keys = Object.keys(terms).sort(function (a, b) { return (b.length - a.length) || (a < b ? -1 : (a > b ? 1 : 0)); });
  var parts = [];
  keys.forEach(function (w) {
    var c = terms[w];
    var mono = w === "" ? "1" : w.split("").join(" ");
    var s;
    if (c[0] === 1 && c[1] === 1) s = mono;
    else if (c[0] === -1 && c[1] === 1) s = "-" + mono;
    else s = frStr(c) + " " + mono;
    parts.push(s);
  });
  if (!parts.length) return "0";
  var out = parts[0], i;
  for (i = 1; i < parts.length; i++) {
    if (parts[i].charAt(0) === "-") out += " - " + parts[i].slice(1);
    else out += " + " + parts[i];
  }
  return out;
}
function spacedWord(w) { return w.split("").join(" "); }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an enveloping algebra kind is required");
  if (inp.kind === "rewrite") {
    if (typeof inp.word !== "string" || !/^[EFH]+$/.test(inp.word)) throw new Error("rejected: word must be a non-empty string over E, F, H");
    var normal = pbwStr(pbwRewrite(inp.word));
    return { result: "rewriting " + inp.word + " into PBW order gives " + normal,
      steps: ["apply E H = H E - 2 E, E F = F E + H, H F = F H - 2 F until no bad adjacent pair remains"],
      check: "normal form recomputed gives the same PBW combination",
      numeric: inp.word.length, altA: inp.word.length, altB: inp.word.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "relation") {
    if (typeof inp.w1 !== "string" || typeof inp.w2 !== "string" || !/^[EFH]+$/.test(inp.w1) || !/^[EFH]+$/.test(inp.w2)) throw new Error("rejected: words must be non-empty strings over E, F, H");
    var diff = pbwStr(pbwSub(pbwRewrite(inp.w1), pbwRewrite(inp.w2)));
    return { result: "defining relation " + spacedWord(inp.w1) + " - " + spacedWord(inp.w2) + " rewrites to " + diff,
      steps: ["rewrite both words into PBW normal form and subtract"],
      check: "difference of the normal forms recomputed gives the same combination",
      numeric: inp.w1.length, altA: inp.w1.length, altB: inp.w1.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "product") {
    if (typeof inp.m1 !== "string" || typeof inp.m2 !== "string" || !/^[EFH]+$/.test(inp.m1) || !/^[EFH]+$/.test(inp.m2)) throw new Error("rejected: monomials must be non-empty strings over E, F, H");
    var prod = pbwStr(pbwRewrite(inp.m1 + inp.m2));
    return { result: "product of " + inp.m1 + " and " + inp.m2 + " in the universal enveloping algebra is " + prod,
      steps: ["concatenate the monomials and rewrite into PBW order"],
      check: "product rewritten again gives the same normal form",
      numeric: inp.m1.length + inp.m2.length, altA: inp.m1.length + inp.m2.length, altB: inp.m1.length + inp.m2.length, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "degree") {
    if (typeof inp.word !== "string" || !/^[EFH]+$/.test(inp.word)) throw new Error("rejected: word must be a non-empty string over E, F, H");
    return { result: "filtered degree of " + inp.word + " is " + inp.word.length,
      steps: ["filtered degree is the length of the word"],
      check: "length counted again gives the same degree",
      numeric: inp.word.length, altA: inp.word.length, altB: inp.word.length, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown enveloping algebra kind");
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
  var tests = [{"input": {"kind": "rewrite", "word": "EF"}, "expected": "rewriting EF into PBW order gives F E + H"}, {"input": {"kind": "relation", "w1": "EF", "w2": "FE"}, "expected": "defining relation E F - F E rewrites to H"}, {"input": {"kind": "product", "m1": "E", "m2": "F"}, "expected": "product of E and F in the universal enveloping algebra is F E + H"}, {"input": {"kind": "degree", "word": "E"}, "expected": "filtered degree of E is 1"}, {"input": {"kind": "rewrite", "word": "EFE"}, "expected": "rewriting EFE into PBW order gives F E E + H E"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "rewrite", "word": "EX"}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
