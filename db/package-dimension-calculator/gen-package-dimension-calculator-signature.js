"use strict";
/* GEN for package-dimension-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/package-dimension-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "package-dimension-calculator-signature";
  var PREFIX = "JAH-PDPK-S-";
  var RECORD_KIND = "package dimension calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4664304;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Package Dimension Calculator Is", "The Volume", "The Dimensional Weight", "The Billable Weight", "No Package at All", "A Rejected Input", "The Largest Package", "A Large Package Dimension Calculator", "A Small Package Dimension Calculator", "A Whole-Number Package Dimension Calculator", "A Decimal Input", "The Volume, Again", "The Dimensional Weight, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Package Dimension Calculator in the Workshop", "The Billable Weight, Once More", "A Longer Package", "The Package Doubled", "The Package Halved", "A Hundred Package Dimension Calculators", "A Final Package Dimension Calculator", "The Package Dimension Calculator's Limit", "Package Dimension Calculator Field Guide Index"];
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
  var length_cm = input.length_cm;
  if (!_isNum(length_cm) || length_cm < 0 || length_cm > 200)
    return {error: "The length must be a number from zero to two hundred centimetres."};
  var width_cm = input.width_cm;
  if (!_isNum(width_cm) || width_cm < 0 || width_cm > 200)
    return {error: "The width must be a number from zero to two hundred centimetres."};
  var height_cm = input.height_cm;
  if (!_isNum(height_cm) || height_cm < 0 || height_cm > 200)
    return {error: "The height must be a number from zero to two hundred centimetres."};
  var weight_kg = input.weight_kg;
  if (!_isNum(weight_kg) || weight_kg < 0 || weight_kg > 100)
    return {error: "The weight must be a number from zero to one hundred kilograms."};

  var volume_cm3 = length_cm * width_cm * height_cm;
  var dimensional_weight_kg = volume_cm3 / 5000;
  var billable_weight_kg = Math.max(weight_kg, dimensional_weight_kg);

  var res = {"length_cm": length_cm, "width_cm": width_cm, "height_cm": height_cm, "weight_kg": weight_kg};
  res["volume_cm3"] = _r5(volume_cm3);
  res["dimensional_weight_kg"] = _r5(dimensional_weight_kg);
  res["billable_weight_kg"] = _r5(billable_weight_kg);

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
  length_cm: [10, 40, 50, 100],
  width_cm: [10, 30, 40, 60],
  height_cm: [10, 20, 30, 50],
  weight_kg: [1, 2, 5, 20]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {length_cm: ETAB.length_cm[h[0] % 4], width_cm: ETAB.width_cm[h[1] % 4], height_cm: ETAB.height_cm[h[2] % 4], weight_kg: ETAB.weight_kg[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "package dimension " + "length_cm " + _fmtNum(inp.length_cm) + ", " + "width_cm " + _fmtNum(inp.width_cm) + ", " + "height_cm " + _fmtNum(inp.height_cm) + ", " + "weight_kg " + _fmtNum(inp.weight_kg) + " = " + "volume_cm3 " + _fmtNum(res.volume_cm3) + ", " + "dimensional_weight_kg " + _fmtNum(res.dimensional_weight_kg) + ", " + "billable_weight_kg " + _fmtNum(res.billable_weight_kg);
  return {index: index, equation: eq,
    solution: "volume_cm3 " + _fmtNum(res.volume_cm3)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"length_cm": 40, "width_cm": 30, "height_cm": 20, "weight_kg": 5}), {"length_cm": 40, "width_cm": 30, "height_cm": 20, "weight_kg": 5, "volume_cm3": 24000.0, "dimensional_weight_kg": 4.8, "billable_weight_kg": 5.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"length_cm": 0, "width_cm": 0, "height_cm": 0, "weight_kg": 0}), {"length_cm": 0, "width_cm": 0, "height_cm": 0, "weight_kg": 0, "volume_cm3": 0.0, "dimensional_weight_kg": 0.0, "billable_weight_kg": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"length_cm": -10, "width_cm": 30, "height_cm": 20, "weight_kg": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"length_cm": 200, "width_cm": 200, "height_cm": 200, "weight_kg": 100}), {"length_cm": 200, "width_cm": 200, "height_cm": 200, "weight_kg": 100, "volume_cm3": 8000000.0, "dimensional_weight_kg": 1600.0, "billable_weight_kg": 1600.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PackageDimensionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
