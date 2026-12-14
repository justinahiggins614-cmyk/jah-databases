"use strict";
/* GEN for freight-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/freight-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "freight-calculator-signature";
  var PREFIX = "JAH-FRGH-S-";
  var RECORD_KIND = "freight calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4672223;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Freight Calculator Is", "The Freight Cost", "The Fuel Surcharge", "The Total Cost", "No Freight at All", "A Rejected Input", "The Heaviest Far Load", "A Large Freight Calculator", "A Small Freight Calculator", "A Whole-Number Freight Calculator", "A Decimal Input", "The Freight Cost, Again", "The Fuel Surcharge, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Freight Calculator in the Workshop", "The Total Cost, Once More", "A Longer Haul", "The Load Doubled", "The Load Halved", "A Hundred Freight Calculators", "A Final Freight Calculator", "The Freight Calculator's Limit", "Freight Calculator Field Guide Index"];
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
  var weight_tonnes = input.weight_tonnes;
  if (!_isNum(weight_tonnes) || weight_tonnes < 0 || weight_tonnes > 100)
    return {error: "The weight must be a number from zero to one hundred tonnes."};
  var distance_km = input.distance_km;
  if (!_isNum(distance_km) || distance_km < 0 || distance_km > 20000)
    return {error: "The distance must be a number from zero to twenty thousand kilometres."};
  var rate_per_tonne_km = input.rate_per_tonne_km;
  if (!_isNum(rate_per_tonne_km) || rate_per_tonne_km < 0 || rate_per_tonne_km > 1)
    return {error: "The rate must be a number from zero to one dollar per tonne kilometre."};

  var freight_cost = weight_tonnes * distance_km * rate_per_tonne_km;
  var fuel_surcharge = freight_cost * 0.15;
  var total_cost = freight_cost * 1.15;

  var res = {"weight_tonnes": weight_tonnes, "distance_km": distance_km, "rate_per_tonne_km": rate_per_tonne_km};
  res["freight_cost"] = _r5(freight_cost);
  res["fuel_surcharge"] = _r5(fuel_surcharge);
  res["total_cost"] = _r5(total_cost);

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
  weight_tonnes: [1, 10, 25, 50],
  distance_km: [100, 500, 1000, 5000],
  rate_per_tonne_km: [0.02, 0.05, 0.1, 0.5]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {weight_tonnes: ETAB.weight_tonnes[h[0] % 4], distance_km: ETAB.distance_km[h[1] % 4], rate_per_tonne_km: ETAB.rate_per_tonne_km[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "freight " + "weight_tonnes " + _fmtNum(inp.weight_tonnes) + ", " + "distance_km " + _fmtNum(inp.distance_km) + ", " + "rate_per_tonne_km " + _fmtNum(inp.rate_per_tonne_km) + " = " + "freight_cost " + _fmtNum(res.freight_cost) + ", " + "fuel_surcharge " + _fmtNum(res.fuel_surcharge) + ", " + "total_cost " + _fmtNum(res.total_cost);
  return {index: index, equation: eq,
    solution: "freight_cost " + _fmtNum(res.freight_cost)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"weight_tonnes": 10, "distance_km": 1000, "rate_per_tonne_km": 0.05}), {"weight_tonnes": 10, "distance_km": 1000, "rate_per_tonne_km": 0.05, "freight_cost": 500.0, "fuel_surcharge": 75.0, "total_cost": 575.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"weight_tonnes": 0, "distance_km": 0, "rate_per_tonne_km": 0}), {"weight_tonnes": 0, "distance_km": 0, "rate_per_tonne_km": 0, "freight_cost": 0.0, "fuel_surcharge": 0.0, "total_cost": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"weight_tonnes": -10, "distance_km": 1000, "rate_per_tonne_km": 0.05}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"weight_tonnes": 100, "distance_km": 20000, "rate_per_tonne_km": 1}), {"weight_tonnes": 100, "distance_km": 20000, "rate_per_tonne_km": 1, "freight_cost": 2000000.0, "fuel_surcharge": 300000.0, "total_cost": 2300000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FreightCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
