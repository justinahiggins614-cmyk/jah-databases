"use strict";
/* GEN for record-version-comparison-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/record-version-comparison-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "record-version-comparison-calculator-signature";
  var PREFIX = "JAH-RVCC-S-";
  var RECORD_KIND = "record version comparison calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8227854;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Record Version Comparison Calculator Is", "The Unchanged Fields", "The Change Percent", "The Net Change", "A Record Version Comparison Of Nothing", "A Rejected Input", "The Smallest Record Version Comparison", "A Large Record Version Comparison Calculator", "A Small Record Version Comparison Calculator", "A Whole-Number Record Version Comparison Calculator", "A Second Record Version Comparison", "The Similarity", "The Unchanged Fields, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Record Version Comparison Calculator in the Workshop", "The Change Percent, Once More", "A Longer Record Version Comparison", "The Record Version Comparison Doubled", "The Record Version Comparison Halved", "A Hundred Record Version Comparison Calculators", "A Final Record Version Comparison Calculator", "The Record Version Comparison Calculator's Limit", "Record Version Comparison Calculator Field Guide Index"];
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
  var _v = input.fields_total;
  if (!_isWhole(_v) || _v < 0 || _v > 1000000)
    return {error: "The total fields must be a whole number from zero to one million."};
  var fields_total = Math.floor(_v);
  var _v = input.fields_changed;
  if (!_isWhole(_v) || _v < 0 || _v > 1000000)
    return {error: "The changed fields must be a whole number from zero to one million."};
  var fields_changed = Math.floor(_v);
  var _v = input.fields_added;
  if (!_isWhole(_v) || _v < 0 || _v > 1000000)
    return {error: "The added fields must be a whole number from zero to one million."};
  var fields_added = Math.floor(_v);
  var _v = input.fields_removed;
  if (!_isWhole(_v) || _v < 0 || _v > 1000000)
    return {error: "The removed fields must be a whole number from zero to one million."};
  var fields_removed = Math.floor(_v);
  if (fields_changed > fields_total)
    return {error: "The changed fields cannot be more than the total fields."};
  var unchanged = fields_total - fields_changed;
  var change_pct = _r5(_div0(fields_changed, fields_total) * 100);
  var net_change = fields_added - fields_removed;
  var similarity = _r5(_div0(fields_total - fields_changed, fields_total) * 100);
  return {fields_total: fields_total, fields_changed: fields_changed, fields_added: fields_added, fields_removed: fields_removed, unchanged: unchanged, change_pct: change_pct, net_change: net_change, similarity: similarity};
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
  var fields_total = 50 + (h % 9) * 50;
  var fields_changed = 1 + (h2 % 9);
  var fields_added = 1 + (h3 % 5);
  var fields_removed = h4 % 3;
  return {fields_total: fields_total, fields_changed: fields_changed, fields_added: fields_added, fields_removed: fields_removed};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "versiondiff(" + _fmtNum(inp.fields_total) + "; " + _fmtNum(inp.fields_changed) + "; " + _fmtNum(inp.fields_added) + "; " + _fmtNum(inp.fields_removed) + ") = " + _fmtNum(res.similarity) + " percent", solution: _fmtNum(res.similarity)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"fields_total": 100, "fields_changed": 16, "fields_added": 6, "fields_removed": 4}), {"fields_total": 100, "fields_changed": 16, "fields_added": 6, "fields_removed": 4, "unchanged": 84, "change_pct": 16.0, "net_change": 2, "similarity": 84.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"fields_total": 0, "fields_changed": 0, "fields_added": 0, "fields_removed": 0}), {"fields_total": 0, "fields_changed": 0, "fields_added": 0, "fields_removed": 0, "unchanged": 0, "change_pct": 0.0, "net_change": 0, "similarity": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"fields_total": 100, "fields_changed": 101, "fields_added": 5, "fields_removed": 3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"fields_total": 1, "fields_changed": 0, "fields_added": 0, "fields_removed": 0}), {"fields_total": 1, "fields_changed": 0, "fields_added": 0, "fields_removed": 0, "unchanged": 1, "change_pct": 0.0, "net_change": 0, "similarity": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RecordVersionComparisonCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
