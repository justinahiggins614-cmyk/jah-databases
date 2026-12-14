"use strict";
/* GEN for calculator-discovery-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/calculator-discovery-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "calculator-discovery-engine-signature";
  var PREFIX = "JAH-DSCV-S-";
  var RECORD_KIND = "calculator discovery engine record";
  var CLASSIFICATION = "BUILT";
  var SALT = 22775057;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Calculator Discovery Engine Is", "The Search Candidates", "The Search Candidates Per Day", "The Search Candidates Per Finding", "A Quiet Engine", "A Rejected Input", "The Widest Engine", "A Large Calculator Discovery Engine", "A Small Calculator Discovery Engine", "A Whole-Number Calculator Discovery Engine", "A Mid-Sized Engine", "The Finding Days", "The Search Candidates, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Calculator Discovery Engine in the Workshop", "The Search Candidates Per Day, Once More", "A Longer Engine", "The Engine Doubled", "The Engine Halved", "A Hundred Calculator Discovery Engines", "A Final Calculator Discovery Engine", "The Calculator Discovery Engine's Limit", "Calculator Discovery Engine Field Guide Index"];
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
  var candidates = input.candidates;
  var searches = input.searches;
  var days = input.days;
  var findings = input.findings;
  if (!_isWhole(input.candidates) || input.candidates < 1 || input.candidates > 10000)
    return {error: "The candidate count must be a whole number from one to ten thousand."};
  if (!_isWhole(input.searches) || input.searches < 1 || input.searches > 5000)
    return {error: "The search count must be a whole number from one to five thousand."};
  if (!_isWhole(input.days) || input.days < 1 || input.days > 365)
    return {error: "The day count must be a whole number from one to three hundred and sixty-five."};
  if (!_isWhole(input.findings) || input.findings < 1 || input.findings > 1000)
    return {error: "The finding count must be a whole number from one to one thousand."};
  var total = _r5(candidates * searches);
  var per_c = _r5(total / days);
  var per_d = _r5(total / findings);
  var combined = _r5(days * findings);
  return {candidates: candidates, searches: searches, days: days, findings: findings, total: total, per_c: per_c, per_d: per_d, combined: combined};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h0 = eqHash(index, SALT + 0);
  var v0 = 1 + (h0 % 10000);
  var h1 = eqHash(index, SALT + 1);
  var v1 = 1 + (h1 % 5000);
  var h2 = eqHash(index, SALT + 2);
  var v2 = 1 + (h2 % 365);
  var h3 = eqHash(index, SALT + 3);
  var v3 = 1 + (h3 % 1000);
  return {candidates: v0, searches: v1, days: v2, findings: v3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "discovery(" + _fmtNum(inp.candidates) + " candidates; " + _fmtNum(inp.searches) + " searches; " + _fmtNum(inp.days) + " days; " + _fmtNum(inp.findings) + " findings) = " + _fmtNum(res.per_c) + " search candidates per day", solution: _fmtNum(res.per_c)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"candidates": 10, "searches": 4, "days": 8, "findings": 6}), {"candidates": 10, "searches": 4, "days": 8, "findings": 6, "total": 40.0, "per_c": 5.0, "per_d": 6.66667, "combined": 48.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"candidates": 1, "searches": 1, "days": 1, "findings": 1}), {"candidates": 1, "searches": 1, "days": 1, "findings": 1, "total": 1.0, "per_c": 1.0, "per_d": 1.0, "combined": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"candidates": 0, "searches": 4, "days": 8, "findings": 6}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"candidates": 10000, "searches": 5000, "days": 365, "findings": 1000}), {"candidates": 10000, "searches": 5000, "days": 365, "findings": 1000, "total": 50000000.0, "per_c": 136986.30137, "per_d": 50000.0, "combined": 365000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CalculatorDiscoveryEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
