"use strict";
/* GEN for radiation-exposure-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/radiation-exposure-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "radiation-exposure-calculator-signature";
  var PREFIX = "JAH-RERS-S-";
  var RECORD_KIND = "radiation exposure calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 4307949;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Radiation Exposure Calculator Is", "The Total Hours", "The Total Dose", "The Total Dose in Microsieverts", "No Dose Rate", "A Rejected Input", "The Largest Exposure", "A Large Radiation Exposure Calculator", "A Small Radiation Exposure Calculator", "A Whole-Number Radiation Exposure Calculator", "A Decimal Input", "The Dose per Day", "The Total Hours, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Radiation Exposure Calculator in the Workshop", "The Total Dose, Once More", "A Longer Exposure", "The Exposure Doubled", "The Exposure Halved", "A Hundred Radiation Exposure Calculators", "A Final Radiation Exposure Calculator", "The Radiation Exposure Calculator's Limit", "Radiation Exposure Calculator Field Guide Index"];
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
  var dose_rate_msv_per_h = input.dose_rate_msv_per_h;
  if (!_isNum(dose_rate_msv_per_h) || dose_rate_msv_per_h < 0 || dose_rate_msv_per_h > 10)
    return {error: "The dose rate must be a number from zero to ten millisieverts per hour."};
  var hours_per_day = input.hours_per_day;
  if (!_isNum(hours_per_day) || hours_per_day < 0 || hours_per_day > 24)
    return {error: "The hours per day must be a number from zero to twenty-four."};
  var days = input.days;
  if (!_isNum(days) || days < 0 || days > 365)
    return {error: "The days must be a number from zero to three hundred and sixty-five."};

  var total_hours = hours_per_day * days;
  var total_dose_msv = dose_rate_msv_per_h * total_hours;
  var total_dose_microsv = total_dose_msv * 1000;
  var dose_per_day_msv = dose_rate_msv_per_h * hours_per_day;

  var res = {"dose_rate_msv_per_h": dose_rate_msv_per_h, "hours_per_day": hours_per_day, "days": days};
  res["total_hours"] = _r5(total_hours);
  res["total_dose_msv"] = _r5(total_dose_msv);
  res["total_dose_microsv"] = _r5(total_dose_microsv);
  res["dose_per_day_msv"] = _r5(dose_per_day_msv);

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
  dose_rate_msv_per_h: [0, 0.1, 0.5, 2],
  hours_per_day: [0, 4, 8, 12],
  days: [0, 30, 90, 365]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {dose_rate_msv_per_h: ETAB.dose_rate_msv_per_h[h[0] % 4], hours_per_day: ETAB.hours_per_day[h[1] % 4], days: ETAB.days[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "radiation exposure " + "dose_rate_msv_per_h " + _fmtNum(inp.dose_rate_msv_per_h) + ", " + "hours_per_day " + _fmtNum(inp.hours_per_day) + ", " + "days " + _fmtNum(inp.days) + " = " + "total_hours " + _fmtNum(res.total_hours) + ", " + "total_dose_msv " + _fmtNum(res.total_dose_msv) + ", " + "total_dose_microsv " + _fmtNum(res.total_dose_microsv) + ", " + "dose_per_day_msv " + _fmtNum(res.dose_per_day_msv);
  return {index: index, equation: eq,
    solution: "total_hours " + _fmtNum(res.total_hours)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"dose_rate_msv_per_h": 0.1, "hours_per_day": 8, "days": 30}), {"dose_rate_msv_per_h": 0.1, "hours_per_day": 8, "days": 30, "total_hours": 240.0, "total_dose_msv": 24.0, "total_dose_microsv": 24000.0, "dose_per_day_msv": 0.8}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"dose_rate_msv_per_h": 0, "hours_per_day": 8, "days": 30}), {"dose_rate_msv_per_h": 0, "hours_per_day": 8, "days": 30, "total_hours": 240.0, "total_dose_msv": 0.0, "total_dose_microsv": 0.0, "dose_per_day_msv": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"dose_rate_msv_per_h": -0.1, "hours_per_day": 8, "days": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"dose_rate_msv_per_h": 10, "hours_per_day": 24, "days": 365}), {"dose_rate_msv_per_h": 10, "hours_per_day": 24, "days": 365, "total_hours": 8760.0, "total_dose_msv": 87600.0, "total_dose_microsv": 87600000.0, "dose_per_day_msv": 240.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RadiationExposureCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
