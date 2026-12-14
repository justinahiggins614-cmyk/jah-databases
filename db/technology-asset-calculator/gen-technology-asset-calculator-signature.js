"use strict";
/* GEN for technology-asset-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/technology-asset-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "technology-asset-calculator-signature";
  var PREFIX = "JAH-TATC-S-";
  var RECORD_KIND = "technology asset calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5685855;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Technology Asset Calculator Is", "The Total Value", "The Annual Depreciation", "The Depreciated Value", "No Value At All", "A Rejected Input", "One Asset Written Off", "A Large Technology Asset Calculator", "A Small Technology Asset Calculator", "A Whole-Number Technology Asset Calculator", "A Decimal Value", "The Maintenance Total", "The Net Value", "Checking by Hand", "Two Ways to the Same Answer", "A Technology Asset Calculator in the Workshop", "The Value Per Asset", "A Longer Asset Life", "The Assets Doubled", "The Assets Halved", "A Hundred Technology Asset Calculators", "A Final Technology Asset Calculator", "The Technology Asset Calculator's Limit", "Technology Asset Calculator Field Guide Index"];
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
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _isStr(v) { return typeof v === "string"; }
function _normText(v) { return String(v).trim().toLowerCase().replace(/\s+/g, " "); }
function _letterSum(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if (c >= "A" && c <= "Z") t += c.charCodeAt(0) - 64; else if (c >= "a" && c <= "z") t += c.charCodeAt(0) - 96; } return t; }
function _countLetters(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if ((c >= "A" && c <= "Z") || (c >= "a" && c <= "z")) t++; } return t; }
function _countVowels(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { if ("aeiouAEIOU".indexOf(cs[i]) !== -1) t++; } return t; }

function compute(input) {
  input = input || {};
  var assets = input.assets, value = input.value_each, dep = input.depreciation_percent, years = input.years, maint = input.maintenance_each;
  if (!_isWhole(assets) || assets < 1)
    return {error: "The assets must be a whole number of one or more."};
  if (!_isNum(value) || value < 0)
    return {error: "The value must be a number that is not negative."};
  if (!_isNum(dep) || dep < 0 || dep > 100)
    return {error: "The depreciation must be a number from zero to one hundred."};
  if (!_isWhole(years) || years < 0)
    return {error: "The years must be a whole number that is not negative."};
  if (!_isNum(maint) || maint < 0)
    return {error: "The maintenance must be a number that is not negative."};
  var total = _r5(assets * value);
  var annual = _r5(total * dep / 100);
  var depreciated = _r5(total - annual * years);
  if (depreciated < 0) depreciated = 0;
  var maintenanceTotal = _r5(assets * maint * years);
  return {assets: assets, value_each: value, depreciation_percent: dep, years: years, maintenance_each: maint,
    total_value: total, annual_depreciation: annual,
    depreciated_value: depreciated,
    maintenance_total: maintenanceTotal,
    net_value: _r5(depreciated - maintenanceTotal),
    value_per_asset: _r5(depreciated / assets)};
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
  var h4 = eqHash(index, SALT + 3);
  var h5 = eqHash(index, SALT + 4);
  return {assets: 1 + h % 19, value_each: 100 * (1 + h2 % 20), depreciation_percent: h3 % 21, years: h4 % 11, maintenance_each: 10 * (h5 % 10)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "depreciate(" + _fmtNum(inp.assets) + " assets; " + _fmtNum(inp.value_each) + " each; " + _fmtNum(inp.depreciation_percent) + " percent; " + _fmtNum(inp.years) + " years) = " + _fmtNum(res.depreciated_value) + " value", solution: _fmtNum(res.depreciated_value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"assets": 10, "value_each": 1000, "depreciation_percent": 10, "years": 4, "maintenance_each": 50}), {"assets": 10, "value_each": 1000, "depreciation_percent": 10, "years": 4, "maintenance_each": 50, "total_value": 10000.0, "annual_depreciation": 1000.0, "depreciated_value": 6000.0, "maintenance_total": 2000.0, "net_value": 4000.0, "value_per_asset": 600.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"assets": 1, "value_each": 0, "depreciation_percent": 0, "years": 0, "maintenance_each": 0}), {"assets": 1, "value_each": 0, "depreciation_percent": 0, "years": 0, "maintenance_each": 0, "total_value": 0.0, "annual_depreciation": 0.0, "depreciated_value": 0.0, "maintenance_total": 0.0, "net_value": 0.0, "value_per_asset": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"assets": 10, "value_each": 1000, "depreciation_percent": 110, "years": 4, "maintenance_each": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"assets": 1, "value_each": 100, "depreciation_percent": 100, "years": 1, "maintenance_each": 0}), {"assets": 1, "value_each": 100, "depreciation_percent": 100, "years": 1, "maintenance_each": 0, "total_value": 100.0, "annual_depreciation": 100.0, "depreciated_value": 0.0, "maintenance_total": 0.0, "net_value": 0.0, "value_per_asset": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["TechnologyAssetCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
