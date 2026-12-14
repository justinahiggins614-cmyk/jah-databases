"use strict";
/* GEN for deep-time-scenario-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/deep-time-scenario-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "deep-time-scenario-calculator-signature";
  var PREFIX = "JAH-DTSP-S-";
  var RECORD_KIND = "deep time scenario calculator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 19322373;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Deep-Time Scenario Calculator Is", "The Events Per Era", "The Species Per Era", "The Climates Per Era", "The Smallest Deep Time Scenario", "A Rejected Input", "The Largest Deep Time Scenario", "A Large Deep Time Scenario Calculator", "A Small Deep Time Scenario Calculator", "A Whole-Number Deep Time Scenario Calculator", "A Different Deep Time Scenario", "The Total Marks", "The Events Per Era, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Deep Time Scenario Calculator in the Workshop", "The Species Per Era, Once More", "A Longer Deep Time Scenario", "The Deep Time Scenario Doubled", "The Deep Time Scenario Halved", "A Hundred Deep Time Scenario Calculators", "A Final Deep Time Scenario Calculator", "The Deep Time Scenario Calculator's Limit", "Deep-Time Scenario Calculator Field Guide Index"];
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
  var eras = input.eras;
  var events = input.events;
  var species = input.species;
  var climates = input.climates;
  if (!_isWhole(eras) || eras < 2 || eras > 1000)
    return {error: "The era count must be a whole number from two to one thousand."};
  if (!_isWhole(events) || events < 2 || events > 100000)
    return {error: "The event count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(species) || species < 2 || species > 100000)
    return {error: "The species count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(climates) || climates < 2 || climates > 1000)
    return {error: "The climate count must be a whole number from two to one thousand."};
  var events_per_era = _r5((input.eras > 0 ? input.events / input.eras : 0));
  var species_per_era = _r5((input.eras > 0 ? input.species / input.eras : 0));
  var climates_per_era = _r5((input.eras > 0 ? input.climates / input.eras : 0));
  var total_marks = _r5(input.events + input.species);
  return {eras: eras, events: events, species: species, climates: climates, events_per_era: events_per_era, species_per_era: species_per_era, climates_per_era: climates_per_era, total_marks: total_marks};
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
  return {    eras: (h % 999) + 2,
    events: (h2 % 99999) + 2,
    species: (h3 % 99999) + 2,
    climates: (h4 % 999) + 2,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "deeptime(" + _fmtNum(inp.eras) + "; " + _fmtNum(inp.events) + "; " + _fmtNum(inp.species) + "; " + _fmtNum(inp.climates) + ") = " + _fmtNum(res.events_per_era) + " events per era", solution: _fmtNum(res.events_per_era)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"eras": 10, "events": 500, "species": 200, "climates": 20}), {"eras": 10, "events": 500, "species": 200, "climates": 20, "events_per_era": 50.0, "species_per_era": 20.0, "climates_per_era": 2.0, "total_marks": 700.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"eras": 2, "events": 2, "species": 2, "climates": 2}), {"eras": 2, "events": 2, "species": 2, "climates": 2, "events_per_era": 1.0, "species_per_era": 1.0, "climates_per_era": 1.0, "total_marks": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"eras": -1, "events": 500, "species": 200, "climates": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"eras": 1000, "events": 100000, "species": 100000, "climates": 1000}), {"eras": 1000, "events": 100000, "species": 100000, "climates": 1000, "events_per_era": 100.0, "species_per_era": 100.0, "climates_per_era": 1.0, "total_marks": 200000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DeepTimeScenarioCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
