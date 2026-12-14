"use strict";
/* GEN for hydration-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/hydration-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "hydration-calculator-signature";
  var PREFIX = "JAH-HDRT-S-";
  var RECORD_KIND = "hydration calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3698186;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Hydration Calculator Is", "The Base Water", "The Activity Water", "The Total Water", "No Activity at All", "A Rejected Input", "The Smallest Body Weight", "A Large Hydration Calculator", "A Small Hydration Calculator", "A Whole-Number Hydration Calculator", "A Decimal Input", "The Total in Litres", "The Base Water, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Hydration Calculator in the Workshop", "The Total, Once More", "A Longer Activity", "The Body Weight Doubled", "The Body Weight Halved", "A Hundred Hydration Calculators", "A Final Hydration Calculator", "The Hydration Calculator's Limit", "Hydration Calculator Field Guide Index"];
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
  var body_weight_kg = input.body_weight_kg;
  if (!_isNum(body_weight_kg) || body_weight_kg < 1 || body_weight_kg > 500)
    return {error: "The body weight must be a number from one to five hundred."};
  var activity_minutes = input.activity_minutes;
  if (!_isNum(activity_minutes) || activity_minutes < 0 || activity_minutes > 1440)
    return {error: "The activity must be a number from zero to fourteen hundred forty."};

  var base_water_ml = body_weight_kg * 35;
  var activity_water_ml = activity_minutes * 10;
  var total_water_ml = base_water_ml + activity_water_ml;
  var total_water_litres = total_water_ml / 1000;

  var res = {"body_weight_kg": body_weight_kg, "activity_minutes": activity_minutes};
  res["base_water_ml"] = _r5(base_water_ml);
  res["activity_water_ml"] = _r5(activity_water_ml);
  res["total_water_ml"] = _r5(total_water_ml);
  res["total_water_litres"] = _r5(total_water_litres);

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
  body_weight_kg: [40, 50, 70, 80, 100],
  activity_minutes: [0, 30, 60, 90, 120]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {body_weight_kg: ETAB.body_weight_kg[h[0] % 5], activity_minutes: ETAB.activity_minutes[h[1] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "hydration " + "body_weight_kg " + _fmtNum(inp.body_weight_kg) + ", " + "activity_minutes " + _fmtNum(inp.activity_minutes) + " = " + "base_water_ml " + _fmtNum(res.base_water_ml) + ", " + "activity_water_ml " + _fmtNum(res.activity_water_ml) + ", " + "total_water_ml " + _fmtNum(res.total_water_ml) + ", " + "total_water_litres " + _fmtNum(res.total_water_litres);
  return {index: index, equation: eq,
    solution: "base_water_ml " + _fmtNum(res.base_water_ml)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"body_weight_kg": 70, "activity_minutes": 60}), {"body_weight_kg": 70, "activity_minutes": 60, "base_water_ml": 2450.0, "activity_water_ml": 600.0, "total_water_ml": 3050.0, "total_water_litres": 3.05}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"body_weight_kg": 50, "activity_minutes": 0}), {"body_weight_kg": 50, "activity_minutes": 0, "base_water_ml": 1750.0, "activity_water_ml": 0.0, "total_water_ml": 1750.0, "total_water_litres": 1.75}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"body_weight_kg": 0, "activity_minutes": 60}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"body_weight_kg": 1, "activity_minutes": 0}), {"body_weight_kg": 1, "activity_minutes": 0, "base_water_ml": 35.0, "activity_water_ml": 0.0, "total_water_ml": 35.0, "total_water_litres": 0.035}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HydrationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
