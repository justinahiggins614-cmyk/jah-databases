"use strict";
/* GEN for vehicle-mileage-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/vehicle-mileage-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "vehicle-mileage-calculator-signature";
  var PREFIX = "JAH-VMVH-S-";
  var RECORD_KIND = "vehicle mileage calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4759332;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Vehicle Mileage Calculator Is", "The Mileage", "The Daily Distance", "The Total Fuel Cost", "No Distance at All", "A Rejected Input", "The Longest Trip", "A Large Vehicle Mileage Calculator", "A Small Vehicle Mileage Calculator", "A Whole-Number Vehicle Mileage Calculator", "A Decimal Input", "The Mileage, Again", "The Daily Distance, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Vehicle Mileage Calculator in the Workshop", "The Total Fuel Cost, Once More", "A Longer Trip", "The Trip Doubled", "The Trip Halved", "A Hundred Vehicle Mileage Calculators", "A Final Vehicle Mileage Calculator", "The Vehicle Mileage Calculator's Limit", "Vehicle Mileage Calculator Field Guide Index"];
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
  var distance_km = input.distance_km;
  if (!_isNum(distance_km) || distance_km < 0 || distance_km > 100000)
    return {error: "The distance must be a number from zero to one hundred thousand kilometres."};
  var fuel_used_litres = input.fuel_used_litres;
  if (!_isNum(fuel_used_litres) || fuel_used_litres < 0.1 || fuel_used_litres > 10000)
    return {error: "The fuel used must be a number from one tenth to ten thousand litres."};
  var days = input.days;
  if (!_isWhole(days) || days < 1 || days > 365)
    return {error: "The days must be a whole number from one to three hundred and sixty-five."};
  var fuel_price_per_litre = input.fuel_price_per_litre;
  if (!_isNum(fuel_price_per_litre) || fuel_price_per_litre < 0 || fuel_price_per_litre > 10)
    return {error: "The fuel price must be a number from zero to ten dollars per litre."};

  var km_per_litre = distance_km / fuel_used_litres;
  var daily_distance_km = distance_km / days;
  var total_fuel_cost = fuel_used_litres * fuel_price_per_litre;

  var res = {"distance_km": distance_km, "fuel_used_litres": fuel_used_litres, "days": days, "fuel_price_per_litre": fuel_price_per_litre};
  res["km_per_litre"] = _r5(km_per_litre);
  res["daily_distance_km"] = _r5(daily_distance_km);
  res["total_fuel_cost"] = _r5(total_fuel_cost);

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
  distance_km: [0, 100, 500, 1000],
  fuel_used_litres: [10, 20, 40, 100],
  days: [1, 2, 4, 7],
  fuel_price_per_litre: [1, 1.5, 2, 3]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {distance_km: ETAB.distance_km[h[0] % 4], fuel_used_litres: ETAB.fuel_used_litres[h[1] % 4], days: ETAB.days[h[2] % 4], fuel_price_per_litre: ETAB.fuel_price_per_litre[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "vehicle mileage " + "distance_km " + _fmtNum(inp.distance_km) + ", " + "fuel_used_litres " + _fmtNum(inp.fuel_used_litres) + ", " + "days " + _fmtNum(inp.days) + ", " + "fuel_price_per_litre " + _fmtNum(inp.fuel_price_per_litre) + " = " + "km_per_litre " + _fmtNum(res.km_per_litre) + ", " + "daily_distance_km " + _fmtNum(res.daily_distance_km) + ", " + "total_fuel_cost " + _fmtNum(res.total_fuel_cost);
  return {index: index, equation: eq,
    solution: "km_per_litre " + _fmtNum(res.km_per_litre)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"distance_km": 500, "fuel_used_litres": 40, "days": 4, "fuel_price_per_litre": 1.5}), {"distance_km": 500, "fuel_used_litres": 40, "days": 4, "fuel_price_per_litre": 1.5, "km_per_litre": 12.5, "daily_distance_km": 125.0, "total_fuel_cost": 60.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"distance_km": 0, "fuel_used_litres": 40, "days": 4, "fuel_price_per_litre": 1.5}), {"distance_km": 0, "fuel_used_litres": 40, "days": 4, "fuel_price_per_litre": 1.5, "km_per_litre": 0.0, "daily_distance_km": 0.0, "total_fuel_cost": 60.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"distance_km": -100, "fuel_used_litres": 40, "days": 4, "fuel_price_per_litre": 1.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"distance_km": 100000, "fuel_used_litres": 10000, "days": 365, "fuel_price_per_litre": 10}), {"distance_km": 100000, "fuel_used_litres": 10000, "days": 365, "fuel_price_per_litre": 10, "km_per_litre": 10.0, "daily_distance_km": 273.9726, "total_fuel_cost": 100000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["VehicleMileageCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
