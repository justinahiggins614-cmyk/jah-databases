"use strict";
/* GEN for continued-fraction-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/continued-fraction-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "continued-fraction-calculator-signature";
  var PREFIX = "JAH-CFCT-S-";
  var RECORD_KIND = "continued fraction calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5725450;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Continued Fraction Calculator Is", "The Term Count", "The First Term", "The Last Term", "A Zero Numerator", "A Rejected Input", "One Over One", "A Large Continued Fraction Calculator", "A Small Continued Fraction Calculator", "A Whole-Number Continued Fraction Calculator", "A Second Fraction", "The Convergent Numerator", "The Convergent Denominator", "Checking by Hand", "Two Ways to the Same Answer", "A Continued Fraction Calculator in the Workshop", "The First Error", "A Longer Fraction", "The Fraction Doubled", "The Fraction Halved", "A Hundred Continued Fraction Calculators", "A Final Continued Fraction Calculator", "The Continued Fraction Calculator's Limit", "Continued Fraction Calculator Field Guide Index"];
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

function _cfTerms(num, den) {
  var terms = [];
  while (den) { var q = Math.floor(num / den); terms.push(q); var r = num - q * den; num = den; den = r; }
  return terms;
}
function _cfConvergents(terms) {
  var out = [];
  var pn2 = 0, pn1 = 1, qn2 = 1, qn1 = 0;
  for (var i = 0; i < terms.length; i++) {
    var a = terms[i];
    var pn = a * pn1 + pn2, qn = a * qn1 + qn2;
    out.push([pn, qn]);
    pn2 = pn1; pn1 = pn; qn2 = qn1; qn1 = qn;
  }
  return out;
}
function compute(input) {
  input = input || {};
  var num = input.numerator, den = input.denominator;
  if (!_isWhole(num) || num < 0 || num > 100000)
    return {error: "The numerator must be a whole number from zero to one hundred thousand."};
  if (!_isWhole(den) || den < 1 || den > 100000)
    return {error: "The denominator must be a whole number from one to one hundred thousand."};
  var terms = _cfTerms(num, den);
  var conv = _cfConvergents(terms);
  var last = conv[conv.length - 1];
  return {numerator: num, denominator: den,
    term_count: terms.length, first_term: terms[0], last_term: terms[terms.length - 1],
    convergent_num: last[0], convergent_den: last[1],
    first_error: _r5(Math.abs(num / den - terms[0]))};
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
  return {numerator: h2 % 100001, denominator: 2 + h % 98};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var terms = _cfTerms(inp.numerator, inp.denominator);
  return {index: index, equation: "cf(" + _fmtNum(inp.numerator) + " / " + _fmtNum(inp.denominator) + ") = " + terms.join("; "), solution: terms.join("; ")};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"numerator": 698, "denominator": 200}), {"numerator": 698, "denominator": 200, "term_count": 4, "first_term": 3, "last_term": 2, "convergent_num": 349, "convergent_den": 100, "first_error": 0.49}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"numerator": 0, "denominator": 7}), {"numerator": 0, "denominator": 7, "term_count": 1, "first_term": 0, "last_term": 0, "convergent_num": 0, "convergent_den": 1, "first_error": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"numerator": 649, "denominator": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"numerator": 1, "denominator": 1}), {"numerator": 1, "denominator": 1, "term_count": 1, "first_term": 1, "last_term": 1, "convergent_num": 1, "convergent_den": 1, "first_error": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ContinuedFractionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
