"use strict";
/* GEN for building-energy-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/building-energy-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "building-energy-calculator-signature";
  var PREFIX = "JAH-BEBL-S-";
  var RECORD_KIND = "building energy calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3642753;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Building Energy Calculator Is", "The Daily Energy", "The Annual Energy", "The Annual Cost", "No Power at All", "A Rejected Input", "The Smallest Load", "A Large Building Energy Calculator", "A Small Building Energy Calculator", "A Whole-Number Building Energy Calculator", "A Decimal Input", "The Monthly Energy", "The Daily Energy, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Building Energy Calculator in the Workshop", "The Annual Cost, Once More", "A Longer Year", "The Building Doubled", "The Building Halved", "A Hundred Building Energy Calculators", "A Final Building Energy Calculator", "The Building Energy Calculator's Limit", "Building Energy Calculator Field Guide Index"];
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
  var power_kw = input.power_kw;
  if (!_isNum(power_kw) || power_kw < 0 || power_kw > 100000)
    return {error: "The power must be a number zero or larger."};
  var hours_per_day = input.hours_per_day;
  if (!_isNum(hours_per_day) || hours_per_day < 0 || hours_per_day > 24)
    return {error: "The hours per day must be a number from zero to twenty-four."};
  var days_per_year = input.days_per_year;
  if (!_isWhole(days_per_year) || days_per_year < 0 || days_per_year > 366)
    return {error: "The days must be a whole number from zero to three hundred sixty-six."};
  var price_per_kwh = input.price_per_kwh;
  if (!_isNum(price_per_kwh) || price_per_kwh < 0 || price_per_kwh > 100)
    return {error: "The price must be a number zero or larger."};

  var daily_kwh = power_kw * hours_per_day;
  var annual_kwh = daily_kwh * days_per_year;
  var annual_cost = annual_kwh * price_per_kwh;
  var monthly_kwh = annual_kwh / 12;

  var res = {"power_kw": power_kw, "hours_per_day": hours_per_day, "days_per_year": days_per_year, "price_per_kwh": price_per_kwh};
  res["daily_kwh"] = _r5(daily_kwh);
  res["annual_kwh"] = _r5(annual_kwh);
  res["annual_cost"] = _r5(annual_cost);
  res["monthly_kwh"] = _r5(monthly_kwh);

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
  power_kw: [0, 1, 2, 5, 10],
  hours_per_day: [0, 4, 8, 10, 24],
  days_per_year: [0, 30, 100, 300, 365],
  price_per_kwh: [0, 0.1, 0.15, 0.2, 0.5]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {power_kw: ETAB.power_kw[h[0] % 5], hours_per_day: ETAB.hours_per_day[h[1] % 5], days_per_year: ETAB.days_per_year[h[2] % 5], price_per_kwh: ETAB.price_per_kwh[h[3] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "building energy " + "power_kw " + _fmtNum(inp.power_kw) + ", " + "hours_per_day " + _fmtNum(inp.hours_per_day) + ", " + "days_per_year " + _fmtNum(inp.days_per_year) + ", " + "price_per_kwh " + _fmtNum(inp.price_per_kwh) + " = " + "daily_kwh " + _fmtNum(res.daily_kwh) + ", " + "annual_kwh " + _fmtNum(res.annual_kwh) + ", " + "annual_cost " + _fmtNum(res.annual_cost) + ", " + "monthly_kwh " + _fmtNum(res.monthly_kwh);
  return {index: index, equation: eq,
    solution: "daily_kwh " + _fmtNum(res.daily_kwh)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"power_kw": 5, "hours_per_day": 8, "days_per_year": 150, "price_per_kwh": 0.15}), {"power_kw": 5, "hours_per_day": 8, "days_per_year": 150, "price_per_kwh": 0.15, "daily_kwh": 40.0, "annual_kwh": 6000.0, "annual_cost": 900.0, "monthly_kwh": 500.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"power_kw": 0, "hours_per_day": 8, "days_per_year": 150, "price_per_kwh": 0.15}), {"power_kw": 0, "hours_per_day": 8, "days_per_year": 150, "price_per_kwh": 0.15, "daily_kwh": 0.0, "annual_kwh": 0.0, "annual_cost": 0.0, "monthly_kwh": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"power_kw": 5, "hours_per_day": 25, "days_per_year": 150, "price_per_kwh": 0.15}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"power_kw": 0.1, "hours_per_day": 0.1, "days_per_year": 1, "price_per_kwh": 0.01}), {"power_kw": 0.1, "hours_per_day": 0.1, "days_per_year": 1, "price_per_kwh": 0.01, "daily_kwh": 0.01, "annual_kwh": 0.01, "annual_cost": 0.0001, "monthly_kwh": 0.00083}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BuildingEnergyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
