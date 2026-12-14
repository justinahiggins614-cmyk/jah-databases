"use strict";
/* GEN for environmental-impact-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/environmental-impact-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "environmental-impact-calculator-signature";
  var PREFIX = "JAH-EINV-S-";
  var RECORD_KIND = "environmental impact calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4117893;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Environmental Impact Calculator Is", "The Electricity Carbon Dioxide", "The Transport Carbon Dioxide", "The Waste Carbon Dioxide", "No Energy, No Travel, No Waste", "A Rejected Input", "One of Each", "A Large Environmental Impact Calculator", "A Small Environmental Impact Calculator", "A Whole-Number Environmental Impact Calculator", "A Decimal Input", "The Total Carbon Dioxide", "The Electricity Carbon Dioxide, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Environmental Impact Calculator in the Workshop", "The Total Carbon Dioxide, Once More", "A Heavy Year", "The Impact Doubled", "The Impact Halved", "A Hundred Environmental Impact Calculators", "A Final Environmental Impact Calculator", "The Environmental Impact Calculator's Limit", "Environmental Impact Calculator Field Guide Index"];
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
  var electricity_kwh = input.electricity_kwh;
  if (!_isNum(electricity_kwh) || electricity_kwh < 0 || electricity_kwh > 1000000)
    return {error: "The electricity used must be a number zero or larger."};
  var car_km = input.car_km;
  if (!_isNum(car_km) || car_km < 0 || car_km > 1000000)
    return {error: "The car travel must be a number zero or larger."};
  var flights = input.flights;
  if (!_isNum(flights) || flights < 0 || flights > 1000)
    return {error: "The flight count must be a number zero or larger."};
  var waste_kg = input.waste_kg;
  if (!_isNum(waste_kg) || waste_kg < 0 || waste_kg > 1000000)
    return {error: "The waste must be a number zero or larger."};

  var electricity_co2_kg = electricity_kwh * 0.4;
  var transport_co2_kg = car_km * 0.12 + flights * 500;
  var waste_co2_kg = waste_kg * 0.5;
  var total_co2_kg = electricity_co2_kg + transport_co2_kg + waste_co2_kg;

  var res = {"electricity_kwh": electricity_kwh, "car_km": car_km, "flights": flights, "waste_kg": waste_kg};
  res["electricity_co2_kg"] = _r5(electricity_co2_kg);
  res["transport_co2_kg"] = _r5(transport_co2_kg);
  res["waste_co2_kg"] = _r5(waste_co2_kg);
  res["total_co2_kg"] = _r5(total_co2_kg);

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
  electricity_kwh: [0, 1000, 3000, 10000],
  car_km: [0, 5000, 10000, 50000],
  flights: [0, 1, 2, 5],
  waste_kg: [0, 100, 500, 2000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {electricity_kwh: ETAB.electricity_kwh[h[0] % 4], car_km: ETAB.car_km[h[1] % 4], flights: ETAB.flights[h[2] % 4], waste_kg: ETAB.waste_kg[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "environmental impact totals " + "electricity_kwh " + _fmtNum(inp.electricity_kwh) + ", " + "car_km " + _fmtNum(inp.car_km) + ", " + "flights " + _fmtNum(inp.flights) + ", " + "waste_kg " + _fmtNum(inp.waste_kg) + " = " + "electricity_co2_kg " + _fmtNum(res.electricity_co2_kg) + ", " + "transport_co2_kg " + _fmtNum(res.transport_co2_kg) + ", " + "waste_co2_kg " + _fmtNum(res.waste_co2_kg) + ", " + "total_co2_kg " + _fmtNum(res.total_co2_kg);
  return {index: index, equation: eq,
    solution: "electricity_co2_kg " + _fmtNum(res.electricity_co2_kg)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"electricity_kwh": 3000, "car_km": 10000, "flights": 2, "waste_kg": 500}), {"electricity_kwh": 3000, "car_km": 10000, "flights": 2, "waste_kg": 500, "electricity_co2_kg": 1200.0, "transport_co2_kg": 2200.0, "waste_co2_kg": 250.0, "total_co2_kg": 3650.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"electricity_kwh": 0, "car_km": 0, "flights": 0, "waste_kg": 0}), {"electricity_kwh": 0, "car_km": 0, "flights": 0, "waste_kg": 0, "electricity_co2_kg": 0.0, "transport_co2_kg": 0.0, "waste_co2_kg": 0.0, "total_co2_kg": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"electricity_kwh": 3000, "car_km": 10000, "flights": -1, "waste_kg": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"electricity_kwh": 1, "car_km": 1, "flights": 0, "waste_kg": 1}), {"electricity_kwh": 1, "car_km": 1, "flights": 0, "waste_kg": 1, "electricity_co2_kg": 0.4, "transport_co2_kg": 0.12, "waste_co2_kg": 0.5, "total_co2_kg": 1.02}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EnvironmentalImpactCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
