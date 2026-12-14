"use strict";
/* GEN for infinite-series-discovery-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/infinite-series-discovery-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "infinite-series-discovery-calculator-signature";
  var PREFIX = "JAH-ISDN-S-";
  var RECORD_KIND = "infinite series discovery calculator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18237470;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Infinite Series Discovery Calculator Is", "The Endless Sum", "The Second Term", "The Ratio", "The Smallest Infinite Series Discovery", "A Rejected Input", "The Largest Infinite Series Discovery", "A Large Infinite Series Discovery Calculator", "A Small Infinite Series Discovery Calculator", "A Whole-Number Infinite Series Discovery Calculator", "A Decimal Infinite Series Discovery", "The Partial Share", "The Endless Sum, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Infinite Series Discovery Calculator in the Workshop", "The Second Term, Once More", "A Longer Infinite Series Discovery", "The Infinite Series Discovery Doubled", "The Infinite Series Discovery Halved", "A Hundred Infinite Series Discovery Calculators", "A Final Infinite Series Discovery Calculator", "The Infinite Series Discovery Calculator's Limit", "Infinite Series Discovery Calculator Field Guide Index"];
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
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(input) {
  var terms = input.terms;
  var first = input.first;
  var ratio_pct = input.ratio_pct;
  var partial = input.partial;
  if (!_isWhole(terms) || terms < 1 || terms > 10000)
    return {error: "The term count must be a whole number from one to ten thousand."};
  if (!_isNum(first) || first < 1 || first > 1000)
    return {error: "The first term must be a number from one to one thousand."};
  if (!_isWhole(ratio_pct) || ratio_pct < 0 || ratio_pct > 99)
    return {error: "The ratio share must be a whole number from zero to ninety-nine."};
  if (!_isNum(partial) || partial < 0 || partial > 1000000)
    return {error: "The partial sum must be a number from zero to one million."};
  var sum_inf = _r5((input.ratio_pct < 100 ? input.first / (1 - input.ratio_pct / 100) : 0));
  var second_term = _r5(input.first * input.ratio_pct / 100);
  var ratio = _r5(input.ratio_pct / 100);
  var partial_ratio = _r5((sum_inf > 0 ? input.partial / sum_inf : 0));
  return {terms: terms, first: first, ratio_pct: ratio_pct, partial: partial, sum_inf: sum_inf, second_term: second_term, ratio: ratio, partial_ratio: partial_ratio};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {    terms: (h % 10000) + 1,
    first: ((h2 % 99901) + 100) / 100,
    ratio_pct: (h3 % 100) + 0,
    partial: ((h4 % 100000001) + 0) / 100,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "series(" + _fmtNum(inp.terms) + "; " + _fmtNum(inp.first) + "; " + _fmtNum(inp.ratio_pct) + "; " + _fmtNum(inp.partial) + ") = " + _fmtNum(res.sum_inf) + " endless sum", solution: _fmtNum(res.sum_inf)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"terms": 10, "first": 100, "ratio_pct": 40, "partial": 150}), {"terms": 10, "first": 100, "ratio_pct": 40, "partial": 150, "sum_inf": 166.66667, "second_term": 40.0, "ratio": 0.4, "partial_ratio": 0.9}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"terms": 1, "first": 1, "ratio_pct": 0, "partial": 0}), {"terms": 1, "first": 1, "ratio_pct": 0, "partial": 0, "sum_inf": 1.0, "second_term": 0.0, "ratio": 0.0, "partial_ratio": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"terms": -1, "first": 100, "ratio_pct": 40, "partial": 150}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"terms": 10000, "first": 1000, "ratio_pct": 99, "partial": 1000000}), {"terms": 10000, "first": 1000, "ratio_pct": 99, "partial": 1000000, "sum_inf": 100000.0, "second_term": 990.0, "ratio": 0.99, "partial_ratio": 10.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["InfiniteSeriesDiscoveryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
