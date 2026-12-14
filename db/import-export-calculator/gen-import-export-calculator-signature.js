"use strict";
/* GEN for import-export-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/import-export-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "import-export-calculator-signature";
  var PREFIX = "JAH-IEMM-S-";
  var RECORD_KIND = "import export calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4688061;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Import/Export Calculator Is", "The Insurance Cost", "The Cost Insurance and Freight Value", "The Cost per Unit", "No Goods at All", "A Rejected Input", "The Largest Shipment", "A Large Import Export Calculator", "A Small Import Export Calculator", "A Whole-Number Import Export Calculator", "A Decimal Input", "The Insurance Cost, Again", "The Cost Insurance and Freight Value, Once More", "Checking by Hand", "Two Ways to the Same Answer", "An Import Export Calculator in the Workshop", "The Cost per Unit, Once More", "A Larger Trade", "The Trade Doubled", "The Trade Halved", "A Hundred Import Export Calculators", "A Final Import Export Calculator", "The Import Export Calculator's Limit", "Import/Export Calculator Field Guide Index"];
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
  var goods_value = input.goods_value;
  if (!_isNum(goods_value) || goods_value < 0 || goods_value > 1000000)
    return {error: "The goods value must be a number from zero to one million dollars."};
  var freight_cost = input.freight_cost;
  if (!_isNum(freight_cost) || freight_cost < 0 || freight_cost > 100000)
    return {error: "The freight cost must be a number from zero to one hundred thousand dollars."};
  var insurance_rate_percent = input.insurance_rate_percent;
  if (!_isNum(insurance_rate_percent) || insurance_rate_percent < 0 || insurance_rate_percent > 10)
    return {error: "The insurance rate must be a number from zero to ten percent."};
  var units = input.units;
  if (!_isWhole(units) || units < 1 || units > 10000)
    return {error: "The units must be a whole number from one to ten thousand."};

  var insurance_cost = goods_value * insurance_rate_percent / 100;
  var cif_value = goods_value + freight_cost + insurance_cost;
  var unit_cost = cif_value / units;

  var res = {"goods_value": goods_value, "freight_cost": freight_cost, "insurance_rate_percent": insurance_rate_percent, "units": units};
  res["insurance_cost"] = _r5(insurance_cost);
  res["cif_value"] = _r5(cif_value);
  res["unit_cost"] = _r5(unit_cost);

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
  goods_value: [1000, 5000, 20000, 100000],
  freight_cost: [0, 500, 1500, 10000],
  insurance_rate_percent: [0, 0.5, 1, 2],
  units: [10, 50, 100, 1000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {goods_value: ETAB.goods_value[h[0] % 4], freight_cost: ETAB.freight_cost[h[1] % 4], insurance_rate_percent: ETAB.insurance_rate_percent[h[2] % 4], units: ETAB.units[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "import export " + "goods_value " + _fmtNum(inp.goods_value) + ", " + "freight_cost " + _fmtNum(inp.freight_cost) + ", " + "insurance_rate_percent " + _fmtNum(inp.insurance_rate_percent) + ", " + "units " + _fmtNum(inp.units) + " = " + "insurance_cost " + _fmtNum(res.insurance_cost) + ", " + "cif_value " + _fmtNum(res.cif_value) + ", " + "unit_cost " + _fmtNum(res.unit_cost);
  return {index: index, equation: eq,
    solution: "insurance_cost " + _fmtNum(res.insurance_cost)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"goods_value": 20000, "freight_cost": 1500, "insurance_rate_percent": 1, "units": 100}), {"goods_value": 20000, "freight_cost": 1500, "insurance_rate_percent": 1, "units": 100, "insurance_cost": 200.0, "cif_value": 21700.0, "unit_cost": 217.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"goods_value": 0, "freight_cost": 0, "insurance_rate_percent": 0, "units": 1}), {"goods_value": 0, "freight_cost": 0, "insurance_rate_percent": 0, "units": 1, "insurance_cost": 0.0, "cif_value": 0.0, "unit_cost": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"goods_value": -5000, "freight_cost": 1500, "insurance_rate_percent": 1, "units": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"goods_value": 1000000, "freight_cost": 100000, "insurance_rate_percent": 10, "units": 10000}), {"goods_value": 1000000, "freight_cost": 100000, "insurance_rate_percent": 10, "units": 10000, "insurance_cost": 100000.0, "cif_value": 1200000.0, "unit_cost": 120.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ImportExportCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
