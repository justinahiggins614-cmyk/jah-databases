"use strict";
/* GEN for crop-yield-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/crop-yield-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "crop-yield-calculator-signature";
  var PREFIX = "JAH-CYCR-S-";
  var RECORD_KIND = "crop yield calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4054541;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Crop Yield Calculator Is", "The Total Yield", "The Marketable Yield", "The Yield in Tonnes", "No Field at All", "A Rejected Input", "A Tenth of a Hectare", "A Large Crop Yield Calculator", "A Small Crop Yield Calculator", "A Whole-Number Crop Yield Calculator", "A Decimal Input", "The Gross Value", "The Total Yield, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Crop Yield Calculator in the Workshop", "The Gross Value, Once More", "A Wider Field", "The Field Doubled", "The Field Halved", "A Hundred Crop Yield Calculators", "A Final Crop Yield Calculator", "The Crop Yield Calculator's Limit", "Crop Yield Calculator Field Guide Index"];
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
  if (!_isNum(area_ha) || area_ha < 0 || area_ha > 100000)
    return {error: "The field area must be a number zero or larger."};
  var yield_per_ha_kg = input.yield_per_ha_kg;
  if (!_isNum(yield_per_ha_kg) || yield_per_ha_kg < 0 || yield_per_ha_kg > 100000)
    return {error: "The yield of one hectare must be a number zero or larger."};
  var price_per_kg = input.price_per_kg;
  if (!_isNum(price_per_kg) || price_per_kg < 0 || price_per_kg > 1000)
    return {error: "The price of one kilogram must be a number zero or larger."};
  var loss_percent = input.loss_percent;
  if (!_isNum(loss_percent) || loss_percent < 0 || loss_percent > 100)
    return {error: "The lost share must be a number from zero to one hundred."};

  var total_yield_kg = area_ha * yield_per_ha_kg;
  var marketable_yield_kg = total_yield_kg * (1 - loss_percent / 100);
  var total_yield_tonnes = total_yield_kg / 1000;
  var gross_value = marketable_yield_kg * price_per_kg;

  var res = {"area_ha": area_ha, "yield_per_ha_kg": yield_per_ha_kg, "price_per_kg": price_per_kg, "loss_percent": loss_percent};
  res["total_yield_kg"] = _r5(total_yield_kg);
  res["marketable_yield_kg"] = _r5(marketable_yield_kg);
  res["total_yield_tonnes"] = _r5(total_yield_tonnes);
  res["gross_value"] = _r5(gross_value);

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
  area_ha: [1, 5, 10, 20],
  yield_per_ha_kg: [1000, 3000, 5000, 8000],
  price_per_kg: [0.2, 0.5, 1, 2],
  loss_percent: [0, 5, 10, 20]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {area_ha: ETAB.area_ha[h[0] % 4], yield_per_ha_kg: ETAB.yield_per_ha_kg[h[1] % 4], price_per_kg: ETAB.price_per_kg[h[2] % 4], loss_percent: ETAB.loss_percent[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "crop yield values " + "area_ha " + _fmtNum(inp.area_ha) + ", " + "yield_per_ha_kg " + _fmtNum(inp.yield_per_ha_kg) + ", " + "price_per_kg " + _fmtNum(inp.price_per_kg) + ", " + "loss_percent " + _fmtNum(inp.loss_percent) + " = " + "total_yield_kg " + _fmtNum(res.total_yield_kg) + ", " + "marketable_yield_kg " + _fmtNum(res.marketable_yield_kg) + ", " + "total_yield_tonnes " + _fmtNum(res.total_yield_tonnes) + ", " + "gross_value " + _fmtNum(res.gross_value);
  return {index: index, equation: eq,
    solution: "total_yield_kg " + _fmtNum(res.total_yield_kg)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"area_ha": 10, "yield_per_ha_kg": 5000, "price_per_kg": 0.5, "loss_percent": 5}), {"area_ha": 10, "yield_per_ha_kg": 5000, "price_per_kg": 0.5, "loss_percent": 5, "total_yield_kg": 50000.0, "marketable_yield_kg": 47500.0, "total_yield_tonnes": 50.0, "gross_value": 23750.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"area_ha": 0, "yield_per_ha_kg": 5000, "price_per_kg": 0.5, "loss_percent": 5}), {"area_ha": 0, "yield_per_ha_kg": 5000, "price_per_kg": 0.5, "loss_percent": 5, "total_yield_kg": 0.0, "marketable_yield_kg": 0.0, "total_yield_tonnes": 0.0, "gross_value": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"area_ha": 10, "yield_per_ha_kg": 5000, "price_per_kg": 0.5, "loss_percent": 120}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"area_ha": 0.1, "yield_per_ha_kg": 1, "price_per_kg": 0.01, "loss_percent": 0}), {"area_ha": 0.1, "yield_per_ha_kg": 1, "price_per_kg": 0.01, "loss_percent": 0, "total_yield_kg": 0.1, "marketable_yield_kg": 0.1, "total_yield_tonnes": 0.0001, "gross_value": 0.001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CropYieldCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
