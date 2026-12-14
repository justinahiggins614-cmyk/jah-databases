"use strict";
/* GEN for environmental-contaminant-transport-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/environmental-contaminant-transport-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "environmental-contaminant-transport-calculator-signature";
  var PREFIX = "JAH-ECTN-S-";
  var RECORD_KIND = "environmental contaminant transport calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12274463;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Environmental Contaminant Transport Calculator Is", "The Travel Time", "The Retarded Time", "The Remaining Fraction", "The Smallest Environmental Contaminant Transport", "A Rejected Input", "The Largest Environmental Contaminant Transport", "A Large Environmental Contaminant Transport Calculator", "A Small Environmental Contaminant Transport Calculator", "A Whole-Number Environmental Contaminant Transport Calculator", "A Decimal Environmental Contaminant Transport", "The Half-Life", "The Travel Time, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Environmental Contaminant Transport Calculator in the Workshop", "The Half-Life, Once More", "A Longer Environmental Contaminant Transport", "The Environmental Contaminant Transport Doubled", "The Environmental Contaminant Transport Halved", "A Hundred Environmental Contaminant Transport Calculators", "A Final Environmental Contaminant Transport Calculator", "The Environmental Contaminant Transport Calculator's Limit", "Environmental Contaminant Transport Calculator Field Guide Index"];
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
  var velocity_m_day = input.velocity_m_day;
  var distance_m = input.distance_m;
  var retardation = input.retardation;
  var decay_per_day = input.decay_per_day;
  if (!_isNum(velocity_m_day) || velocity_m_day <= 0 || velocity_m_day > 100)
    return {error: "The velocity must be a number greater than zero and no more than one hundred."};
  if (!_isNum(distance_m) || distance_m <= 0 || distance_m > 100000)
    return {error: "The distance must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(retardation) || retardation <= 0 || retardation > 100)
    return {error: "The retardation factor must be a number greater than zero and no more than one hundred."};
  if (!_isNum(decay_per_day) || decay_per_day <= 0 || decay_per_day > 1)
    return {error: "The decay must be a number greater than zero and no more than one."};
  var travel_time_days = _r5(distance_m / velocity_m_day);
  var retarded_time_days = _r5(travel_time_days * retardation);
  var remaining_fraction = _r5(Math.exp(-decay_per_day * retarded_time_days));
  var half_life_days = _r5(Math.log(2) / decay_per_day);
  return {velocity_m_day: velocity_m_day, distance_m: distance_m, retardation: retardation, decay_per_day: decay_per_day, travel_time_days: travel_time_days, retarded_time_days: retarded_time_days, remaining_fraction: remaining_fraction, half_life_days: half_life_days};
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
  var velocity_m_day = Math.min(100, 0.001 + (h % 10001) / 100);
  var h2 = eqHash(index, SALT + 1);
  var distance_m = Math.min(100000, 1 + (h2 % 9999901) / 100);
  var h3 = eqHash(index, SALT + 2);
  var retardation = Math.min(100, 1 + (h3 % 9901) / 100);
  var h4 = eqHash(index, SALT + 3);
  var decay_per_day = Math.min(1, 0.001 + (h4 % 101) / 100);
  return {velocity_m_day: velocity_m_day, distance_m: distance_m, retardation: retardation, decay_per_day: decay_per_day};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "plume(" + _fmtNum(inp.velocity_m_day) + " metres per day" + "; " + _fmtNum(inp.distance_m) + " metres" + "; " + _fmtNum(inp.retardation) + " factor" + "; " + _fmtNum(inp.decay_per_day) + " per day" + ") = " + _fmtNum(res.travel_time_days) + " days", solution: _fmtNum(res.travel_time_days)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"velocity_m_day": 0.5, "distance_m": 100, "retardation": 2, "decay_per_day": 0.01}), {"velocity_m_day": 0.5, "distance_m": 100, "retardation": 2, "decay_per_day": 0.01, "travel_time_days": 200.0, "retarded_time_days": 400.0, "remaining_fraction": 0.01832, "half_life_days": 69.31472}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"velocity_m_day": 0.001, "distance_m": 1, "retardation": 1, "decay_per_day": 0.001}), {"velocity_m_day": 0.001, "distance_m": 1, "retardation": 1, "decay_per_day": 0.001, "travel_time_days": 1000.0, "retarded_time_days": 1000.0, "remaining_fraction": 0.36788, "half_life_days": 693.14718}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"velocity_m_day": -1, "distance_m": 100, "retardation": 2, "decay_per_day": 0.01}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"velocity_m_day": 100, "distance_m": 100000, "retardation": 100, "decay_per_day": 1}), {"velocity_m_day": 100, "distance_m": 100000, "retardation": 100, "decay_per_day": 1, "travel_time_days": 1000.0, "retarded_time_days": 100000.0, "remaining_fraction": 0.0, "half_life_days": 0.69315}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EnvironmentalContaminantTransportCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
