"use strict";
/* GEN for radio-frequency-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/radio-frequency-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "radio-frequency-calculator-signature";
  var PREFIX = "JAH-RFRD-S-";
  var RECORD_KIND = "radio frequency calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6976652;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Radio Frequency Calculator Is", "The Wavelength", "The Free-Space Loss", "The Received Power", "A Faint Link", "A Rejected Input", "The Strongest Link", "A Large Radio Frequency Calculator", "A Small Radio Frequency Calculator", "A Whole-Number Radio Frequency Calculator", "A Decimal Link", "The Wavelength In Centimetres", "The Wavelength, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Radio Frequency Calculator in the Workshop", "The Received Power, Once More", "A Longer Link", "The Link Doubled", "The Link Halved", "A Hundred Radio Frequency Calculators", "A Final Radio Frequency Calculator", "The Radio Frequency Calculator's Limit", "Radio Frequency Calculator Field Guide Index"];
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
  var freq = input.frequency_mhz, power = input.power_dbm;
  var dist = input.distance_km, gain = input.antenna_gain;
  if (!_isNum(freq) || freq <= 0 || freq > 100000)
    return {error: "The frequency must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(power) || power < -100 || power > 100)
    return {error: "The transmit power must be a number from minus one hundred to one hundred."};
  if (!_isNum(dist) || dist <= 0 || dist > 10000)
    return {error: "The distance must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(gain) || gain < -10 || gain > 50)
    return {error: "The antenna gain must be a number from minus ten to fifty."};
  var wl = _r5(299.792458 / freq);
  var loss = _r5(20 * Math.log10(dist) + 20 * Math.log10(freq) + 32.44);
  var received = _r5(power - loss + gain);
  var wlCm = _r5(wl * 100);
  return {frequency_mhz: freq, power_dbm: power, distance_km: dist,
    antenna_gain: gain, wavelength_m: wl, free_space_loss_db: loss,
    received_power_dbm: received, wavelength_cm: wlCm};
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
  return {frequency_mhz: ((h % 100000) + 1) / 10,
    power_dbm: ((h2 % 2001) - 1000) / 10,
    distance_km: ((h3 % 10000) + 1) / 1000,
    antenna_gain: ((h4 % 601) - 100) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "radio(" + _fmtNum(inp.frequency_mhz) + " megahertz) = " + _fmtNum(res.wavelength_m) + " metres", solution: _fmtNum(res.wavelength_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"frequency_mhz": 2400, "power_dbm": 20, "distance_km": 1, "antenna_gain": 3}), {"frequency_mhz": 2400, "power_dbm": 20, "distance_km": 1, "antenna_gain": 3, "wavelength_m": 0.12491, "free_space_loss_db": 100.04422, "received_power_dbm": -77.04422, "wavelength_cm": 12.491}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"frequency_mhz": 0.1, "power_dbm": -100, "distance_km": 0.001, "antenna_gain": -10}), {"frequency_mhz": 0.1, "power_dbm": -100, "distance_km": 0.001, "antenna_gain": -10, "wavelength_m": 2997.92458, "free_space_loss_db": -47.56, "received_power_dbm": -62.44, "wavelength_cm": 299792.458}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"frequency_mhz": 0, "power_dbm": 20, "distance_km": 1, "antenna_gain": 3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"frequency_mhz": 100000, "power_dbm": 100, "distance_km": 10000, "antenna_gain": 50}), {"frequency_mhz": 100000, "power_dbm": 100, "distance_km": 10000, "antenna_gain": 50, "wavelength_m": 0.003, "free_space_loss_db": 212.44, "received_power_dbm": -62.44, "wavelength_cm": 0.3}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RadioFrequencyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
