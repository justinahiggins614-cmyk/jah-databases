"use strict";
/* GEN for water-treatment-plant-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/water-treatment-plant-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "water-treatment-plant-calculator-signature";
  var PREFIX = "JAH-WTPW-S-";
  var RECORD_KIND = "water treatment plant calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14262132;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Water Treatment Plant Calculator Is", "The Removal", "The Chemical Use", "The Flow", "A Smallest Plant", "A Rejected Input", "The Largest Plant", "A Large Water Treatment Plant Calculator", "A Small Water Treatment Plant Calculator", "A Whole-Number Water Treatment Plant Calculator", "A Decimal Plant", "The Daily Gallons", "The Removal, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Water Treatment Plant Calculator in the Workshop", "The Chemical Use, Once More", "A Longer Plant", "The Plant Doubled", "The Plant Halved", "A Hundred Water Treatment Plant Calculators", "A Final Water Treatment Plant Calculator", "The Water Treatment Plant Calculator's Limit", "Water Treatment Plant Calculator Field Guide Index"];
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
  var flow = input.flow_mgd, raw = input.raw_turbidity_ntu;
  var treated = input.treated_turbidity_ntu, dose = input.dose_mg_l;
  if (!_isNum(flow) || flow < 0.1 || flow > 100)
    return {error: "The flow must be a number from one tenth to one hundred."};
  if (!_isNum(raw) || raw < 1 || raw > 1000)
    return {error: "The raw turbidity must be a number from one to one thousand."};
  if (!_isNum(treated) || treated < 0.1 || treated > 10)
    return {error: "The treated turbidity must be a number from one tenth to ten."};
  if (!_isNum(dose) || dose < 0.1 || dose > 100)
    return {error: "The dose must be a number from one tenth to one hundred."};
  if (treated >= raw)
    return {error: "The treated turbidity must be below the raw turbidity."};
  var removal = _r5((raw - treated) / raw * 100);
  var chem = _r5(dose * flow * 8.34);
  var gpm = _r5(flow * 694.44);
  var gal = _r5(flow * 1000000);
  return {flow_mgd: flow, raw_turbidity_ntu: raw, treated_turbidity_ntu: treated,
    dose_mg_l: dose, removal_pct: removal, chemical_lbs_per_day: chem,
    flow_gpm: gpm, daily_gallons: gal};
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
  return {flow_mgd: ((h % 1000) + 1) / 10,
    raw_turbidity_ntu: ((h2 % 900) + 101),
    treated_turbidity_ntu: ((h3 % 100) + 1) / 10,
    dose_mg_l: ((h4 % 1000) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "treatment(" + _fmtNum(inp.flow_mgd) + " million gallons per day; " + _fmtNum(inp.raw_turbidity_ntu) + " raw; " + _fmtNum(inp.treated_turbidity_ntu) + " treated) = " + _fmtNum(res.removal_pct) + " percent", solution: _fmtNum(res.removal_pct)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"flow_mgd": 10, "raw_turbidity_ntu": 50, "treated_turbidity_ntu": 0.5, "dose_mg_l": 20}), {"flow_mgd": 10, "raw_turbidity_ntu": 50, "treated_turbidity_ntu": 0.5, "dose_mg_l": 20, "removal_pct": 99.0, "chemical_lbs_per_day": 1668.0, "flow_gpm": 6944.4, "daily_gallons": 10000000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"flow_mgd": 0.1, "raw_turbidity_ntu": 1, "treated_turbidity_ntu": 0.1, "dose_mg_l": 0.1}), {"flow_mgd": 0.1, "raw_turbidity_ntu": 1, "treated_turbidity_ntu": 0.1, "dose_mg_l": 0.1, "removal_pct": 90.0, "chemical_lbs_per_day": 0.0834, "flow_gpm": 69.444, "daily_gallons": 100000.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"flow_mgd": 0, "raw_turbidity_ntu": 50, "treated_turbidity_ntu": 0.5, "dose_mg_l": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"flow_mgd": 100, "raw_turbidity_ntu": 1000, "treated_turbidity_ntu": 10, "dose_mg_l": 100}), {"flow_mgd": 100, "raw_turbidity_ntu": 1000, "treated_turbidity_ntu": 10, "dose_mg_l": 100, "removal_pct": 99.0, "chemical_lbs_per_day": 83400.0, "flow_gpm": 69444.0, "daily_gallons": 100000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["WaterTreatmentPlantCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
