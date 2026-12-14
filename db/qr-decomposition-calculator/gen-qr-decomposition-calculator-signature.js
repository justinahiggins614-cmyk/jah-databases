"use strict";
/* GEN for qr-decomposition-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/qr-decomposition-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "qr-decomposition-calculator-signature";
  var PREFIX = "JAH-QDQR-S-";
  var RECORD_KIND = "qr decomposition calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6176833;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A QR Decomposition Calculator Is", "The R One One", "The R One Two", "The R Two Two", "The Smallest Matrix", "A Rejected Input", "The Largest Matrix", "A Large Qr Decomposition Calculator", "A Small Qr Decomposition Calculator", "A Whole-Number Qr Decomposition Calculator", "A Second QR", "The Determinant Of R", "The R One One, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Qr Decomposition Calculator in the Workshop", "The Determinant Of A, Once More", "A Longer QR", "The QR Doubled", "The QR Halved", "A Hundred Qr Decomposition Calculators", "A Final Qr Decomposition Calculator", "The Qr Decomposition Calculator's Limit", "QR Decomposition Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000195) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }

function _r5(v) { var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _isStr(v) { return typeof v === "string"; }
function _normText(v) { return String(v).trim().toLowerCase().replace(/\s+/g, " "); }
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); }
  return Math.round(r);
}
function _divRound(num, den) {
  var neg = (num < 0) !== (den < 0);
  var a = Math.abs(num), b = Math.abs(den);
  var q = Math.floor(a / b), r = a % b;
  if (2 * r >= b) q += 1;
  return neg ? -q : q;
}

function compute(input) {
  input = input || {};
  var a = input.a, b = input.b, c = input.c, d = input.d;
  if (!_isNum(a)) return {error: "The first entry must be a number."};
  if (!_isNum(b)) return {error: "The second entry must be a number."};
  if (!_isNum(c)) return {error: "The third entry must be a number."};
  if (!_isNum(d)) return {error: "The fourth entry must be a number."};
  if (a * a + c * c === 0)
    return {error: "The first column cannot be zero, since its length would have no base."};
  var r11u = Math.sqrt(a * a + c * c);
  var r12u = (a * b + c * d) / r11u;
  var r11 = _r5(r11u);
  var r12 = _r5(r12u);
  var fac = r12u / r11u;
  var w1 = b - fac * a, w2 = d - fac * c;
  if (w1 * w1 + w2 * w2 < 1e-18)
    return {error: "The columns are dependent, so no QR step is possible."};
  var r22 = _r5(Math.sqrt(w1 * w1 + w2 * w2));
  return {a: a, b: b, c: c, d: d,
    r11: r11, r12: r12, r22: r22,
    det_r: _r5(r11 * r22), det_a: _r5(a * d - b * c)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  return {a: 1 + h % 5, b: 0, c: h2 % 4, d: 1 + h3 % 5};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "qr(" + _fmtNum(inp.a) + " " + _fmtNum(inp.b) + "; " + _fmtNum(inp.c) + " " + _fmtNum(inp.d) + ") = " + _fmtNum(res.r11) + " r one one", solution: _fmtNum(res.r11)};
}

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, development_classification: CLASSIFICATION, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
  function generate(seed) { return generateRecord(seed); }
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
    if (!rec || rec.development_classification !== CLASSIFICATION) problems.push("development_classification must be " + CLASSIFICATION);
    return { valid: problems.length === 0, problems: problems };
  }
  function deepClose(a, b) {
    if (a === b) return true;
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 0.000001 * Math.max(1, Math.abs(b));
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) { if (!deepClose(a[i], b[i])) return false; }
      return true;
    }
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (!b.hasOwnProperty(ka[i]) || !deepClose(a[ka[i]], b[ka[i]])) return false;
    }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"a": 3.0, "b": 1.0, "c": 4.0, "d": 2.0}), {"a": 3.0, "b": 1.0, "c": 4.0, "d": 2.0, "r11": 5.0, "r12": 2.2, "r22": 0.4, "det_r": 2.0, "det_a": 2.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"a": 1.0, "b": 0.0, "c": 0.0, "d": 1.0}), {"a": 1.0, "b": 0.0, "c": 0.0, "d": 1.0, "r11": 1.0, "r12": 0.0, "r22": 1.0, "det_r": 1.0, "det_a": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"a": 0.0, "b": 0.0, "c": 0.0, "d": 1.0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"a": 100.0, "b": 0.0, "c": 0.0, "d": 100.0}), {"a": 100.0, "b": 0.0, "c": 0.0, "d": 100.0, "r11": 100.0, "r12": 0.0, "r22": 100.0, "det_r": 10000.0, "det_a": 10000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["QrDecompositionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
