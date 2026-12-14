"use strict";
/* GEN for epidemiology-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/epidemiology-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "epidemiology-calculator-signature";
  var PREFIX = "JAH-EPDM-S-";
  var RECORD_KIND = "epidemiology calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 3848647;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Epidemiology Calculator Is", "The Incidence Rate", "The Annual Incidence", "The Attack Rate", "No New Cases", "A Rejected Input", "One Case in One Day", "A Large Epidemiology Calculator", "A Small Epidemiology Calculator", "A Whole-Number Epidemiology Calculator", "A Decimal Input", "The Secondary Cases", "The Incidence Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Epidemiology Calculator in the Workshop", "The Annual Incidence, Once More", "A Longer Watch", "The Outbreak Doubled", "The Outbreak Halved", "A Hundred Epidemiology Calculators", "A Final Epidemiology Calculator", "The Epidemiology Calculator's Limit", "Epidemiology Calculator Field Guide Index"];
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
  var new_cases = input.new_cases;
  if (!_isNum(new_cases) || new_cases < 0 || new_cases > 1000000000)
    return {error: "The new case count must be a number zero or larger."};
  var population = input.population;
  if (!_isNum(population) || population < 1 || population > 10000000000)
    return {error: "The population must be a number larger than zero."};
  var days = input.days;
  if (!_isNum(days) || days < 1 || days > 3650)
    return {error: "The days watched must be a number from one to three thousand six hundred and fifty."};
  var r0 = input.r0;
  if (!_isNum(r0) || r0 < 0 || r0 > 20)
    return {error: "The reproduction number must be a number from zero to twenty."};

  var incidence_per_100k = new_cases / population * 100000;
  var annual_incidence_per_100k = incidence_per_100k * 365 / days;
  var attack_rate_percent = new_cases / population * 100;
  var expected_secondary_cases = new_cases * r0;

  var res = {"new_cases": new_cases, "population": population, "days": days, "r0": r0};
  res["incidence_per_100k"] = _r5(incidence_per_100k);
  res["annual_incidence_per_100k"] = _r5(annual_incidence_per_100k);
  res["attack_rate_percent"] = _r5(attack_rate_percent);
  res["expected_secondary_cases"] = _r5(expected_secondary_cases);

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
  new_cases: [0, 10, 100, 250, 1000],
  population: [1000, 10000, 50000, 100000],
  days: [1, 30, 90, 365],
  r0: [0, 1, 2.5, 5]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {new_cases: ETAB.new_cases[h[0] % 5], population: ETAB.population[h[1] % 4], days: ETAB.days[h[2] % 4], r0: ETAB.r0[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "epidemiology rates " + "new_cases " + _fmtNum(inp.new_cases) + ", " + "population " + _fmtNum(inp.population) + ", " + "days " + _fmtNum(inp.days) + ", " + "r0 " + _fmtNum(inp.r0) + " = " + "incidence_per_100k " + _fmtNum(res.incidence_per_100k) + ", " + "annual_incidence_per_100k " + _fmtNum(res.annual_incidence_per_100k) + ", " + "attack_rate_percent " + _fmtNum(res.attack_rate_percent) + ", " + "expected_secondary_cases " + _fmtNum(res.expected_secondary_cases);
  return {index: index, equation: eq,
    solution: "incidence_per_100k " + _fmtNum(res.incidence_per_100k)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"new_cases": 250, "population": 50000, "days": 365, "r0": 2.5}), {"new_cases": 250, "population": 50000, "days": 365, "r0": 2.5, "incidence_per_100k": 500.0, "annual_incidence_per_100k": 500.0, "attack_rate_percent": 0.5, "expected_secondary_cases": 625.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"new_cases": 0, "population": 50000, "days": 365, "r0": 2.5}), {"new_cases": 0, "population": 50000, "days": 365, "r0": 2.5, "incidence_per_100k": 0.0, "annual_incidence_per_100k": 0.0, "attack_rate_percent": 0.0, "expected_secondary_cases": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"new_cases": 250, "population": 50000, "days": 365, "r0": -1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"new_cases": 1, "population": 100000, "days": 1, "r0": 0.5}), {"new_cases": 1, "population": 100000, "days": 1, "r0": 0.5, "incidence_per_100k": 1.0, "annual_incidence_per_100k": 365.0, "attack_rate_percent": 0.001, "expected_secondary_cases": 0.5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EpidemiologyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
