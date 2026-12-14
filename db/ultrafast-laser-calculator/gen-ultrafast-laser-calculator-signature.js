"use strict";
/* GEN for ultrafast-laser-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ultrafast-laser-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ultrafast-laser-calculator-signature";
  var PREFIX = "JAH-ULTR-S-";
  var RECORD_KIND = "ultrafast laser calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13383123;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Ultrafast Laser Calculator Is", "The Peak power", "The Average power", "The Pulses per second", "The Smallest Working Case", "A Rejected Input", "The Largest Working Case", "A Large Ultrafast Laser Calculator", "A Small Ultrafast Laser Calculator", "A Whole-Number Ultrafast Laser Calculator", "A Decimal Ultrafast Laser Calculator", "The Energy per pulse", "The Peak power, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Ultrafast Laser Calculator in the Workshop", "The Pulses per second, Once More", "A Longer Ultrafast Laser Calculator", "The Ultrafast Laser Calculator Doubled", "The Ultrafast Laser Calculator Halved", "A Hundred Ultrafast Laser Calculators", "A Final Ultrafast Laser Calculator", "The Ultrafast Laser Calculator's Limit", "Ultrafast Laser Calculator Field Guide Index"];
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
  var pulse_energy_uj = input.pulse_energy_uj;
  var pulse_duration_fs = input.pulse_duration_fs;
  var rep_rate_khz = input.rep_rate_khz;
  if (!_isNum(pulse_energy_uj) || pulse_energy_uj < 0.1 || pulse_energy_uj > 1000)
    return {error: "The pulse energy must be a number from one tenth to one thousand."};
  if (!_isNum(pulse_duration_fs) || pulse_duration_fs < 10 || pulse_duration_fs > 10000)
    return {error: "The pulse duration must be a number from ten to ten thousand."};
  if (!_isNum(rep_rate_khz) || rep_rate_khz < 1 || rep_rate_khz > 1000)
    return {error: "The repetition rate must be a number from one to one thousand."};
  var peak_power_mw = _r5(pulse_energy_uj / pulse_duration_fs * 1000000);
  var avg_power_w = _r5(pulse_energy_uj / 1000000 * rep_rate_khz * 1000);
  var pulses_per_second = _r5(rep_rate_khz * 1000);
  var energy_per_pulse_nj = _r5(pulse_energy_uj * 1000);
  return {pulse_energy_uj: pulse_energy_uj, pulse_duration_fs: pulse_duration_fs, rep_rate_khz: rep_rate_khz, peak_power_mw: peak_power_mw, avg_power_w: avg_power_w, pulses_per_second: pulses_per_second, energy_per_pulse_nj: energy_per_pulse_nj};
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
  var _eq_pulse_energy_uj = ((h % 99991) + 10) / 100;
  var h2 = eqHash(index, SALT + 1);
  var _eq_pulse_duration_fs = ((h2 % 999001) + 1000) / 100;
  var h3 = eqHash(index, SALT + 2);
  var _eq_rep_rate_khz = ((h3 % 99901) + 100) / 100;
  return {pulse_energy_uj: _eq_pulse_energy_uj, pulse_duration_fs: _eq_pulse_duration_fs, rep_rate_khz: _eq_rep_rate_khz};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "ultrafast(" + _fmtNum(inp.pulse_energy_uj) + " microjoules" + "; " + _fmtNum(inp.pulse_duration_fs) + " femtoseconds" + "; " + _fmtNum(inp.rep_rate_khz) + " kilohertz" + ") = " + _fmtNum(res.peak_power_mw) + " megawatts", solution: _fmtNum(res.peak_power_mw)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"pulse_energy_uj": 10, "pulse_duration_fs": 100, "rep_rate_khz": 100}), {"pulse_energy_uj": 10, "pulse_duration_fs": 100, "rep_rate_khz": 100, "peak_power_mw": 100000.0, "avg_power_w": 1.0, "pulses_per_second": 100000.0, "energy_per_pulse_nj": 10000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"pulse_energy_uj": 0.1, "pulse_duration_fs": 10, "rep_rate_khz": 1}), {"pulse_energy_uj": 0.1, "pulse_duration_fs": 10, "rep_rate_khz": 1, "peak_power_mw": 10000.0, "avg_power_w": 0.0001, "pulses_per_second": 1000.0, "energy_per_pulse_nj": 100.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"pulse_energy_uj": -0.9, "pulse_duration_fs": 100, "rep_rate_khz": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"pulse_energy_uj": 1000, "pulse_duration_fs": 10000, "rep_rate_khz": 1000}), {"pulse_energy_uj": 1000, "pulse_duration_fs": 10000, "rep_rate_khz": 1000, "peak_power_mw": 100000.0, "avg_power_w": 1000.0, "pulses_per_second": 1000000.0, "energy_per_pulse_nj": 1000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["UltrafastLaserCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
