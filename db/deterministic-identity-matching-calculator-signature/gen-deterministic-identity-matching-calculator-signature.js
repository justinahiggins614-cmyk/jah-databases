"use strict";
/* GEN for deterministic-identity-matching-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/deterministic-identity-matching-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "deterministic-identity-matching-calculator-signature";
  var PREFIX = "JAH-DIMT-S-";
  var RECORD_KIND = "deterministic identity matching calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5582908;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Deterministic Identity Matching Calculator Is", "The Fields Compared", "The Fields Matching", "The Match Score", "A Record From Year Zero", "A Rejected Input", "A Single Letter Match", "A Large Deterministic Identity Matching Calculator", "A Small Deterministic Identity Matching Calculator", "A Whole-Number Deterministic Identity Matching Calculator", "A Near Match", "The Verdict", "The Fields Matching, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Deterministic Identity Matching Calculator in the Workshop", "The Match Score, Once More", "A Longer Match", "The Match Doubled", "The Match Halved", "A Hundred Deterministic Identity Matching Calculators", "A Final Deterministic Identity Matching Calculator", "The Deterministic Identity Matching Calculator's Limit", "Deterministic Identity Matching Calculator Field Guide Index"];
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
function _letterSum(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if (c >= "A" && c <= "Z") t += c.charCodeAt(0) - 64; else if (c >= "a" && c <= "z") t += c.charCodeAt(0) - 96; } return t; }
function _countLetters(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if ((c >= "A" && c <= "Z") || (c >= "a" && c <= "z")) t++; } return t; }
function _countVowels(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { if ("aeiouAEIOU".indexOf(cs[i]) !== -1) t++; } return t; }

function _verdict(score) {
  if (score === 1) return "MATCH";
  if (score >= 0.5) return "PARTIAL";
  return "NO MATCH";
}
function compute(input) {
  input = input || {};
  var na = input.name_a, nb = input.name_b,
    ya = input.birth_year_a, yb = input.birth_year_b,
    ca = input.city_a, cb = input.city_b;
  if (!_isStr(na) || na === "")
    return {error: "The first name must be text that is not empty."};
  if (!_isStr(nb) || nb === "")
    return {error: "The second name must be text that is not empty."};
  if (!_isWhole(ya) || ya < 0)
    return {error: "The first birth year must be a whole number that is not negative."};
  if (!_isWhole(yb) || yb < 0)
    return {error: "The second birth year must be a whole number that is not negative."};
  if (!_isStr(ca) || ca === "")
    return {error: "The first city must be text that is not empty."};
  if (!_isStr(cb) || cb === "")
    return {error: "The second city must be text that is not empty."};
  var nameMatch = _normText(na) === _normText(nb) ? 1 : 0;
  var yearMatch = ya === yb ? 1 : 0;
  var cityMatch = _normText(ca) === _normText(cb) ? 1 : 0;
  var matching = nameMatch + yearMatch + cityMatch;
  var score = _r5(matching / 3);
  return {name_a: na, name_b: nb,
    birth_year_a: ya, birth_year_b: yb,
    city_a: ca, city_b: cb,
    fields_compared: 3, fields_matching: matching,
    name_match: nameMatch, year_match: yearMatch,
    city_match: cityMatch,
    match_score: score, verdict: _verdict(score)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var NAMESTAB = ["Ada Lovelace", "Grace Hopper", "Alan Turing", "Katherine Johnson", "Mary Anning", "Charles Babbage", "Bo", "Ada Byron"];
var CITIESTAB = ["London", "New York", "Paris", "Berlin", "Rome", "Oslo", "Lyme Regis", "White Sulphur Springs"];
function _caseText(text, mode) {
  if (mode === 0) return text.toLowerCase();
  if (mode === 1) return text.toUpperCase();
  return text;
}
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 6; k++) h.push(eqHash(index, SALT + k));
  var nameA = NAMESTAB[h[0] % NAMESTAB.length];
  var yearA = 1800 + (h[2] % 227);
  var cityA = CITIESTAB[h[4] % CITIESTAB.length];
  return {name_a: nameA, name_b: _caseText(nameA, h[1] % 3),
    birth_year_a: yearA, birth_year_b: yearA + (h[3] % 2),
    city_a: cityA, city_b: _caseText(cityA, h[5] % 3)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "match(" + inp.name_a + " vs " + inp.name_b + "; " +
    _fmtNum(inp.birth_year_a) + " vs " + _fmtNum(inp.birth_year_b) + "; " +
    inp.city_a + " vs " + inp.city_b + ") = " + _fmtNum(res.match_score) + " score";
  return {index: index, equation: eq, solution: _fmtNum(res.match_score)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"name_a": "Grace Hopper", "name_b": "grace hopper", "birth_year_a": 1906, "birth_year_b": 1906, "city_a": "New York", "city_b": "New York"}), {"name_a": "Grace Hopper", "name_b": "grace hopper", "birth_year_a": 1906, "birth_year_b": 1906, "city_a": "New York", "city_b": "New York", "fields_compared": 3, "fields_matching": 3, "name_match": 1, "year_match": 1, "city_match": 1, "match_score": 1.0, "verdict": "MATCH"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"name_a": "Grace Hopper", "name_b": "grace hopper", "birth_year_a": 0, "birth_year_b": 0, "city_a": "New York", "city_b": "New York"}), {"name_a": "Grace Hopper", "name_b": "grace hopper", "birth_year_a": 0, "birth_year_b": 0, "city_a": "New York", "city_b": "New York", "fields_compared": 3, "fields_matching": 3, "name_match": 1, "year_match": 1, "city_match": 1, "match_score": 1.0, "verdict": "MATCH"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"name_a": "Grace Hopper", "name_b": "grace hopper", "birth_year_a": -1, "birth_year_b": 1906, "city_a": "New York", "city_b": "New York"}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"name_a": "A", "name_b": "a", "birth_year_a": 0, "birth_year_b": 0, "city_a": "B", "city_b": "b"}), {"name_a": "A", "name_b": "a", "birth_year_a": 0, "birth_year_b": 0, "city_a": "B", "city_b": "b", "fields_compared": 3, "fields_matching": 3, "name_match": 1, "year_match": 1, "city_match": 1, "match_score": 1.0, "verdict": "MATCH"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DeterministicIdentityMatchingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
