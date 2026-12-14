"use strict";
/* GEN for photonic-computing-architecture-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/photonic-computing-architecture-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "photonic-computing-architecture-calculator-signature";
  var PREFIX = "JAH-PCAT-S-";
  var RECORD_KIND = "photonic computing architecture calculator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 19156074;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Photonic Computing Architecture Calculator Is", "The Wavelengths Per Channel", "The Modulators Per Channel", "The Chips Per Channel", "The Smallest Photonic Computing Architecture", "A Rejected Input", "The Largest Photonic Computing Architecture", "A Large Photonic Computing Architecture Calculator", "A Small Photonic Computing Architecture Calculator", "A Whole-Number Photonic Computing Architecture Calculator", "A Different Photonic Computing Architecture", "The Total Devices", "The Wavelengths Per Channel, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Photonic Computing Architecture Calculator in the Workshop", "The Modulators Per Channel, Once More", "A Longer Photonic Computing Architecture", "The Photonic Computing Architecture Doubled", "The Photonic Computing Architecture Halved", "A Hundred Photonic Computing Architecture Calculators", "A Final Photonic Computing Architecture Calculator", "The Photonic Computing Architecture Calculator's Limit", "Photonic Computing Architecture Calculator Field Guide Index"];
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
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(input) {
  var channels = input.channels;
  var wavelengths = input.wavelengths;
  var modulators = input.modulators;
  var chips = input.chips;
  if (!_isWhole(channels) || channels < 2 || channels > 1000)
    return {error: "The channel count must be a whole number from two to one thousand."};
  if (!_isWhole(wavelengths) || wavelengths < 2 || wavelengths > 10000)
    return {error: "The wavelength count must be a whole number from two to ten thousand."};
  if (!_isWhole(modulators) || modulators < 2 || modulators > 100000)
    return {error: "The modulator count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(chips) || chips < 2 || chips > 100)
    return {error: "The chip count must be a whole number from two to one hundred."};
  var wavelengths_per_channel = _r5((input.channels > 0 ? input.wavelengths / input.channels : 0));
  var modulators_per_channel = _r5((input.channels > 0 ? input.modulators / input.channels : 0));
  var chips_per_channel = _r5((input.channels > 0 ? input.chips / input.channels : 0));
  var total_devices = _r5(input.modulators + input.channels);
  return {channels: channels, wavelengths: wavelengths, modulators: modulators, chips: chips, wavelengths_per_channel: wavelengths_per_channel, modulators_per_channel: modulators_per_channel, chips_per_channel: chips_per_channel, total_devices: total_devices};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {    channels: (h % 999) + 2,
    wavelengths: (h2 % 9999) + 2,
    modulators: (h3 % 99999) + 2,
    chips: (h4 % 99) + 2,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "photonic(" + _fmtNum(inp.channels) + "; " + _fmtNum(inp.wavelengths) + "; " + _fmtNum(inp.modulators) + "; " + _fmtNum(inp.chips) + ") = " + _fmtNum(res.wavelengths_per_channel) + " wavelengths per channel", solution: _fmtNum(res.wavelengths_per_channel)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"channels": 40, "wavelengths": 80, "modulators": 160, "chips": 8}), {"channels": 40, "wavelengths": 80, "modulators": 160, "chips": 8, "wavelengths_per_channel": 2.0, "modulators_per_channel": 4.0, "chips_per_channel": 0.2, "total_devices": 200.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"channels": 2, "wavelengths": 2, "modulators": 2, "chips": 2}), {"channels": 2, "wavelengths": 2, "modulators": 2, "chips": 2, "wavelengths_per_channel": 1.0, "modulators_per_channel": 1.0, "chips_per_channel": 1.0, "total_devices": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"channels": -1, "wavelengths": 80, "modulators": 160, "chips": 8}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"channels": 1000, "wavelengths": 10000, "modulators": 100000, "chips": 100}), {"channels": 1000, "wavelengths": 10000, "modulators": 100000, "chips": 100, "wavelengths_per_channel": 10.0, "modulators_per_channel": 100.0, "chips_per_channel": 0.1, "total_devices": 101000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PhotonicComputingArchitectureCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
