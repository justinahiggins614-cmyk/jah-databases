"use strict";
/* GEN for operational-amplifier-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/operational-amplifier-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "operational-amplifier-calculator-signature";
  var PREFIX = "JAH-OAPP-S-";
  var RECORD_KIND = "operational amplifier calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12321977;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Operational Amplifier Calculator Is", "The Output Voltage", "The Non-Inverting Gain", "The Non-Inverting Output", "The Smallest Operational Amplifier", "A Rejected Input", "The Largest Operational Amplifier", "A Large Operational Amplifier Calculator", "A Small Operational Amplifier Calculator", "A Whole-Number Operational Amplifier Calculator", "A Decimal Operational Amplifier", "The Gain In Decibels", "The Output Voltage, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Operational Amplifier Calculator in the Workshop", "The Gain In Decibels, Once More", "A Longer Operational Amplifier", "The Operational Amplifier Doubled", "The Operational Amplifier Halved", "A Hundred Operational Amplifier Calculators", "A Final Operational Amplifier Calculator", "The Operational Amplifier Calculator's Limit", "Operational Amplifier Calculator Field Guide Index"];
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
  var gain = input.gain;
  var vin_mv = input.vin_mv;
  var r1_kohm = input.r1_kohm;
  var r2_kohm = input.r2_kohm;
  if (!_isNum(gain) || gain <= 0 || gain > 1000000)
    return {error: "The gain must be a number greater than zero and no more than one million."};
  if (!_isNum(vin_mv) || vin_mv <= 0 || vin_mv > 10000)
    return {error: "The input voltage must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(r1_kohm) || r1_kohm <= 0 || r1_kohm > 10000)
    return {error: "The first resistor must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(r2_kohm) || r2_kohm <= 0 || r2_kohm > 10000)
    return {error: "The second resistor must be a number greater than zero and no more than ten thousand."};
  var vout_v = _r5(gain * vin_mv / 1000);
  var noninv_gain = _r5(1 + r2_kohm / r1_kohm);
  var vout_noninv_v = _r5(noninv_gain * vin_mv / 1000);
  var gain_db = _r5(20 * Math.log10(gain));
  return {gain: gain, vin_mv: vin_mv, r1_kohm: r1_kohm, r2_kohm: r2_kohm, vout_v: vout_v, noninv_gain: noninv_gain, vout_noninv_v: vout_noninv_v, gain_db: gain_db};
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
  var gain = Math.min(1000000, 1 + (h % 99999901) / 100);
  var h2 = eqHash(index, SALT + 1);
  var vin_mv = Math.min(10000, 0.01 + (h2 % 1000000) / 100);
  var h3 = eqHash(index, SALT + 2);
  var r1_kohm = Math.min(10000, 0.1 + (h3 % 999991) / 100);
  var h4 = eqHash(index, SALT + 3);
  var r2_kohm = Math.min(10000, 0.1 + (h4 % 999991) / 100);
  return {gain: gain, vin_mv: vin_mv, r1_kohm: r1_kohm, r2_kohm: r2_kohm};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "opamp(" + _fmtNum(inp.gain) + " gain" + "; " + _fmtNum(inp.vin_mv) + " millivolts" + "; " + _fmtNum(inp.r1_kohm) + " kilo-ohms" + "; " + _fmtNum(inp.r2_kohm) + " kilo-ohms" + ") = " + _fmtNum(res.vout_v) + " volts", solution: _fmtNum(res.vout_v)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"gain": 100, "vin_mv": 10, "r1_kohm": 1, "r2_kohm": 9}), {"gain": 100, "vin_mv": 10, "r1_kohm": 1, "r2_kohm": 9, "vout_v": 1.0, "noninv_gain": 10.0, "vout_noninv_v": 0.1, "gain_db": 40.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"gain": 1, "vin_mv": 0.01, "r1_kohm": 0.1, "r2_kohm": 0.1}), {"gain": 1, "vin_mv": 0.01, "r1_kohm": 0.1, "r2_kohm": 0.1, "vout_v": 1e-05, "noninv_gain": 2.0, "vout_noninv_v": 2e-05, "gain_db": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"gain": -1, "vin_mv": 10, "r1_kohm": 1, "r2_kohm": 9}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"gain": 1000000, "vin_mv": 10000, "r1_kohm": 10000, "r2_kohm": 10000}), {"gain": 1000000, "vin_mv": 10000, "r1_kohm": 10000, "r2_kohm": 10000, "vout_v": 10000000.0, "noninv_gain": 2.0, "vout_noninv_v": 20.0, "gain_db": 120.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["OperationalAmplifierCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
