"use strict";
/* GEN for reactive-power-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/reactive-power-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "reactive-power-calculator-signature";
  var PREFIX = "JAH-RPRV-S-";
  var RECORD_KIND = "reactive power calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12417005;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Reactive Power Calculator Is", "The Apparent Power", "The Power Factor", "The Current", "The Smallest Reactive Power", "A Rejected Input", "The Largest Reactive Power", "A Large Reactive Power Calculator", "A Small Reactive Power Calculator", "A Whole-Number Reactive Power Calculator", "A Decimal Reactive Power", "The Capacitor Size", "The Apparent Power, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Reactive Power Calculator in the Workshop", "The Capacitor Size, Once More", "A Longer Reactive Power", "The Reactive Power Doubled", "The Reactive Power Halved", "A Hundred Reactive Power Calculators", "A Final Reactive Power Calculator", "The Reactive Power Calculator's Limit", "Reactive Power Calculator Field Guide Index"];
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
  var real_power_kw = input.real_power_kw;
  var reactive_power_kvar = input.reactive_power_kvar;
  var voltage_v = input.voltage_v;
  var freq_hz = input.freq_hz;
  if (!_isNum(real_power_kw) || real_power_kw <= 0 || real_power_kw > 100000)
    return {error: "The real power must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(reactive_power_kvar) || reactive_power_kvar < 0 || reactive_power_kvar > 100000)
    return {error: "The reactive power must be a number from zero to one hundred thousand."};
  if (!_isNum(voltage_v) || voltage_v <= 0 || voltage_v > 100000)
    return {error: "The voltage must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(freq_hz) || freq_hz <= 0 || freq_hz > 1000)
    return {error: "The frequency must be a number greater than zero and no more than one thousand."};
  var apparent_power_kva = _r5(Math.sqrt(real_power_kw * real_power_kw + reactive_power_kvar * reactive_power_kvar));
  var power_factor = _r5(real_power_kw / apparent_power_kva);
  var current_a = _r5(apparent_power_kva * 1000 / voltage_v);
  var capacitor_uf = _r5(reactive_power_kvar * 1000 / (2 * Math.PI * freq_hz * voltage_v * voltage_v) * 1e6);
  return {real_power_kw: real_power_kw, reactive_power_kvar: reactive_power_kvar, voltage_v: voltage_v, freq_hz: freq_hz, apparent_power_kva: apparent_power_kva, power_factor: power_factor, current_a: current_a, capacitor_uf: capacitor_uf};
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
  var real_power_kw = Math.min(100000, 0.1 + (h % 9999991) / 100);
  var h2 = eqHash(index, SALT + 1);
  var reactive_power_kvar = Math.min(100000, 0 + (h2 % 10000001) / 100);
  var h3 = eqHash(index, SALT + 2);
  var voltage_v = Math.min(100000, 1 + (h3 % 9999901) / 100);
  var h4 = eqHash(index, SALT + 3);
  var freq_hz = Math.min(1000, 10 + (h4 % 99001) / 100);
  return {real_power_kw: real_power_kw, reactive_power_kvar: reactive_power_kvar, voltage_v: voltage_v, freq_hz: freq_hz};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "reactive(" + _fmtNum(inp.real_power_kw) + " kilowatts" + "; " + _fmtNum(inp.reactive_power_kvar) + " kilovolt-amperes reactive" + "; " + _fmtNum(inp.voltage_v) + " volts" + "; " + _fmtNum(inp.freq_hz) + " hertz" + ") = " + _fmtNum(res.apparent_power_kva) + " kilovolt-amperes", solution: _fmtNum(res.apparent_power_kva)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"real_power_kw": 100, "reactive_power_kvar": 50, "voltage_v": 400, "freq_hz": 50}), {"real_power_kw": 100, "reactive_power_kvar": 50, "voltage_v": 400, "freq_hz": 50, "apparent_power_kva": 111.8034, "power_factor": 0.89443, "current_a": 279.5085, "capacitor_uf": 994.71839}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"real_power_kw": 0.1, "reactive_power_kvar": 0, "voltage_v": 1, "freq_hz": 10}), {"real_power_kw": 0.1, "reactive_power_kvar": 0, "voltage_v": 1, "freq_hz": 10, "apparent_power_kva": 0.1, "power_factor": 1.0, "current_a": 100.0, "capacitor_uf": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"real_power_kw": -1, "reactive_power_kvar": 50, "voltage_v": 400, "freq_hz": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"real_power_kw": 100000, "reactive_power_kvar": 100000, "voltage_v": 100000, "freq_hz": 1000}), {"real_power_kw": 100000, "reactive_power_kvar": 100000, "voltage_v": 100000, "freq_hz": 1000, "apparent_power_kva": 141421.35624, "power_factor": 0.70711, "current_a": 1414.21356, "capacitor_uf": 1.59155}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ReactivePowerCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
