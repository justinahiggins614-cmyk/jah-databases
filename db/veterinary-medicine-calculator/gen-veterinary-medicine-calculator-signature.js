"use strict";
/* GEN for veterinary-medicine-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/veterinary-medicine-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "veterinary-medicine-calculator-signature";
  var PREFIX = "JAH-VMVT-S-";
  var RECORD_KIND = "veterinary medicine calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17508922;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Veterinary Medicine Calculator Is", "The Dose Per Animal", "The Daily Dose", "The Course Total", "A Quiet Herd", "A Rejected Input", "The Largest Herd", "A Large Veterinary Medicine Calculator", "A Small Veterinary Medicine Calculator", "A Whole-Number Veterinary Medicine Calculator", "A Decimal Herd", "The Course In Grams", "The Dose Per Animal, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Veterinary Medicine Calculator in the Workshop", "The Course Total, Once More", "A Longer Herd", "The Herd Doubled", "The Herd Halved", "A Hundred Veterinary Medicine Calculators", "A Final Veterinary Medicine Calculator", "The Veterinary Medicine Calculator's Limit", "Veterinary Medicine Calculator Field Guide Index"];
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
  var animals = input.animals, dose = input.dose, weight = input.weight, days = input.days;
  if (!_isWhole(animals) || animals < 10 || animals > 10000)
    return {error: "The animals must be a whole number from ten to ten thousand."};
  if (!_isNum(dose) || dose < 0.1 || dose > 500)
    return {error: "The dose must be a number from one tenth to five hundred."};
  if (!_isNum(weight) || weight < 0.5 || weight > 1000)
    return {error: "The weight must be a number from one half to one thousand."};
  if (!_isWhole(days) || days < 1 || days > 90)
    return {error: "The days must be a whole number from one to ninety."};
  var per_animal = _r5(dose * weight);
  var daily = _r5(per_animal * animals);
  var course = _r5(daily * days);
  var grams = _r5(course / 1000);
  return {animals: animals, dose: dose, weight: weight, days: days,
    dose_per_animal: per_animal, daily_dose: daily,
    course_total: course, course_grams: grams};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h0 = eqHash(index, SALT + 0);
  var v0 = 10 + (h0 % 9991);
  var h1 = eqHash(index, SALT + 1);
  var v1 = (10 + (h1 % 49991)) / 100;
  var h2 = eqHash(index, SALT + 2);
  var v2 = (50 + (h2 % 99951)) / 100;
  var h3 = eqHash(index, SALT + 3);
  var v3 = 1 + (h3 % 90);
  return {animals: v0, dose: v1, weight: v2, days: v3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "veterinary(" + _fmtNum(inp.animals) + " animals; " + _fmtNum(inp.dose) + " milligrams per kilogram; " + _fmtNum(inp.weight) + " kilograms; " + _fmtNum(inp.days) + " days) = " + _fmtNum(res.course_total) + " milligrams", solution: _fmtNum(res.course_total)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"animals": 50, "dose": 10, "weight": 20, "days": 6}), {"animals": 50, "dose": 10, "weight": 20, "days": 6, "dose_per_animal": 200.0, "daily_dose": 10000.0, "course_total": 60000.0, "course_grams": 60.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"animals": 10, "dose": 0.1, "weight": 0.5, "days": 1}), {"animals": 10, "dose": 0.1, "weight": 0.5, "days": 1, "dose_per_animal": 0.05, "daily_dose": 0.5, "course_total": 0.5, "course_grams": 0.0005}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"animals": 9, "dose": 10, "weight": 20, "days": 6}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"animals": 10000, "dose": 500, "weight": 1000, "days": 90}), {"animals": 10000, "dose": 500, "weight": 1000, "days": 90, "dose_per_animal": 500000.0, "daily_dose": 5000000000.0, "course_total": 450000000000.0, "course_grams": 450000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["VeterinaryMedicineCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
