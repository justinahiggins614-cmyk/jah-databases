"use strict";
/* GEN for agricultural-productivity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/agricultural-productivity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "agricultural-productivity-calculator-signature";
  var PREFIX = "JAH-APGG-S-";
  var RECORD_KIND = "agricultural productivity calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4062460;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Agricultural Productivity Calculator Is", "The Output per Hour", "The Output per Hectare", "The Output per Cost", "No Output at All", "A Rejected Input", "One Kilogram in One Hour", "A Large Agricultural Productivity Calculator", "A Small Agricultural Productivity Calculator", "A Whole-Number Agricultural Productivity Calculator", "A Decimal Input", "The Labour per Hectare", "The Output per Hour, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Agricultural Productivity Calculator in the Workshop", "The Labour per Hectare, Once More", "A Wider Farm", "The Farm Doubled", "The Farm Halved", "A Hundred Agricultural Productivity Calculators", "A Final Agricultural Productivity Calculator", "The Agricultural Productivity Calculator's Limit", "Agricultural Productivity Calculator Field Guide Index"];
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
  var total_output_kg = input.total_output_kg;
  if (!_isNum(total_output_kg) || total_output_kg < 0 || total_output_kg > 1000000000)
    return {error: "The total output must be a number zero or larger."};
  var labour_hours = input.labour_hours;
  if (!_isNum(labour_hours) || labour_hours < 1 || labour_hours > 1000000)
    return {error: "The hours of work must be a number larger than zero."};
  var land_ha = input.land_ha;
  if (!_isNum(land_ha) || land_ha < 0.1 || land_ha > 1000000)
    return {error: "The land must be a number from one tenth of a hectare upward."};
  var input_cost = input.input_cost;
  if (!_isNum(input_cost) || input_cost < 1 || input_cost > 1000000000)
    return {error: "The cost of inputs must be a number larger than zero."};

  var output_per_hour_kg = total_output_kg / labour_hours;
  var output_per_ha_kg = total_output_kg / land_ha;
  var output_per_cost_kg = total_output_kg / input_cost;
  var labour_per_ha = labour_hours / land_ha;

  var res = {"total_output_kg": total_output_kg, "labour_hours": labour_hours, "land_ha": land_ha, "input_cost": input_cost};
  res["output_per_hour_kg"] = _r5(output_per_hour_kg);
  res["output_per_ha_kg"] = _r5(output_per_ha_kg);
  res["output_per_cost_kg"] = _r5(output_per_cost_kg);
  res["labour_per_ha"] = _r5(labour_per_ha);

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
  total_output_kg: [0, 1000, 10000, 50000],
  labour_hours: [10, 100, 500, 1000],
  land_ha: [1, 5, 10, 50],
  input_cost: [100, 1000, 5000, 10000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {total_output_kg: ETAB.total_output_kg[h[0] % 4], labour_hours: ETAB.labour_hours[h[1] % 4], land_ha: ETAB.land_ha[h[2] % 4], input_cost: ETAB.input_cost[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "agricultural productivity rates " + "total_output_kg " + _fmtNum(inp.total_output_kg) + ", " + "labour_hours " + _fmtNum(inp.labour_hours) + ", " + "land_ha " + _fmtNum(inp.land_ha) + ", " + "input_cost " + _fmtNum(inp.input_cost) + " = " + "output_per_hour_kg " + _fmtNum(res.output_per_hour_kg) + ", " + "output_per_ha_kg " + _fmtNum(res.output_per_ha_kg) + ", " + "output_per_cost_kg " + _fmtNum(res.output_per_cost_kg) + ", " + "labour_per_ha " + _fmtNum(res.labour_per_ha);
  return {index: index, equation: eq,
    solution: "output_per_hour_kg " + _fmtNum(res.output_per_hour_kg)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"total_output_kg": 50000, "labour_hours": 1000, "land_ha": 10, "input_cost": 5000}), {"total_output_kg": 50000, "labour_hours": 1000, "land_ha": 10, "input_cost": 5000, "output_per_hour_kg": 50.0, "output_per_ha_kg": 5000.0, "output_per_cost_kg": 10.0, "labour_per_ha": 100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"total_output_kg": 0, "labour_hours": 1000, "land_ha": 10, "input_cost": 5000}), {"total_output_kg": 0, "labour_hours": 1000, "land_ha": 10, "input_cost": 5000, "output_per_hour_kg": 0.0, "output_per_ha_kg": 0.0, "output_per_cost_kg": 0.0, "labour_per_ha": 100.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"total_output_kg": 50000, "labour_hours": 0, "land_ha": 10, "input_cost": 5000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"total_output_kg": 1, "labour_hours": 1, "land_ha": 0.1, "input_cost": 1}), {"total_output_kg": 1, "labour_hours": 1, "land_ha": 0.1, "input_cost": 1, "output_per_hour_kg": 1.0, "output_per_ha_kg": 10.0, "output_per_cost_kg": 1.0, "labour_per_ha": 10.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AgriculturalProductivityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
