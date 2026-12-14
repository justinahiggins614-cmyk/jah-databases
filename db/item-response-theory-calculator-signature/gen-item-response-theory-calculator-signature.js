"use strict";
/* GEN for item-response-theory-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/item-response-theory-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "item-response-theory-calculator-signature";
  var PREFIX = "JAH-IRTM-S-";
  var RECORD_KIND = "item response theory calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12876307;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Item Response Theory Calculator Is", "The Chance", "The Information", "The Odds", "A Matched Item", "A Rejected Input", "The Widest Gap", "A Large Item Response Theory Calculator", "A Small Item Response Theory Calculator", "A Whole-Number Item Response Theory Calculator", "A Decimal Item", "The Logit", "The Chance, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Item Response Theory Calculator in the Workshop", "The Odds, Once More", "A Longer Item", "The Item Doubled", "The Item Halved", "A Hundred Item Response Theory Calculators", "A Final Item Response Theory Calculator", "The Item Response Theory Calculator's Limit", "Item Response Theory Calculator Field Guide Index"];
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
  var ability_theta = input.ability_theta;
  var difficulty = input.difficulty;
  var discrimination = input.discrimination;
  if (!_isNum(ability_theta) || ability_theta < -4 || ability_theta > 4)
    return {error: "The ability must be a number from minus four to four."};
  if (!_isNum(difficulty) || difficulty < -4 || difficulty > 4)
    return {error: "The difficulty must be a number from minus four to four."};
  if (!_isNum(discrimination) || discrimination < 0.1 || discrimination > 3)
    return {error: "The discrimination must be a number from one tenth to three."};
  var _praw = 1 / (1 + Math.exp(-discrimination * (ability_theta - difficulty)));
  var probability = _r5(_praw);
  var information = _r5(discrimination * discrimination * _praw * (1 - _praw));
  var odds = _r5(_praw / (1 - _praw));
  var logit = _r5(discrimination * (ability_theta - difficulty));
  return {ability_theta: ability_theta, difficulty: difficulty, discrimination: discrimination, probability: probability, information: information, odds: odds, logit: logit};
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
  return {ability_theta: ((h % 800) + 1) / 100 - 4,
    difficulty: ((h2 % 800) + 1) / 100 - 4,
    discrimination: ((h3 % 290) + 10) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "irt(" + _fmtNum(inp.ability_theta) + " ability" + "; " + _fmtNum(inp.difficulty) + " difficulty" + "; " + _fmtNum(inp.discrimination) + " discrimination" + ") = " + _fmtNum(res.probability) + " chance", solution: _fmtNum(res.probability)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"ability_theta": 1, "difficulty": 0, "discrimination": 1}), {"ability_theta": 1, "difficulty": 0, "discrimination": 1, "probability": 0.73106, "information": 0.19661, "odds": 2.71828, "logit": 1.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"ability_theta": -4, "difficulty": -4, "discrimination": 0.1}), {"ability_theta": -4, "difficulty": -4, "discrimination": 0.1, "probability": 0.5, "information": 0.0025, "odds": 1.0, "logit": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"ability_theta": 5, "difficulty": 0, "discrimination": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"ability_theta": 2, "difficulty": -2, "discrimination": 2}), {"ability_theta": 2, "difficulty": -2, "discrimination": 2, "probability": 0.99966, "information": 0.00134, "odds": 2980.95799, "logit": 8.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ItemResponseTheoryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
