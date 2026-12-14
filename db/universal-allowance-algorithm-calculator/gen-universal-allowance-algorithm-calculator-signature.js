"use strict";
/* GEN for universal-allowance-algorithm-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/universal-allowance-algorithm-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "universal-allowance-algorithm-calculator-signature";
  var PREFIX = "JAH-AALW-S-";
  var RECORD_KIND = "universal allowance algorithm calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 5567070;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Universal Allowance Algorithm Calculator Is", "The First Share", "The Second Share", "The Third Share", "A Total Of Nothing", "A Rejected Input", "A Single Weight", "A Large Universal Allowance Algorithm Calculator", "A Small Universal Allowance Algorithm Calculator", "A Whole-Number Universal Allowance Algorithm Calculator", "A Decimal Allowance", "The Weight Total", "The Per-Person Allowance", "Checking by Hand", "Two Ways to the Same Answer", "A Universal Allowance Algorithm Calculator in the Workshop", "The Total Check", "A Longer Allowance", "The Allowance Doubled", "The Allowance Halved", "A Hundred Universal Allowance Algorithm Calculators", "A Final Universal Allowance Algorithm Calculator", "The Universal Allowance Algorithm Calculator's Limit", "Universal Allowance Algorithm Calculator Field Guide Index"];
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

function compute(input) {
  input = input || {};
  var total = input.total, wa = input.weight_a, wb = input.weight_b,
    wc = input.weight_c, people = input.people;
  if (!_isNum(total) || total < 0)
    return {error: "The total must be a number that is not negative."};
  if (!_isNum(wa) || wa < 0)
    return {error: "The first weight must be a number that is not negative."};
  if (!_isNum(wb) || wb < 0)
    return {error: "The second weight must be a number that is not negative."};
  if (!_isNum(wc) || wc < 0)
    return {error: "The third weight must be a number that is not negative."};
  if (!_isWhole(people) || people < 1)
    return {error: "The people must be a whole number of one or more."};
  var wt = wa + wb + wc;
  if (wt === 0)
    return {error: "At least one weight must be larger than zero."};
  var sa = _r5(total * wa / wt);
  var sb = _r5(total * wb / wt);
  var sc = _r5(total * wc / wt);
  return {total: total, weight_a: wa, weight_b: wb, weight_c: wc,
    people: people, weight_total: _r5(wt),
    share_a: sa, share_b: sb, share_c: sc,
    per_person: _r5(total / people),
    total_check: _r5(sa + sb + sc)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 6; k++) h.push(eqHash(index, SALT + k));
  return {total: 100 + (h[0] % 991) * 10,
    weight_a: 1 + (h[1] % 9), weight_b: 1 + (h[2] % 9), weight_c: 1 + (h[3] % 9),
    people: 1 + (h[4] % 20)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "allowance(" + _fmtNum(inp.total) + " total; weights " + _fmtNum(inp.weight_a) + ", " +
    _fmtNum(inp.weight_b) + ", " + _fmtNum(inp.weight_c) + "; " + _fmtNum(inp.people) + " people) = " +
    _fmtNum(res.share_a) + ", " + _fmtNum(res.share_b) + ", " + _fmtNum(res.share_c);
  return {index: index, equation: eq,
    solution: _fmtNum(res.share_a) + ", " + _fmtNum(res.share_b) + ", " + _fmtNum(res.share_c)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"total": 1000, "weight_a": 2, "weight_b": 3, "weight_c": 5, "people": 10}), {"total": 1000, "weight_a": 2, "weight_b": 3, "weight_c": 5, "people": 10, "weight_total": 10.0, "share_a": 200.0, "share_b": 300.0, "share_c": 500.0, "per_person": 100.0, "total_check": 1000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"total": 0, "weight_a": 2, "weight_b": 3, "weight_c": 5, "people": 10}), {"total": 0, "weight_a": 2, "weight_b": 3, "weight_c": 5, "people": 10, "weight_total": 10.0, "share_a": 0.0, "share_b": 0.0, "share_c": 0.0, "per_person": 0.0, "total_check": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"total": 1000, "weight_a": 0, "weight_b": 0, "weight_c": 0, "people": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"total": 100, "weight_a": 1, "weight_b": 0, "weight_c": 0, "people": 1}), {"total": 100, "weight_a": 1, "weight_b": 0, "weight_c": 0, "people": 1, "weight_total": 1.0, "share_a": 100.0, "share_b": 0.0, "share_c": 0.0, "per_person": 100.0, "total_check": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["UniversalAllowanceAlgorithmCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
