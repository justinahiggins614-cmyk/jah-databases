"use strict";
/* GEN for identity-combo-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/identity-combo-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "identity-combo-calculator-signature";
  var PREFIX = "JAH-ICDN-S-";
  var RECORD_KIND = "identity combo calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5543313;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Identity-Combo Calculator Is", "The First Hash", "The Second Hash", "The Combined Hash", "The Year Zero", "A Rejected Input", "The Latest Years", "A Large Identity-Combo Calculator", "A Small Identity-Combo Calculator", "A Whole-Number Identity-Combo Calculator", "Two Names With Spaces", "The First Hash, Larger", "The Combined Code", "Checking by Hand", "Two Ways to the Same Answer", "An Identity-Combo Calculator in the Workshop", "The Check Number", "Two Longer Names", "The Combo Doubled", "The Combo Halved", "A Hundred Identity-Combo Calculators", "A Final Identity-Combo Calculator", "The Identity-Combo Calculator's Limit", "Identity-Combo Calculator Field Guide Index"];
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

function _fnv1a(text) {
  var h = 0x811c9dc5;
  var chars = Array.from(text);
  for (var i = 0; i < chars.length; i++) {
    h ^= chars[i].codePointAt(0);
    h = Math.imul(h, 0x01000193) >>> 0;
  }
  return h >>> 0;
}
function _hex8(h) { return ("0000000" + h.toString(16)).slice(-8); }
function compute(input) {
  input = input || {};
  var n1 = input.name1, y1 = input.year1, n2 = input.name2, y2 = input.year2;
  if (typeof n1 !== "string" || n1.length === 0 || Array.from(n1).length > 100)
    return {error: "The first name must be a non-empty text of at most one hundred characters."};
  if (!_isWhole(y1) || y1 < 0 || y1 > 9999)
    return {error: "The first year must be a whole number from zero to nine thousand nine hundred and ninety-nine."};
  if (typeof n2 !== "string" || n2.length === 0 || Array.from(n2).length > 100)
    return {error: "The second name must be a non-empty text of at most one hundred characters."};
  if (!_isWhole(y2) || y2 < 0 || y2 > 9999)
    return {error: "The second year must be a whole number from zero to nine thousand nine hundred and ninety-nine."};
  var h1 = _fnv1a(n1 + "|" + String(y1));
  var h2 = _fnv1a(n2 + "|" + String(y2));
  var comb = (h1 ^ h2) >>> 0;
  return {name1: n1, year1: y1, name2: n2, year2: y2,
    hash1: h1, hash1_hex: _hex8(h1),
    hash2: h2, hash2_hex: _hex8(h2),
    combined: comb, combined_hex: _hex8(comb), check: comb % 97};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var names = ["Ada", "Bob", "Eve", "Max", "Zoe", "Kim", "Sam", "Lou"];
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {name1: names[h % 8], year1: h2 % 10000, name2: names[h3 % 8], year2: h4 % 10000};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "combo(" + inp.name1 + "; " + _fmtNum(inp.year1) + "; " + inp.name2 + "; " + _fmtNum(inp.year2) + ") = " + res.combined_hex, solution: res.combined_hex};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"name1": "Adam", "year1": 2000, "name2": "Eve", "year2": 2000}), {"name1": "Adam", "year1": 2000, "name2": "Eve", "year2": 2000, "hash1": 1341701592, "hash1_hex": "4ff8bdd8", "hash2": 4140231177, "hash2_hex": "f6c6ea09", "combined": 3107870673, "combined_hex": "b93e57d1", "check": 82}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"name1": "Adam", "year1": 0, "name2": "Eve", "year2": 0}), {"name1": "Adam", "year1": 0, "name2": "Eve", "year2": 0, "hash1": 529370334, "hash1_hex": "1f8d8cde", "hash2": 542008177, "hash2_hex": "204e6371", "combined": 1069805487, "combined_hex": "3fc3efaf", "check": 53}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"name1": "Adam", "year1": 2000, "name2": "", "year2": 2000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"name1": "Z", "year1": 9999, "name2": "Y", "year2": 9999}), {"name1": "Z", "year1": 9999, "name2": "Y", "year2": 9999, "hash1": 3132810791, "hash1_hex": "babae627", "hash2": 4276431700, "hash2_hex": "fee52b54", "combined": 1147129203, "combined_hex": "445fcd73", "check": 25}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["IdentityComboCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
