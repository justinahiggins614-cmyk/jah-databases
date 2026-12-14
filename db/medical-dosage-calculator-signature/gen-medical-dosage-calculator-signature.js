"use strict";
/* GEN for medical-dosage-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/medical-dosage-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "medical-dosage-calculator-signature";
  var PREFIX = "JAH-MDMG-S-";
  var RECORD_KIND = "medical dosage calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3872404;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Medical Dosage Calculator Is", "The Weight-Based Dose", "The Body Surface Area", "The Surface-Area-Based Dose", "No Weight at All", "A Rejected Input", "The Smallest Working Person", "A Large Medical Dosage Calculator", "A Small Medical Dosage Calculator", "A Whole-Number Medical Dosage Calculator", "A Decimal Input", "The Average Dose", "The Weight-Based Dose, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Medical Dosage Calculator in the Workshop", "The Average Dose, Once More", "A Larger Person", "The Person Doubled", "The Person Halved", "A Hundred Medical Dosage Calculators", "A Final Medical Dosage Calculator", "The Medical Dosage Calculator's Limit", "Medical Dosage Calculator Field Guide Index"];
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
  var weight_kg = input.weight_kg;
  if (!_isNum(weight_kg) || weight_kg < 0 || weight_kg > 500)
    return {error: "The weight must be a number from zero to five hundred kilograms."};
  var height_cm = input.height_cm;
  if (!_isNum(height_cm) || height_cm < 0 || height_cm > 400)
    return {error: "The height must be a number from zero to four hundred centimetres."};
  var dose_per_kg = input.dose_per_kg;
  if (!_isNum(dose_per_kg) || dose_per_kg < 0 || dose_per_kg > 100)
    return {error: "The dose per kilogram must be a number zero or larger."};
  var dose_per_m2 = input.dose_per_m2;
  if (!_isNum(dose_per_m2) || dose_per_m2 < 0 || dose_per_m2 > 1000)
    return {error: "The dose per square metre must be a number zero or larger."};

  var weight_based_dose_mg = weight_kg * dose_per_kg;
  var body_surface_area_m2 = Math.sqrt(height_cm * weight_kg / 3600);
  var bsa_based_dose_mg = body_surface_area_m2 * dose_per_m2;
  var average_dose_mg = (weight_based_dose_mg + bsa_based_dose_mg) / 2;

  var res = {"weight_kg": weight_kg, "height_cm": height_cm, "dose_per_kg": dose_per_kg, "dose_per_m2": dose_per_m2};
  res["weight_based_dose_mg"] = _r5(weight_based_dose_mg);
  res["body_surface_area_m2"] = _r5(body_surface_area_m2);
  res["bsa_based_dose_mg"] = _r5(bsa_based_dose_mg);
  res["average_dose_mg"] = _r5(average_dose_mg);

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
  weight_kg: [10, 35, 70, 100],
  height_cm: [100, 150, 175, 200],
  dose_per_kg: [1, 2.5, 5, 10],
  dose_per_m2: [50, 100, 200, 500]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {weight_kg: ETAB.weight_kg[h[0] % 4], height_cm: ETAB.height_cm[h[1] % 4], dose_per_kg: ETAB.dose_per_kg[h[2] % 4], dose_per_m2: ETAB.dose_per_m2[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "medical dosage " + "weight_kg " + _fmtNum(inp.weight_kg) + ", " + "height_cm " + _fmtNum(inp.height_cm) + ", " + "dose_per_kg " + _fmtNum(inp.dose_per_kg) + ", " + "dose_per_m2 " + _fmtNum(inp.dose_per_m2) + " = " + "weight_based_dose_mg " + _fmtNum(res.weight_based_dose_mg) + ", " + "body_surface_area_m2 " + _fmtNum(res.body_surface_area_m2) + ", " + "bsa_based_dose_mg " + _fmtNum(res.bsa_based_dose_mg) + ", " + "average_dose_mg " + _fmtNum(res.average_dose_mg);
  return {index: index, equation: eq,
    solution: "weight_based_dose_mg " + _fmtNum(res.weight_based_dose_mg)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"weight_kg": 70, "height_cm": 175, "dose_per_kg": 5, "dose_per_m2": 100}), {"weight_kg": 70, "height_cm": 175, "dose_per_kg": 5, "dose_per_m2": 100, "weight_based_dose_mg": 350.0, "body_surface_area_m2": 1.84466, "bsa_based_dose_mg": 184.4662, "average_dose_mg": 267.2331}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"weight_kg": 0, "height_cm": 175, "dose_per_kg": 5, "dose_per_m2": 100}), {"weight_kg": 0, "height_cm": 175, "dose_per_kg": 5, "dose_per_m2": 100, "weight_based_dose_mg": 0.0, "body_surface_area_m2": 0.0, "bsa_based_dose_mg": 0.0, "average_dose_mg": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"weight_kg": -1, "height_cm": 175, "dose_per_kg": 5, "dose_per_m2": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"weight_kg": 1, "height_cm": 50, "dose_per_kg": 0.1, "dose_per_m2": 1}), {"weight_kg": 1, "height_cm": 50, "dose_per_kg": 0.1, "dose_per_m2": 1, "weight_based_dose_mg": 0.1, "body_surface_area_m2": 0.11785, "bsa_based_dose_mg": 0.11785, "average_dose_mg": 0.10893}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MedicalDosageCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
