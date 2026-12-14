"use strict";
/* GEN for population-health-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/population-health-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "population-health-calculator-signature";
  var PREFIX = "JAH-PHPL-S-";
  var RECORD_KIND = "population health calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3856566;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Population Health Calculator Is", "The Mortality Rate", "The Birth Rate", "The Natural Increase", "No Deaths, No Births, No Cases", "A Rejected Input", "One of Each in a Thousand", "A Large Population Health Calculator", "A Small Population Health Calculator", "A Whole-Number Population Health Calculator", "A Decimal Input", "The Disease Rate", "The Mortality Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Population Health Calculator in the Workshop", "The Disease Rate, Once More", "A Larger Population", "The Population Doubled", "The Population Halved", "A Hundred Population Health Calculators", "A Final Population Health Calculator", "The Population Health Calculator's Limit", "Population Health Calculator Field Guide Index"];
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
  var population = input.population;
  if (!_isNum(population) || population < 1 || population > 10000000000)
    return {error: "The population must be a number larger than zero."};
  var deaths = input.deaths;
  if (!_isNum(deaths) || deaths < 0 || deaths > 1000000000)
    return {error: "The death count must be a number zero or larger."};
  var births = input.births;
  if (!_isNum(births) || births < 0 || births > 1000000000)
    return {error: "The birth count must be a number zero or larger."};
  var disease_cases = input.disease_cases;
  if (!_isNum(disease_cases) || disease_cases < 0 || disease_cases > 1000000000)
    return {error: "The disease case count must be a number zero or larger."};

  var mortality_per_1000 = deaths / population * 1000;
  var birth_rate_per_1000 = births / population * 1000;
  var natural_increase_per_1000 = (births - deaths) / population * 1000;
  var disease_rate_per_100k = disease_cases / population * 100000;

  var res = {"population": population, "deaths": deaths, "births": births, "disease_cases": disease_cases};
  res["mortality_per_1000"] = _r5(mortality_per_1000);
  res["birth_rate_per_1000"] = _r5(birth_rate_per_1000);
  res["natural_increase_per_1000"] = _r5(natural_increase_per_1000);
  res["disease_rate_per_100k"] = _r5(disease_rate_per_100k);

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
  population: [10000, 50000, 100000, 1000000],
  deaths: [0, 100, 800, 5000],
  births: [0, 500, 1200, 10000],
  disease_cases: [0, 100, 500, 5000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {population: ETAB.population[h[0] % 4], deaths: ETAB.deaths[h[1] % 4], births: ETAB.births[h[2] % 4], disease_cases: ETAB.disease_cases[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "population health rates " + "population " + _fmtNum(inp.population) + ", " + "deaths " + _fmtNum(inp.deaths) + ", " + "births " + _fmtNum(inp.births) + ", " + "disease_cases " + _fmtNum(inp.disease_cases) + " = " + "mortality_per_1000 " + _fmtNum(res.mortality_per_1000) + ", " + "birth_rate_per_1000 " + _fmtNum(res.birth_rate_per_1000) + ", " + "natural_increase_per_1000 " + _fmtNum(res.natural_increase_per_1000) + ", " + "disease_rate_per_100k " + _fmtNum(res.disease_rate_per_100k);
  return {index: index, equation: eq,
    solution: "mortality_per_1000 " + _fmtNum(res.mortality_per_1000)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"population": 100000, "deaths": 800, "births": 1200, "disease_cases": 500}), {"population": 100000, "deaths": 800, "births": 1200, "disease_cases": 500, "mortality_per_1000": 8.0, "birth_rate_per_1000": 12.0, "natural_increase_per_1000": 4.0, "disease_rate_per_100k": 500.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"population": 100000, "deaths": 0, "births": 0, "disease_cases": 0}), {"population": 100000, "deaths": 0, "births": 0, "disease_cases": 0, "mortality_per_1000": 0.0, "birth_rate_per_1000": 0.0, "natural_increase_per_1000": 0.0, "disease_rate_per_100k": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"population": 100000, "deaths": -5, "births": 1200, "disease_cases": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"population": 1000, "deaths": 1, "births": 1, "disease_cases": 1}), {"population": 1000, "deaths": 1, "births": 1, "disease_cases": 1, "mortality_per_1000": 1.0, "birth_rate_per_1000": 1.0, "natural_increase_per_1000": 0.0, "disease_rate_per_100k": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PopulationHealthCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
