"use strict";
/* GEN for matrix-inversion-generator-signature - boundless generator. Real operation, exact rational
   arithmetic via the shared math engines (math-engines.js, INTERIM for this
   chunk — see the file header). Seeded, deterministic, throttled, hard stop
   at 1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. */
var E = null;
try { E = require("../math-engines.js"); } catch (e) { E = null; }
if (!E && typeof window !== "undefined" && window.MathEngines) E = window.MathEngines;
if (!E) throw new Error("math-engines.js is required by this generator");
(function (root) {
  var SLUG = "matrix-inversion-generator-signature";
  var PREFIX = "JAH-MIMT-S-";
  var RECORD_KIND = "matrix inversion generator record";
  var METHOD = "matrix inversion generator: exact rational arithmetic via math-engines.js";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Matrix Inversion Generator Is", "Inverting a 2 by 2 Matrix", "Checking an Inverse", "The Determinant Decides", "A Singular Matrix Has No Inverse", "The Inverse of the Identity", "The Inverse of an Inverse", "The Inverse of a Product", "The Inverse of a Transpose", "Inverting a Diagonal Matrix", "Inverting a 3 by 3 Matrix", "Inverting a Scalar Multiple", "Solving a System with an Inverse", "The Determinant of an Inverse", "A Triangular Inverse", "Gauss-Jordan Steps", "The Adjugate Method", "A Second 2 by 2 Inverse", "A Hundred Seeded Inversions", "Inverse of a Permutation Matrix", "Checking by Multiplication", "A 1 by 1 Inverse", "A Matrix Inversion Generator's Limit", "Matrix Inversion Generator Field Guide Index"];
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
    var a, b, c, d, det;
    do {
      a = ri(r, -5, 5); b = ri(r, -5, 5); c = ri(r, -5, 5); d = ri(r, -5, 5);
      det = a * d - b * c;
    } while (det === 0);
    return { a: [[a, b], [c, d]] };
  }
  function det2(M) { return E.exactAdd(E.exactMul(M[0][0], M[1][1]), E.exactMul(E.Rational.from(-1), E.exactMul(M[0][1], M[1][0]))); }
  function gaussJordan(M) {
    var n = M.length;
    M.forEach(function (row) { if (row.length !== n) throw new Error("matrix inversion is defined only for square matrices"); });
    var aug = M.map(function (row, i) {
      return row.map(function (x) { return E.Rational.from(x); }).concat(
        Array.apply(null, Array(n)).map(function (_, j) { return E.Rational.from(i === j ? 1 : 0); }));
    });
    for (var col = 0; col < n; col++) {
      var piv = -1;
      for (var rr = col; rr < n; rr++) { if (aug[rr][col].n !== 0) { piv = rr; break; } }
      if (piv === -1) throw new Error("singular matrix has no inverse: determinant is zero");
      var tmp = aug[col]; aug[col] = aug[piv]; aug[piv] = tmp;
      var pv = aug[col][col];
      aug[col] = aug[col].map(function (x) { return E.exactDiv(x, pv); });
      for (var r2 = 0; r2 < n; r2++) {
        if (r2 !== col && aug[r2][col].n !== 0) {
          var fac = aug[r2][col];
          aug[r2] = aug[r2].map(function (x, j) { return E.exactAdd(x, E.exactMul(E.Rational.from(-1), E.exactMul(fac, aug[col][j]))); });
        }
      }
    }
    return aug.map(function (row) { return row.slice(n); });
  }
  function operate(inp) {
    checkRect(inp.a, "matrix");
    var C = gaussJordan(inp.a);
    var det = det2(inp.a);
    return { result: matInts(C), rationals: flatMat(C),
      steps: ["determinant is " + sR(det), "Gauss-Jordan elimination on the augmented matrix gives the inverse"] };
  }
  function operateAlt(inp) {
    var M = inp.a;
    if (M.length !== 2 || M[0].length !== 2) throw new Error("adjugate check is written for 2 by 2 matrices");
    var det = det2(M);
    if (det.n === 0) throw new Error("singular matrix has no inverse: determinant is zero");
    var C = [[E.exactDiv(M[1][1], det), E.exactDiv(E.exactMul(E.Rational.from(-1), M[0][1]), det)],
             [E.exactDiv(E.exactMul(E.Rational.from(-1), M[1][0]), det), E.exactDiv(M[0][0], det)]];
    return { result: matInts(C), rationals: flatMat(C), steps: ["adjugate over determinant: 1/det times [[d, -b], [-c, a]]"] };
  }
  function badInputs() { return { a: [[1, 2], [2, 4]] }; }
  function describe(inp) { return "matrix inverse of " + matStr(inp.a); }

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
  root["MatrixInversionGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
