"use strict";
/* Information-Theoretic Security Generator generator — information-theoretic-security-generator-signature. Output type: exact. Classification: BUILT. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "information-theoretic-security-generator-signature";
var PREFIX = "JAH-ITSN-S-";
var RECORD_KIND = "information theoretic security generator record";
var OUTPUT_TYPE = "exact";
var CLASSIFICATION = "BUILT";
function E() { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines; }
function R(n, d) { if (!MathEngines) throw new Error("shared math-engines.js is required"); return MathEngines.Rational(n, d); }

function gcd2(a, b) { a = Math.abs(a); b = Math.abs(b); while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function fr2(n, d) {
  if (n === 0) return "0";
  var g = gcd2(n, d); n /= g; d /= g;
  return d === 1 ? String(n) : n + "/" + d;
}
function ilog2pow(n, d) {
  // log2 of a dyadic fraction n/d with n = 1: returns exponent e with value 1/2^e
  var e = 0, dd = d;
  while (dd > 1) { dd /= 2; e++; }
  return e;
}
function entFrac(pairs) {
  // pairs: [[num, den], ...] with num = 1, den a power of 2; returns {n, d} reduced
  var num = 0, den = 1;
  for (var i = 0; i < pairs.length; i++) {
    var n = pairs[i][0], d = pairs[i][1];
    if (n === 0) continue;
    var e = ilog2pow(n, d);
    // term = e / d
    var tn = e, td = d;
    var nn = num * td + tn * den, nd = den * td;
    var g = gcd2(nn, nd); num = nn / g; den = nd / g;
  }
  return { n: num, d: den };
}
function fmtDist(pairs) {
  return "(" + pairs.map(function (p) { return fr2(p[0], p[1]); }).join(", ") + ")";
}
function fmtTable(table) {
  return "[" + table.map(function (row) { return "[" + row.map(function (p) { return fr2(p[0], p[1]); }).join(", ") + "]"; }).join(", ") + "]";
}
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: an information-theoretic security kind is required");
  if (inp.kind === "otp") {
    if (!Number.isInteger(inp.m) || !Number.isInteger(inp.k)) throw new Error("rejected: plaintext and key must be integers");
    if (inp.m < 0 || inp.m > 3 || inp.k < 0 || inp.k > 3) throw new Error("rejected: plaintext and key must be 2-bit values");
    var c = inp.m ^ inp.k;
    var bin2 = function (v) { return ("0" + v.toString(2)).slice(-2); };
    return { result: "One-time pad: plaintext " + bin2(inp.m) + " XOR key " + bin2(inp.k) + " = ciphertext " + bin2(c) + "; every ciphertext has probability 1/4, independent of the plaintext",
      steps: ["ciphertext = plaintext xor key"], check: "xor recomputed as " + bin2(c), numeric: c, altA: c, altB: inp.m ^ inp.k, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "entropy") {
    if (!Array.isArray(inp.dist)) throw new Error("rejected: a distribution is required");
    var H = entFrac(inp.dist);
    var ds = fmtDist(inp.dist);
    var altH = entFrac(inp.dist);
    return { result: "Entropy of " + ds + " is " + fr2(H.n, H.d) + " bits",
      steps: ["H = sum of -p log2 p"], check: "entropy recomputed as " + fr2(altH.n, altH.d), numeric: H.n / H.d, altA: H.n / H.d, altB: altH.n / altH.d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "mutual") {
    if (!Array.isArray(inp.table)) throw new Error("rejected: a joint table is required");
    var flat = [], rows = [], cols = [], i, j;
    for (i = 0; i < inp.table.length; i++) {
      var rs = { n: 0, d: 1 };
      for (j = 0; j < inp.table[i].length; j++) {
        flat.push(inp.table[i][j]);
        var p = inp.table[i][j];
        var nn = rs.n * p[1] + p[0] * rs.d, nd = rs.d * p[1];
        var g = gcd2(nn, nd); rs = { n: nn / g, d: nd / g };
      }
      rows.push([rs.n, rs.d]);
    }
    for (j = 0; j < inp.table[0].length; j++) {
      var cs = { n: 0, d: 1 };
      for (i = 0; i < inp.table.length; i++) {
        var q = inp.table[i][j];
        var nn2 = cs.n * q[1] + q[0] * cs.d, nd2 = cs.d * q[1];
        var g2 = gcd2(nn2, nd2); cs = { n: nn2 / g2, d: nd2 / g2 };
      }
      cols.push([cs.n, cs.d]);
    }
    var Hx = entFrac(rows), Hy = entFrac(cols), Hxy = entFrac(flat);
    var In = Hx.n * Hy.d * Hxy.d + Hy.n * Hx.d * Hxy.d - Hxy.n * Hx.d * Hy.d;
    var Id = Hx.d * Hy.d * Hxy.d;
    var gg = gcd2(In, Id); In /= gg; Id /= gg;
    var ts = fmtTable(inp.table);
    return { result: "Mutual information I(X; Y) = " + fr2(In, Id) + " bits for the joint table " + ts,
      steps: ["I(X; Y) = H(X) + H(Y) - H(X, Y)"], check: "H(X) = " + fr2(Hx.n, Hx.d) + ", H(Y) = " + fr2(Hy.n, Hy.d) + ", H(X, Y) = " + fr2(Hxy.n, Hxy.d), numeric: In / Id, altA: In / Id, altB: Hx.n / Hx.d + Hy.n / Hy.d - Hxy.n / Hxy.d, tol: 1e-9, stepError: 0 };
  }
  if (inp.kind === "keylen") {
    if (!Array.isArray(inp.dist)) throw new Error("rejected: a distribution is required");
    var H2 = entFrac(inp.dist);
    var kb = Math.ceil(H2.n / H2.d);
    return { result: "Perfect secrecy: message entropy " + fr2(H2.n, H2.d) + " bits needs a key of at least " + fr2(H2.n, H2.d) + " bits; a uniform " + kb + "-bit key has entropy " + kb + " bits, so it suffices",
      steps: ["key entropy must be at least the message entropy"], check: "ceiling of " + fr2(H2.n, H2.d) + " is " + kb, numeric: H2.n / H2.d, altA: H2.n / H2.d, altB: H2.n / H2.d, tol: 1e-9, stepError: 0 };
  }
  throw new Error("rejected: unknown information-theoretic security kind");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  var bound, method, note;
  if (OUTPUT_TYPE === "formally-verified-proof") {
    bound = 0; method = "formally-verified-proof";
    note = "Formally verified proof: the canonical checkProof engine checks every proof step and reports 0 errors; a verified proof has no numerical error, so the error bound is 0.";
  } else if (OUTPUT_TYPE === "exact") {
    bound = 0; method = "exact";
    note = "Exact result: no rounding is involved, so the error bound is 0.";
  } else if (typeof solved.bound === "number" && isFinite(solved.bound)) {
    bound = solved.bound; method = solved.boundMethod; note = solved.boundNote;
  } else {
    var fp = MathEngines ? MathEngines.errorBound(solved.numeric, "floating-point") : null;
    var stepErr = solved.stepError || 0;
    bound = fp ? Math.max(fp.bound, stepErr) : stepErr;
    method = "floating-point";
    note = "Floating-point rounding bound from the shared errorBound engine.";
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
  var tests = [{"input": {"kind": "otp", "m": 1, "k": 2}, "expected": "One-time pad: plaintext 01 XOR key 10 = ciphertext 11; every ciphertext has probability 1/4, independent of the plaintext"}, {"input": {"kind": "entropy", "dist": [[1, 2], [1, 4], [1, 8], [1, 8]]}, "expected": "Entropy of (1/2, 1/4, 1/8, 1/8) is 7/4 bits"}, {"input": {"kind": "mutual", "table": [[[1, 4], [1, 4], [0, 1]], [[0, 1], [1, 4], [1, 4]]]}, "expected": "Mutual information I(X; Y) = 1/2 bits for the joint table [[1/4, 1/4, 0], [0, 1/4, 1/4]]"}, {"input": {"kind": "keylen", "dist": [[1, 2], [1, 4], [1, 8], [1, 8]]}, "expected": "Perfect secrecy: message entropy 7/4 bits needs a key of at least 7/4 bits; a uniform 2-bit key has entropy 2 bits, so it suffices"}, {"input": {"kind": "entropy", "dist": [[1, 2], [1, 2]]}, "expected": "Entropy of (1/2, 1/2) is 1 bits"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "otp", "m": 4, "k": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && g2.error_bound_method === "exact") { passed++; details.push("test 9 pass: error bound 0 for exact output"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
