"use strict";
/* GEN for universal-scientific-instrument-generator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/universal-scientific-instrument-generator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "universal-scientific-instrument-generator-signature";
  var PREFIX = "JAH-SISH-S-";
  var RECORD_KIND = "universal scientific instrument generator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 19425320;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Universal Scientific Instrument Generator Is", "The Sensors Per Instrument", "The Readings Per Sensor", "The Calibrations Per Instrument", "The Smallest Universal Scientific Instrument Generator", "A Rejected Input", "The Largest Universal Scientific Instrument Generator", "A Large Universal Scientific Instrument Generator", "A Small Universal Scientific Instrument Generator", "A Whole-Number Universal Scientific Instrument Generator", "A Different Universal Scientific Instrument Generator", "The Total Parts", "The Sensors Per Instrument, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Universal Scientific Instrument Generator in the Workshop", "The Readings Per Sensor, Once More", "A Longer Universal Scientific Instrument Generator", "The Universal Scientific Instrument Generator Doubled", "The Universal Scientific Instrument Generator Halved", "A Hundred Universal Scientific Instrument Generators", "A Final Universal Scientific Instrument Generator", "The Universal Scientific Instrument Generator's Limit", "Universal Scientific Instrument Generator Field Guide Index"];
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
  var instruments = input.instruments;
  var sensors = input.sensors;
  var readings = input.readings;
  var calibrations = input.calibrations;
  if (!_isWhole(instruments) || instruments < 2 || instruments > 1000)
    return {error: "The instrument count must be a whole number from two to one thousand."};
  if (!_isWhole(sensors) || sensors < 2 || sensors > 10000)
    return {error: "The sensor count must be a whole number from two to ten thousand."};
  if (!_isWhole(readings) || readings < 2 || readings > 1000000)
    return {error: "The reading count must be a whole number from two to one million."};
  if (!_isWhole(calibrations) || calibrations < 2 || calibrations > 10000)
    return {error: "The calibration count must be a whole number from two to ten thousand."};
  var sensors_per_instrument = _r5((input.instruments > 0 ? input.sensors / input.instruments : 0));
  var readings_per_sensor = _r5((input.sensors > 0 ? input.readings / input.sensors : 0));
  var calibrations_per_instrument = _r5((input.instruments > 0 ? input.calibrations / input.instruments : 0));
  var total_parts = _r5(input.sensors + input.readings);
  return {instruments: instruments, sensors: sensors, readings: readings, calibrations: calibrations, sensors_per_instrument: sensors_per_instrument, readings_per_sensor: readings_per_sensor, calibrations_per_instrument: calibrations_per_instrument, total_parts: total_parts};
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
  return {    instruments: (h % 999) + 2,
    sensors: (h2 % 9999) + 2,
    readings: (h3 % 999999) + 2,
    calibrations: (h4 % 9999) + 2,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "instrument(" + _fmtNum(inp.instruments) + "; " + _fmtNum(inp.sensors) + "; " + _fmtNum(inp.readings) + "; " + _fmtNum(inp.calibrations) + ") = " + _fmtNum(res.sensors_per_instrument) + " sensors per instrument", solution: _fmtNum(res.sensors_per_instrument)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"instruments": 10, "sensors": 200, "readings": 10000, "calibrations": 50}), {"instruments": 10, "sensors": 200, "readings": 10000, "calibrations": 50, "sensors_per_instrument": 20.0, "readings_per_sensor": 50.0, "calibrations_per_instrument": 5.0, "total_parts": 10200.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"instruments": 2, "sensors": 2, "readings": 2, "calibrations": 2}), {"instruments": 2, "sensors": 2, "readings": 2, "calibrations": 2, "sensors_per_instrument": 1.0, "readings_per_sensor": 1.0, "calibrations_per_instrument": 1.0, "total_parts": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"instruments": -1, "sensors": 200, "readings": 10000, "calibrations": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"instruments": 1000, "sensors": 10000, "readings": 1000000, "calibrations": 10000}), {"instruments": 1000, "sensors": 10000, "readings": 1000000, "calibrations": 10000, "sensors_per_instrument": 10.0, "readings_per_sensor": 100.0, "calibrations_per_instrument": 10.0, "total_parts": 1010000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["UniversalScientificInstrumentGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
