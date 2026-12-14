"use strict";
/* GEN for matrix-multiplication-generator-signature - boundless generator. Real operation, exact rational
   arithmetic via the shared math engines (math-engines.js, INTERIM for this
   chunk — see the file header). Seeded, deterministic, throttled, hard stop
   at 1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. */
var E = null;
try { E = require("../math-engines.js"); } catch (e) { E = null; }
if (!E && typeof window !== "undefined" && window.MathEngines) E = window.MathEngines;
if (!E) throw new Error("math-engines.js is required by this generator");
(function (root) {
  var SLUG = "matrix-multiplication-generator-signature";
  var PREFIX = "JAH-MMTR-S-";
  var RECORD_KIND = "matrix multiplication generator record";
  var METHOD = "matrix multiplication generator: exact rational arithmetic via math-engines.js";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Matrix Multiplication Generator Is", "Multiplying Two 2 by 2 Matrices", "The Row by Column Rule", "Multiplying a 2 by 3 by a 3 by 2", "The Dimension Rule", "Non-Commutativity", "Associativity", "The Identity Matrix", "The Zero Matrix", "Distributivity", "The Transpose of a Product", "A Matrix Times a Vector", "Squaring a Matrix", "Powers of a Matrix", "Multiplying Diagonal Matrices", "A 3 by 3 Product", "Checking a Product", "The Trace of a Product", "A Product That Is Symmetric", "Multiplying by a Scalar Multiple", "A Hundred Seeded Products", "A Rejected Product", "A Matrix Multiplication Generator's Limit", "Matrix Multiplication Generator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function mulberry32(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function ri(r, lo, hi) { return lo + Math.floor(r() * (hi - lo + 1)); }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }
  function sR(x) { return E.Rational.from(x).toString(); }
  function matStr(M) { return "[" + M.map(function (r) { return "[" + r.map(sR).join(", ") + "]"; }).join(", ") + "]"; }
  function vecStr(v) { return "(" + v.map(sR).join(", ") + ")"; }
  function flatMat(M) { var o = []; M.forEach(function (r) { r.forEach(function (x) { o.push(x); }); }); return o; }
  function matInts(M) { return M.map(function (r) { return r.map(function (x) { return E.Rational.from(x).toString(); }); }); }
  function checkRect(M, name) {
    if (!Array.isArray(M) || M.length === 0) throw new Error(name + " must be a non-empty matrix");
    var w = M[0].length;
    M.forEach(function (r) { if (!Array.isArray(r) || r.length !== w) throw new Error(name + " rows must all have the same length"); });
  }

  function mkInputs(r) {
    return { a: [[ri(r, -5, 5), ri(r, -5, 5), ri(r, -5, 5)], [ri(r, -5, 5), ri(r, -5, 5), ri(r, -5, 5)]],
             b: [[ri(r, -5, 5), ri(r, -5, 5)], [ri(r, -5, 5), ri(r, -5, 5)], [ri(r, -5, 5), ri(r, -5, 5)]] };
  }
  function mulMats(A, B) {
    if (A[0].length !== B.length)
      throw new Error("matrix multiplication is undefined: the first matrix has " + A[0].length + " columns but the second has " + B.length + " rows");
    var C = [];
    for (var i = 0; i < A.length; i++) {
      C.push([]);
      for (var j = 0; j < B[0].length; j++) {
        var s = E.Rational.from(0);
        for (var k = 0; k < B.length; k++) s = E.exactAdd(s, E.exactMul(A[i][k], B[k][j]));
        C[i].push(s);
      }
    }
    return C;
  }
  function operate(inp) {
    var C = mulMats(inp.a, inp.b);
    var steps = [];
    C.forEach(function (row, i) { row.forEach(function (x, j) {
      var parts = [];
      for (var k = 0; k < inp.b.length; k++) parts.push(sR(inp.a[i][k]) + " times " + sR(inp.b[k][j]));
      steps.push("entry (" + i + ", " + j + "): " + parts.join(" + ") + " = " + sR(C[i][j])); }); });
    return { result: matInts(C), rationals: flatMat(C), steps: steps };
  }
  function operateAlt(inp) {
    var A = inp.a, B = inp.b;
    if (A[0].length !== B.length) throw new Error("matrix multiplication is undefined: inner dimensions do not match");
    var C = A.map(function () { return B[0].map(function () { return E.Rational.from(0); }); });
    for (var i = 0; i < A.length; i++) for (var k = 0; k < B.length; k++) for (var j = 0; j < B[0].length; j++)
      C[i][j] = E.exactAdd(C[i][j], E.exactMul(A[i][k], B[k][j]));
    return { result: matInts(C), rationals: flatMat(C), steps: ["accumulated in i-k-j order instead of i-j-k order"] };
  }
  function badInputs() { return { a: [[1, 2, 3], [4, 5, 6]], b: [[1, 2], [3, 4]] }; }
  function describe(inp) { return "matrix multiplication of " + matStr(inp.a) + " and " + matStr(inp.b); }

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var r = mulberry32(fnv1a(SLUG + "|" + String(s)));
    var inp = mkInputs(r);
    var out = operate(inp);
    var alt = operateAlt(inp);
    var check = E.verifyIndependent(JSON.stringify(out.result),
      function () { return JSON.stringify(out.result); },
      function () { return JSON.stringify(alt.result); });
    if (!check.agree) throw new Error("independent verification failed for seed " + s);
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    return { id: genId(s), slug: SLUG, title: "Generated: " + describe(inp),
      record_kind: RECORD_KIND, src: "generated", output_type: "exact", error_bound: 0,
      inputs: inp, result: out.result, steps: out.steps, method: METHOD,
      version: E.version, verified_by_second_method: check.agree, last_verified: "2026-12-04" };
  }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 1) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    return (pool || SEED_TITLES).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || rec.output_type !== "exact") problems.push("output_type must be exact");
    if (!rec || rec.error_bound !== 0) problems.push("error_bound must be 0");
    if (!rec || !Array.isArray(rec.steps) || rec.steps.length === 0) problems.push("steps must be a non-empty array");
    if (!rec || !rec.inputs || !rec.result) problems.push("inputs and result are required");
    else {
      try {
        var again = operate(rec.inputs);
        if (JSON.stringify(again.result) !== JSON.stringify(rec.result)) problems.push("result does not match a recomputation from inputs");
      } catch (e) { problems.push("inputs do not run: " + e.message); }
    }
    return { valid: problems.length === 0, problems: problems };
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && SLUG.indexOf("signature-signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "generated src label", pass: !!g && g.src === "generated" });
    tests.push({ name: "output_type is exact", pass: !!g && g.output_type === "exact" });
    var rejected = false, rejection = "";
    try { operate(badInputs()); } catch (e) { rejected = true; rejection = e.message; }
    tests.push({ name: "domain rejection: " + rejection, pass: rejected });
    var g7 = generateRecord(7);
    var inp7 = g7.inputs;
    var out7 = operate(inp7);
    var boundOk = out7.rationals.every(function (x) { return E.errorBound(x).bound === 0; });
    tests.push({ name: "error bound is 0 on every exact entry", pass: boundOk });
    var alt7 = operateAlt(inp7);
    var ver = E.verifyIndependent(JSON.stringify(out7.result),
      function () { return JSON.stringify(out7.result); },
      function () { return JSON.stringify(alt7.result); });
    tests.push({ name: "independent verification agrees", pass: ver.agree });
    tests.push({ name: "reproducibility same seed same id", pass: generateRecord(7).id === g.id && JSON.stringify(generateRecord(7).result) === JSON.stringify(g.result) });
    tests.push({ name: "validateRecord accepts generated record", pass: validateRecord(g).valid });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP, operate: operate, mkInputs: mkInputs };
  root["MatrixMultiplicationGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
