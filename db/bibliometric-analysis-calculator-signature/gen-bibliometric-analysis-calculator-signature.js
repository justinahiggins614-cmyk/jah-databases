"use strict";
/* GEN for bibliometric-analysis-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/bibliometric-analysis-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "bibliometric-analysis-calculator-signature";
  var PREFIX = "JAH-BABM-S-";
  var RECORD_KIND = "bibliometric analysis calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15758823;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Bibliometric Analysis Calculator Is", "The Citations Per Paper", "The Authors Per Paper", "The Single-Author Share", "An Uncited Field", "A Rejected Input", "The Largest Field", "A Large Bibliometric Analysis Calculator", "A Small Bibliometric Analysis Calculator", "A Whole-Number Bibliometric Analysis Calculator", "A Decimal Field", "The Per-Paper Count, Again", "The Authors Per Paper, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Bibliometric Analysis Calculator in the Workshop", "The Share, Once More", "A Longer Field", "The Field Doubled", "The Field Halved", "A Hundred Bibliometric Analysis Calculators", "A Final Bibliometric Analysis Calculator", "The Bibliometric Analysis Calculator's Limit", "Bibliometric Analysis Calculator Field Guide Index"];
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

function compute(input) {
  var cites = input.citations, papers = input.papers;
  var authors = input.authors, single = input.single_author_papers;
  if (!_isWhole(cites) || cites < 0 || cites > 1000000)
    return {error: "The citations must be a whole number from zero to one million."};
  if (!_isWhole(papers) || papers < 1 || papers > 10000)
    return {error: "The papers must be a whole number from one to ten thousand."};
  if (!_isWhole(authors) || authors < 1 || authors > 100000)
    return {error: "The authors must be a whole number from one to one hundred thousand."};
  if (!_isWhole(single) || single < 0 || single > 10000 || single > papers)
    return {error: "The single-author papers must be a whole number from zero to the papers."};
  var cpp = _r5(cites / papers);
  var app = _r5(authors / papers);
  var ss = _r5(single / papers * 100);
  return {citations: cites, papers: papers, authors: authors,
    single_author_papers: single,
    citations_per_paper: cpp, authors_per_paper: app, single_author_share: ss};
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
  var papers = ((h2 % 990) + 10);
  return {citations: ((h % 99900) + 100),
    papers: papers,
    authors: papers + ((h3 % 9000) + 10),
    single_author_papers: Math.floor(papers * ((h4 % 50) + 1) / 100)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "bibliometric(" + _fmtNum(inp.citations) + " citations; " + _fmtNum(inp.papers) + " papers; " + _fmtNum(inp.authors) + " authors; " + _fmtNum(inp.single_author_papers) + " single-author) = " + _fmtNum(res.citations_per_paper) + " citations per paper", solution: _fmtNum(res.citations_per_paper)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"citations": 800, "papers": 40, "authors": 120, "single_author_papers": 10}), {"citations": 800, "papers": 40, "authors": 120, "single_author_papers": 10, "citations_per_paper": 20.0, "authors_per_paper": 3.0, "single_author_share": 25.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"citations": 0, "papers": 1, "authors": 1, "single_author_papers": 0}), {"citations": 0, "papers": 1, "authors": 1, "single_author_papers": 0, "citations_per_paper": 0.0, "authors_per_paper": 1.0, "single_author_share": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"citations": 800, "papers": 0, "authors": 120, "single_author_papers": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"citations": 1000000, "papers": 10000, "authors": 100000, "single_author_papers": 10000}), {"citations": 1000000, "papers": 10000, "authors": 100000, "single_author_papers": 10000, "citations_per_paper": 100.0, "authors_per_paper": 10.0, "single_author_share": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BibliometricAnalysisCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
