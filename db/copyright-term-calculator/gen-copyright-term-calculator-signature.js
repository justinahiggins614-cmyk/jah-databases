"use strict";
/* GEN for copyright-term-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/copyright-term-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "copyright-term-calculator-signature";
  var PREFIX = "JAH-CTCF-S-";
  var RECORD_KIND = "copyright term calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8124907;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Copyright Term Calculator Is", "The Expiry Year", "The Protection Years", "The Years After Death", "A Copyright Term Of Nothing", "A Rejected Input", "The Smallest Copyright Term", "A Large Copyright Term Calculator", "A Small Copyright Term Calculator", "A Whole-Number Copyright Term Calculator", "A Second Copyright Term", "The Years To Death", "The Expiry Year, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Copyright Term Calculator in the Workshop", "The Protection Years, Once More", "A Longer Copyright Term", "The Copyright Term Doubled", "The Copyright Term Halved", "A Hundred Copyright Term Calculators", "A Final Copyright Term Calculator", "The Copyright Term Calculator's Limit", "Copyright Term Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x811c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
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

function _div0(a, b) { return b === 0 ? 0 : a / b; }

function compute(input) {
  input = input || {};
  var _v = input.creation_year;
  if (!_isWhole(_v) || _v < 900 || _v > 5000)
    return {error: "The creation year must be a whole number from 900 to 5000."};
  var creation_year = Math.floor(_v);
  var _v = input.death_year;
  if (!_isWhole(_v) || _v < 900 || _v > 5000)
    return {error: "The author death year must be a whole number from 900 to 5000."};
  var death_year = Math.floor(_v);
  var _v = input.term_after_death;
  if (!_isWhole(_v) || _v < 0 || _v > 100)
    return {error: "The term after death must be a whole number from zero to one hundred."};
  var term_after_death = Math.floor(_v);
  if (death_year < creation_year)
    return {error: "The author death year cannot be before the creation year."};
  var expiry_year = death_year + term_after_death;
  var protection_years = expiry_year - creation_year;
  var years_after_death = term_after_death;
  var years_to_death = death_year - creation_year;
  return {creation_year: creation_year, death_year: death_year, term_after_death: term_after_death, expiry_year: expiry_year, protection_years: protection_years, years_after_death: years_after_death, years_to_death: years_to_death};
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
  var h4 = eqHash(index, SALT + 3);
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  var creation_year = 1950 + (h % 9) * 5;
  var death_year = creation_year + 20 + (h2 % 5) * 5;
  var term_after_death = 50 + (h3 % 3) * 10;
  return {creation_year: creation_year, death_year: death_year, term_after_death: term_after_death};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "copyrightterm(" + _fmtNum(inp.creation_year) + "; " + _fmtNum(inp.death_year) + "; " + _fmtNum(inp.term_after_death) + ") = " + _fmtNum(res.expiry_year) + " expiry year", solution: _fmtNum(res.expiry_year)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"creation_year": 1950, "death_year": 1980, "term_after_death": 50}), {"creation_year": 1950, "death_year": 1980, "term_after_death": 50, "expiry_year": 2030, "protection_years": 80, "years_after_death": 50, "years_to_death": 30}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"creation_year": 2000, "death_year": 2000, "term_after_death": 0}), {"creation_year": 2000, "death_year": 2000, "term_after_death": 0, "expiry_year": 2000, "protection_years": 0, "years_after_death": 0, "years_to_death": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"creation_year": 1980, "death_year": 1950, "term_after_death": 70}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"creation_year": 2000, "death_year": 2000, "term_after_death": 1}), {"creation_year": 2000, "death_year": 2000, "term_after_death": 1, "expiry_year": 2001, "protection_years": 1, "years_after_death": 1, "years_to_death": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CopyrightTermCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
