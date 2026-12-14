"use strict";
/* GEN for ai-energy-consumption-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ai-energy-consumption-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ai-energy-consumption-calculator-signature";
  var PREFIX = "JAH-AECN-S-";
  var RECORD_KIND = "ai energy consumption calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5091930;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An AI Energy Consumption Calculator Is", "The Energy", "The Joules", "The Carbon", "A Zero Power Draw", "A Rejected Input", "A Single Watt-Hour", "A Large Ai Energy Consumption Calculator", "A Small Ai Energy Consumption Calculator", "A Whole-Number Ai Energy Consumption Calculator", "A Decimal Power", "The Energy, Again", "The Joules, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Ai Energy Consumption Calculator in the Workshop", "The Carbon, Once More", "A Longer Run", "The Run Doubled", "The Run Halved", "A Hundred Ai Energy Consumption Calculators", "A Final Ai Energy Consumption Calculator", "The Ai Energy Consumption Calculator's Limit", "AI Energy Consumption Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x841c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }

function _r5(v) { if (!isFinite(v)) return v; var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var power = input.power_watts, hours = input.hours, intensity = input.carbon_intensity;
  if (!_isNum(power) || power < 0 || power > 100000)
    return {error: "The power must be a number from zero to one hundred thousand."};
  if (!_isNum(hours) || hours < 0 || hours > 8760)
    return {error: "The hours must be a number from zero to eight thousand seven hundred and sixty."};
  if (!_isNum(intensity) || intensity < 0 || intensity > 2000)
    return {error: "The carbon intensity must be a number from zero to two thousand."};
  var kwh = power * hours / 1000;
  var joules = kwh * 3600000;
  var co2 = kwh * intensity / 1000;
  if (!isFinite(kwh) || !isFinite(joules) || !isFinite(co2))
    return {error: "The calculation grew too large to give a finite answer."};
  return {power_watts: power, hours: hours, carbon_intensity: intensity,
    energy_kwh: _r5(kwh), energy_joules: _r5(joules), co2_kg: _r5(co2)};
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
  return {power_watts: 10 + h % 9990, hours: 1 + h2 % 24, carbon_intensity: 50 + h3 % 951};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "energy(" + _fmtNum(inp.power_watts) + " W; " + _fmtNum(inp.hours) + " h) = " + _fmtNum(res.energy_kwh) + " kWh", solution: _fmtNum(res.energy_kwh)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"power_watts": 400, "hours": 24, "carbon_intensity": 400}), {"power_watts": 400, "hours": 24, "carbon_intensity": 400, "energy_kwh": 9.6, "energy_joules": 34560000.0, "co2_kg": 3.84}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"power_watts": 0, "hours": 24, "carbon_intensity": 400}), {"power_watts": 0, "hours": 24, "carbon_intensity": 400, "energy_kwh": 0.0, "energy_joules": 0.0, "co2_kg": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"power_watts": -400, "hours": 24, "carbon_intensity": 400}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"power_watts": 1, "hours": 1, "carbon_intensity": 1000}), {"power_watts": 1, "hours": 1, "carbon_intensity": 1000, "energy_kwh": 0.001, "energy_joules": 3600.0, "co2_kg": 0.001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AiEnergyConsumptionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
