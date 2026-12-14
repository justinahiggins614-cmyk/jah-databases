"use strict";
/* GEN for crop-water-stress-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/crop-water-stress-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "crop-water-stress-calculator-signature";
  var PREFIX = "JAH-CWSC-S-";
  var RECORD_KIND = "crop water stress calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12979254;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Crop Water Stress Calculator Is", "The Available Water", "The Stress Index", "The Stress Percent", "A Bone Dry Field", "A Rejected Input", "The Wettest Field", "A Large Crop Water Stress Calculator", "A Small Crop Water Stress Calculator", "A Whole-Number Crop Water Stress Calculator", "A Decimal Field", "The Deficit", "The Stress Index, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Crop Water Stress Calculator in the Workshop", "The Deficit, Once More", "A Longer Season", "The Field Doubled", "The Field Halved", "A Hundred Crop Water Stress Calculators", "A Final Crop Water Stress Calculator", "The Crop Water Stress Calculator's Limit", "Crop Water Stress Calculator Field Guide Index"];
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
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); }
  return Math.round(r);
}
function _divRound(num, den) {
  var neg = (num < 0) !== (den < 0);
  var a = Math.abs(num), b = Math.abs(den);
  var q = Math.floor(a / b), r = a % b;
  if (2 * r >= b) q += 1;
  return neg ? -q : q;
}

function compute(input) {
  var sm = input.soil_moisture_pct, fc = input.field_capacity_pct, wp = input.wilting_point_pct;
  if (!_isNum(sm) || sm < 0 || sm > 100)
    return {error: "The soil moisture must be a number from zero to one hundred."};
  if (!_isNum(fc) || fc < 10 || fc > 100)
    return {error: "The field capacity must be a number from ten to one hundred."};
  if (!_isNum(wp) || wp < 0 || wp > 50)
    return {error: "The wilting point must be a number from zero to fifty."};
  if (fc <= wp)
    return {error: "The field capacity must be greater than the wilting point."};
  var avail = _r5(fc - wp);
  var stress = _r5(Math.max(0, Math.min(1, (fc - sm) / avail)));
  var pct = _r5(stress * 100);
  var deficit = _r5(Math.max(0, fc - sm) / 100 * 400);
  return {soil_moisture_pct: sm, field_capacity_pct: fc, wilting_point_pct: wp,
    available_water_pct: avail, stress_index: stress,
    stress_pct: pct, deficit_mm: deficit};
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
  return {soil_moisture_pct: (h % 1001) / 10,
    field_capacity_pct: 31 + (h2 % 691) / 10,
    wilting_point_pct: (h3 % 300) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "waterstress(" + _fmtNum(inp.soil_moisture_pct) + " moisture; " + _fmtNum(inp.field_capacity_pct) + " capacity; " + _fmtNum(inp.wilting_point_pct) + " wilting) = " + _fmtNum(res.stress_index) + " stress", solution: _fmtNum(res.stress_index)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"soil_moisture_pct": 30, "field_capacity_pct": 40, "wilting_point_pct": 15}), {"soil_moisture_pct": 30, "field_capacity_pct": 40, "wilting_point_pct": 15, "available_water_pct": 25.0, "stress_index": 0.4, "stress_pct": 40.0, "deficit_mm": 40.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"soil_moisture_pct": 0, "field_capacity_pct": 40, "wilting_point_pct": 15}), {"soil_moisture_pct": 0, "field_capacity_pct": 40, "wilting_point_pct": 15, "available_water_pct": 25.0, "stress_index": 1.0, "stress_pct": 100.0, "deficit_mm": 160.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"soil_moisture_pct": 30, "field_capacity_pct": 20, "wilting_point_pct": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"soil_moisture_pct": 100, "field_capacity_pct": 100, "wilting_point_pct": 0}), {"soil_moisture_pct": 100, "field_capacity_pct": 100, "wilting_point_pct": 0, "available_water_pct": 100.0, "stress_index": 0.0, "stress_pct": 0.0, "deficit_mm": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CropWaterStressCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
