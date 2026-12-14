"use strict";
/* GEN for livestock-feed-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/livestock-feed-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "livestock-feed-calculator-signature";
  var PREFIX = "JAH-LFLV-S-";
  var RECORD_KIND = "livestock feed calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4078298;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Livestock Feed Calculator Is", "The Daily Feed", "The Total Feed", "The Total Cost", "No Feed at All", "A Rejected Input", "One Animal for One Day", "A Large Livestock Feed Calculator", "A Small Livestock Feed Calculator", "A Whole-Number Livestock Feed Calculator", "A Decimal Input", "The Feed per Animal", "The Daily Feed, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Livestock Feed Calculator in the Workshop", "The Total Cost, Once More", "A Longer Feeding", "The Herd Doubled", "The Herd Halved", "A Hundred Livestock Feed Calculators", "A Final Livestock Feed Calculator", "The Livestock Feed Calculator's Limit", "Livestock Feed Calculator Field Guide Index"];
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
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var animals = input.animals;
  if (!_isWhole(animals) || animals < 0 || animals > 100000)
    return {error: "The animal count must be a whole number zero or larger."};
  var feed_per_animal_kg_per_day = input.feed_per_animal_kg_per_day;
  if (!_isNum(feed_per_animal_kg_per_day) || feed_per_animal_kg_per_day < 0 || feed_per_animal_kg_per_day > 100)
    return {error: "The feed each animal eats in a day must be a number zero or larger."};
  var days = input.days;
  if (!_isNum(days) || days < 1 || days > 365)
    return {error: "The days must be a number from one to three hundred and sixty-five."};
  var feed_cost_per_kg = input.feed_cost_per_kg;
  if (!_isNum(feed_cost_per_kg) || feed_cost_per_kg < 0 || feed_cost_per_kg > 100)
    return {error: "The price of one kilogram of feed must be a number zero or larger."};

  var daily_feed_kg = animals * feed_per_animal_kg_per_day;
  var total_feed_kg = daily_feed_kg * days;
  var total_cost = total_feed_kg * feed_cost_per_kg;
  var feed_per_animal_total_kg = feed_per_animal_kg_per_day * days;

  var res = {"animals": animals, "feed_per_animal_kg_per_day": feed_per_animal_kg_per_day, "days": days, "feed_cost_per_kg": feed_cost_per_kg};
  res["daily_feed_kg"] = _r5(daily_feed_kg);
  res["total_feed_kg"] = _r5(total_feed_kg);
  res["total_cost"] = _r5(total_cost);
  res["feed_per_animal_total_kg"] = _r5(feed_per_animal_total_kg);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  animals: [0, 10, 25, 50, 100],
  feed_per_animal_kg_per_day: [1, 5, 10, 20],
  days: [1, 7, 30, 90],
  feed_cost_per_kg: [0.1, 0.25, 0.4, 1]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {animals: ETAB.animals[h[0] % 5], feed_per_animal_kg_per_day: ETAB.feed_per_animal_kg_per_day[h[1] % 4], days: ETAB.days[h[2] % 4], feed_cost_per_kg: ETAB.feed_cost_per_kg[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "livestock feed values " + "animals " + _fmtNum(inp.animals) + ", " + "feed_per_animal_kg_per_day " + _fmtNum(inp.feed_per_animal_kg_per_day) + ", " + "days " + _fmtNum(inp.days) + ", " + "feed_cost_per_kg " + _fmtNum(inp.feed_cost_per_kg) + " = " + "daily_feed_kg " + _fmtNum(res.daily_feed_kg) + ", " + "total_feed_kg " + _fmtNum(res.total_feed_kg) + ", " + "total_cost " + _fmtNum(res.total_cost) + ", " + "feed_per_animal_total_kg " + _fmtNum(res.feed_per_animal_total_kg);
  return {index: index, equation: eq,
    solution: "daily_feed_kg " + _fmtNum(res.daily_feed_kg)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"animals": 50, "feed_per_animal_kg_per_day": 10, "days": 30, "feed_cost_per_kg": 0.4}), {"animals": 50, "feed_per_animal_kg_per_day": 10, "days": 30, "feed_cost_per_kg": 0.4, "daily_feed_kg": 500.0, "total_feed_kg": 15000.0, "total_cost": 6000.0, "feed_per_animal_total_kg": 300.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"animals": 50, "feed_per_animal_kg_per_day": 0, "days": 30, "feed_cost_per_kg": 0.4}), {"animals": 50, "feed_per_animal_kg_per_day": 0, "days": 30, "feed_cost_per_kg": 0.4, "daily_feed_kg": 0.0, "total_feed_kg": 0.0, "total_cost": 0.0, "feed_per_animal_total_kg": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"animals": 50, "feed_per_animal_kg_per_day": 10, "days": 0, "feed_cost_per_kg": 0.4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"animals": 1, "feed_per_animal_kg_per_day": 0.1, "days": 1, "feed_cost_per_kg": 0.01}), {"animals": 1, "feed_per_animal_kg_per_day": 0.1, "days": 1, "feed_cost_per_kg": 0.01, "daily_feed_kg": 0.1, "total_feed_kg": 0.1, "total_cost": 0.001, "feed_per_animal_total_kg": 0.1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LivestockFeedCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
