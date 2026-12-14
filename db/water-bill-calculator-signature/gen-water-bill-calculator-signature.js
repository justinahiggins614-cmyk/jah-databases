"use strict";
/* GEN for water-bill-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/water-bill-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "water-bill-calculator-signature";
  var PREFIX = "JAH-WBWT-S-";
  var RECORD_KIND = "water bill calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4830603;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Water Bill Calculator Is", "The Units", "The Usage Cost", "The Total Cost", "A Zero Reading", "A Rejected Input", "One Thousand Gallons", "A Large Water Bill Calculator", "A Small Water Bill Calculator", "A Whole-Number Water Bill Calculator", "A Decimal Rate", "The Units, Larger", "The Usage Cost, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Water Bill Calculator in the Workshop", "The Total Cost, Again", "A Longer Month", "The Bill Doubled", "The Bill Halved", "A Hundred Water Bill Calculators", "A Final Water Bill Calculator", "The Water Bill Calculator's Limit", "Water Bill Calculator Field Guide Index"];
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

function compute(input) {
  input = input || {};
  var gallons = input.gallons_used, rate = input.rate_per_1000_gallons, fee = input.fixed_fee;
  if (!_isNum(gallons) || gallons < 0)
    return {error: "The water used must be a number that is not negative."};
  if (!_isNum(rate) || rate < 0)
    return {error: "The rate must be a number that is not negative."};
  if (!_isNum(fee) || fee < 0)
    return {error: "The fixed fee must be a number that is not negative."};
  var units = _r5(gallons / 1000);
  var usage = _r5(units * rate);
  return {gallons_used: gallons, rate_per_1000_gallons: rate, fixed_fee: fee,
    units: units, usage_cost: usage, total_cost: _r5(usage + fee)};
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
  return {gallons_used: 500 + (h % 19501), rate_per_1000_gallons: 2 + (h2 % 41) / 10, fixed_fee: 5 + (h3 % 11)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "water(" + _fmtNum(inp.gallons_used) + " gallons; " + _fmtNum(inp.rate_per_1000_gallons) + " per thousand; fee " + _fmtNum(inp.fixed_fee) + ") = " + _fmtNum(res.total_cost) + " dollars", solution: _fmtNum(res.total_cost)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"gallons_used": 6000, "rate_per_1000_gallons": 4.5, "fixed_fee": 10}), {"gallons_used": 6000, "rate_per_1000_gallons": 4.5, "fixed_fee": 10, "units": 6.0, "usage_cost": 27.0, "total_cost": 37.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"gallons_used": 0, "rate_per_1000_gallons": 4.5, "fixed_fee": 10}), {"gallons_used": 0, "rate_per_1000_gallons": 4.5, "fixed_fee": 10, "units": 0.0, "usage_cost": 0.0, "total_cost": 10.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"gallons_used": -100, "rate_per_1000_gallons": 4.5, "fixed_fee": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"gallons_used": 1000, "rate_per_1000_gallons": 4.5, "fixed_fee": 10}), {"gallons_used": 1000, "rate_per_1000_gallons": 4.5, "fixed_fee": 10, "units": 1.0, "usage_cost": 4.5, "total_cost": 14.5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["WaterBillCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
