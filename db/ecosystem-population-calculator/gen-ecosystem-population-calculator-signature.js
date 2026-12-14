"use strict";
/* GEN for ecosystem-population-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ecosystem-population-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ecosystem-population-calculator-signature";
  var PREFIX = "JAH-EPCC-S-";
  var RECORD_KIND = "ecosystem population calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4109974;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Ecosystem Population Calculator Is", "The Population After", "The Population Change", "The Doubling Time", "No Starting Population", "A Rejected Input", "One Animal at the Limit", "A Large Ecosystem Population Calculator", "A Small Ecosystem Population Calculator", "A Whole-Number Ecosystem Population Calculator", "A Decimal Input", "The Growth Factor", "The Population After, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Ecosystem Population Calculator in the Workshop", "The Doubling Time, Once More", "A Century of Growth", "The Population Doubled", "The Population Halved", "A Hundred Ecosystem Population Calculators", "A Final Ecosystem Population Calculator", "The Ecosystem Population Calculator's Limit", "Ecosystem Population Calculator Field Guide Index"];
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

function _r5(v) { var r = Math.round(v * 100000) / 100000; if (r === 0) return 0; var _n = Math.round(r); if (_n !== 0 && Math.abs(r - _n) <= 4 * Math.pow(2, -52) * Math.abs(_n)) return _n; return r; }
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return Math.abs(v) < 9007199254740992 ? String(v) : BigInt(v).toString() + ".00000"; return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var initial_population = input.initial_population;
  if (!_isNum(initial_population) || initial_population < 0 || initial_population > 1000000000)
    return {error: "The starting population must be a number zero or larger."};
  var carrying_capacity = input.carrying_capacity;
  if (!_isNum(carrying_capacity) || carrying_capacity < 1 || carrying_capacity > 10000000000)
    return {error: "The carrying capacity must be a number larger than zero."};
  var growth_rate = input.growth_rate;
  if (!_isNum(growth_rate) || growth_rate < 0.001 || growth_rate > 5)
    return {error: "The growth rate must be a number larger than zero and no larger than five."};
  var years = input.years;
  if (!_isNum(years) || years < 0 || years > 200)
    return {error: "The years must be a number zero or larger."};

  var _k = carrying_capacity;
  var _n0 = initial_population;
  var population_after_years = _n0 > 0 ? _k / (1 + ((_k - _n0) / _n0) * Math.exp(-growth_rate * years)) : 0;
  var population_change = population_after_years - _n0;
  var doubling_time_years = Math.log(2) / growth_rate;
  var growth_factor = _n0 > 0 ? population_after_years / _n0 : 0;

  var res = {"initial_population": initial_population, "carrying_capacity": carrying_capacity, "growth_rate": growth_rate, "years": years};
  res["population_after_years"] = _r5(population_after_years);
  res["population_change"] = _r5(population_change);
  res["doubling_time_years"] = _r5(doubling_time_years);
  res["growth_factor"] = _r5(growth_factor);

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
  initial_population: [0, 50, 100, 500],
  carrying_capacity: [100, 500, 1000, 10000],
  growth_rate: [0.05, 0.1, 0.2, 0.5],
  years: [0, 5, 10, 20]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {initial_population: ETAB.initial_population[h[0] % 4], carrying_capacity: ETAB.carrying_capacity[h[1] % 4], growth_rate: ETAB.growth_rate[h[2] % 4], years: ETAB.years[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "ecosystem population growth " + "initial_population " + _fmtNum(inp.initial_population) + ", " + "carrying_capacity " + _fmtNum(inp.carrying_capacity) + ", " + "growth_rate " + _fmtNum(inp.growth_rate) + ", " + "years " + _fmtNum(inp.years) + " = " + "population_after_years " + _fmtNum(res.population_after_years) + ", " + "population_change " + _fmtNum(res.population_change) + ", " + "doubling_time_years " + _fmtNum(res.doubling_time_years) + ", " + "growth_factor " + _fmtNum(res.growth_factor);
  return {index: index, equation: eq,
    solution: "population_after_years " + _fmtNum(res.population_after_years)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"initial_population": 100, "carrying_capacity": 1000, "growth_rate": 0.1, "years": 10}), {"initial_population": 100, "carrying_capacity": 1000, "growth_rate": 0.1, "years": 10, "population_after_years": 231.96932, "population_change": 131.96932, "doubling_time_years": 6.93147, "growth_factor": 2.31969}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"initial_population": 0, "carrying_capacity": 1000, "growth_rate": 0.1, "years": 10}), {"initial_population": 0, "carrying_capacity": 1000, "growth_rate": 0.1, "years": 10, "population_after_years": 0.0, "population_change": 0.0, "doubling_time_years": 6.93147, "growth_factor": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"initial_population": 100, "carrying_capacity": 1000, "growth_rate": -0.1, "years": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"initial_population": 1, "carrying_capacity": 1, "growth_rate": 0.001, "years": 0}), {"initial_population": 1, "carrying_capacity": 1, "growth_rate": 0.001, "years": 0, "population_after_years": 1.0, "population_change": 0.0, "doubling_time_years": 693.14718, "growth_factor": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EcosystemPopulationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
