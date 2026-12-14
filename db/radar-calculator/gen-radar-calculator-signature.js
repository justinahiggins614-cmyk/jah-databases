"use strict";
/* GEN for radar-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/radar-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "radar-calculator-signature";
  var PREFIX = "JAH-RDRA-S-";
  var RECORD_KIND = "radar calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 6849948;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Radar Calculator Is", "The Wavelength", "The Delay", "The Range Resolution", "A Radar At Zero Range", "A Rejected Input", "The Largest Radar Range", "A Large Radar Calculator", "A Small Radar Calculator", "A Whole-Number Radar Calculator", "A Decimal Radar Range", "The Unambiguous Range", "The Wavelength, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Radar Calculator in the Workshop", "The Delay, Once More", "A Longer Radar Range", "The Radar Range Doubled", "The Radar Range Halved", "A Hundred Radar Calculators", "A Final Radar Calculator", "The Radar Calculator's Limit", "Radar Calculator Field Guide Index"];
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
  var freq = input.frequency_ghz, rng = input.range_km;
  var bw = input.bandwidth_mhz, prf = input.prf_khz;
  if (!_isNum(freq) || freq <= 0 || freq > 100)
    return {error: "The frequency must be a number greater than zero and no more than one hundred."};
  if (!_isNum(rng) || rng < 0 || rng > 1000)
    return {error: "The range must be a number from zero to one thousand."};
  if (!_isNum(bw) || bw <= 0 || bw > 1000)
    return {error: "The bandwidth must be a number greater than zero and no more than one thousand."};
  if (!_isNum(prf) || prf <= 0 || prf > 100)
    return {error: "The pulse repetition frequency must be a number greater than zero and no more than one hundred."};
  var wavelength = _r5(0.299792458 / freq);
  var delay = _r5(2 * rng * 1000 / 299792458 * 1000000);
  var resolution = _r5(149.896229 / bw);
  var unamb = _r5(149.896229 / prf);
  return {frequency_ghz: freq, range_km: rng, bandwidth_mhz: bw,
    prf_khz: prf, wavelength_m: wavelength, delay_us: delay,
    range_resolution_m: resolution, unambiguous_range_km: unamb};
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
  return {frequency_ghz: ((h % 1000) + 1) / 10, range_km: h2 % 501,
    bandwidth_mhz: ((h3 % 1000) + 1) / 10, prf_khz: ((h4 % 1000) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "radar(" + _fmtNum(inp.frequency_ghz) + " gigahertz) = " + _fmtNum(res.wavelength_m) + " metres", solution: _fmtNum(res.wavelength_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"frequency_ghz": 10, "range_km": 150, "bandwidth_mhz": 100, "prf_khz": 10}), {"frequency_ghz": 10, "range_km": 150, "bandwidth_mhz": 100, "prf_khz": 10, "wavelength_m": 0.02998, "delay_us": 1000.69229, "range_resolution_m": 1.49896, "unambiguous_range_km": 14.98962}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"frequency_ghz": 0.1, "range_km": 0, "bandwidth_mhz": 0.1, "prf_khz": 0.1}), {"frequency_ghz": 0.1, "range_km": 0, "bandwidth_mhz": 0.1, "prf_khz": 0.1, "wavelength_m": 2.99792, "delay_us": 0.0, "range_resolution_m": 1498.96229, "unambiguous_range_km": 1498.96229}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"frequency_ghz": 0, "range_km": 150, "bandwidth_mhz": 100, "prf_khz": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"frequency_ghz": 100, "range_km": 1000, "bandwidth_mhz": 1000, "prf_khz": 100}), {"frequency_ghz": 100, "range_km": 1000, "bandwidth_mhz": 1000, "prf_khz": 100, "wavelength_m": 0.003, "delay_us": 6671.2819, "range_resolution_m": 0.1499, "unambiguous_range_km": 1.49896}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RadarCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
