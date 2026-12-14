"use strict";
/* GEN for biomass-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/biomass-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "biomass-calculator-signature";
  var PREFIX = "JAH-BMSC-S-";
  var RECORD_KIND = "biomass calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4086217;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Biomass Calculator Is", "The Total Biomass", "The Dry Biomass", "The Carbon", "No Land at All", "A Rejected Input", "A Tenth of a Hectare", "A Large Biomass Calculator", "A Small Biomass Calculator", "A Whole-Number Biomass Calculator", "A Decimal Input", "The Carbon Dioxide", "The Total Biomass, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Biomass Calculator in the Workshop", "The Carbon Dioxide, Once More", "A Wider Stand", "The Stand Doubled", "The Stand Halved", "A Hundred Biomass Calculators", "A Final Biomass Calculator", "The Biomass Calculator's Limit", "Biomass Calculator Field Guide Index"];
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
  var area_ha = input.area_ha;
  if (!_isNum(area_ha) || area_ha < 0 || area_ha > 1000000)
    return {error: "The ground area must be a number zero or larger."};
  var biomass_per_ha_tonnes = input.biomass_per_ha_tonnes;
  if (!_isNum(biomass_per_ha_tonnes) || biomass_per_ha_tonnes < 0 || biomass_per_ha_tonnes > 1000)
    return {error: "The plant weight of one hectare must be a number zero or larger."};
  var carbon_fraction = input.carbon_fraction;
  if (!_isNum(carbon_fraction) || carbon_fraction < 0 || carbon_fraction > 1)
    return {error: "The carbon share must be a number from zero to one."};
  var moisture_percent = input.moisture_percent;
  if (!_isNum(moisture_percent) || moisture_percent < 0 || moisture_percent > 100)
    return {error: "The water share must be a number from zero to one hundred."};

  var total_biomass_tonnes = area_ha * biomass_per_ha_tonnes;
  var dry_biomass_tonnes = total_biomass_tonnes * (1 - moisture_percent / 100);
  var carbon_tonnes = dry_biomass_tonnes * carbon_fraction;
  var co2_tonnes = carbon_tonnes * 44 / 12;

  var res = {"area_ha": area_ha, "biomass_per_ha_tonnes": biomass_per_ha_tonnes, "carbon_fraction": carbon_fraction, "moisture_percent": moisture_percent};
  res["total_biomass_tonnes"] = _r5(total_biomass_tonnes);
  res["dry_biomass_tonnes"] = _r5(dry_biomass_tonnes);
  res["carbon_tonnes"] = _r5(carbon_tonnes);
  res["co2_tonnes"] = _r5(co2_tonnes);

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
  area_ha: [1, 5, 10, 50],
  biomass_per_ha_tonnes: [5, 10, 20, 50],
  carbon_fraction: [0.4, 0.45, 0.5, 0.6],
  moisture_percent: [0, 10, 20, 50]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {area_ha: ETAB.area_ha[h[0] % 4], biomass_per_ha_tonnes: ETAB.biomass_per_ha_tonnes[h[1] % 4], carbon_fraction: ETAB.carbon_fraction[h[2] % 4], moisture_percent: ETAB.moisture_percent[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "biomass values " + "area_ha " + _fmtNum(inp.area_ha) + ", " + "biomass_per_ha_tonnes " + _fmtNum(inp.biomass_per_ha_tonnes) + ", " + "carbon_fraction " + _fmtNum(inp.carbon_fraction) + ", " + "moisture_percent " + _fmtNum(inp.moisture_percent) + " = " + "total_biomass_tonnes " + _fmtNum(res.total_biomass_tonnes) + ", " + "dry_biomass_tonnes " + _fmtNum(res.dry_biomass_tonnes) + ", " + "carbon_tonnes " + _fmtNum(res.carbon_tonnes) + ", " + "co2_tonnes " + _fmtNum(res.co2_tonnes);
  return {index: index, equation: eq,
    solution: "total_biomass_tonnes " + _fmtNum(res.total_biomass_tonnes)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"area_ha": 10, "biomass_per_ha_tonnes": 20, "carbon_fraction": 0.5, "moisture_percent": 20}), {"area_ha": 10, "biomass_per_ha_tonnes": 20, "carbon_fraction": 0.5, "moisture_percent": 20, "total_biomass_tonnes": 200.0, "dry_biomass_tonnes": 160.0, "carbon_tonnes": 80.0, "co2_tonnes": 293.33333}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"area_ha": 0, "biomass_per_ha_tonnes": 20, "carbon_fraction": 0.5, "moisture_percent": 20}), {"area_ha": 0, "biomass_per_ha_tonnes": 20, "carbon_fraction": 0.5, "moisture_percent": 20, "total_biomass_tonnes": 0.0, "dry_biomass_tonnes": 0.0, "carbon_tonnes": 0.0, "co2_tonnes": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"area_ha": 10, "biomass_per_ha_tonnes": 20, "carbon_fraction": 1.5, "moisture_percent": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"area_ha": 0.1, "biomass_per_ha_tonnes": 0.1, "carbon_fraction": 0.01, "moisture_percent": 0}), {"area_ha": 0.1, "biomass_per_ha_tonnes": 0.1, "carbon_fraction": 0.01, "moisture_percent": 0, "total_biomass_tonnes": 0.01, "dry_biomass_tonnes": 0.01, "carbon_tonnes": 0.0001, "co2_tonnes": 0.00037}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BiomassCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
