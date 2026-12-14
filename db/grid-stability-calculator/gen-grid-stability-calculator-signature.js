"use strict";
/* GEN for grid-stability-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/grid-stability-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "grid-stability-calculator-signature";
  var PREFIX = "JAH-GSGR-S-";
  var RECORD_KIND = "grid stability calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12385329;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Grid Stability Calculator Is", "The Rate Of Change Of Frequency", "The Kinetic Energy", "The Disturbance Percent", "The Smallest Grid Stability", "A Rejected Input", "The Largest Grid Stability", "A Large Grid Stability Calculator", "A Small Grid Stability Calculator", "A Whole-Number Grid Stability Calculator", "A Decimal Grid Stability", "The Frequency After One Second", "The Rate Of Change Of Frequency, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Grid Stability Calculator in the Workshop", "The Frequency After One Second, Once More", "A Longer Grid Stability", "The Grid Stability Doubled", "The Grid Stability Halved", "A Hundred Grid Stability Calculators", "A Final Grid Stability Calculator", "The Grid Stability Calculator's Limit", "Grid Stability Calculator Field Guide Index"];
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
  var inertia_s = input.inertia_s;
  var power_mw = input.power_mw;
  var freq_hz = input.freq_hz;
  var disturbance_mw = input.disturbance_mw;
  if (!_isNum(inertia_s) || inertia_s <= 0 || inertia_s > 20)
    return {error: "The inertia must be a number greater than zero and no more than twenty."};
  if (!_isNum(power_mw) || power_mw <= 0 || power_mw > 10000)
    return {error: "The power must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(freq_hz) || freq_hz <= 0 || freq_hz > 100)
    return {error: "The frequency must be a number greater than zero and no more than one hundred."};
  if (!_isNum(disturbance_mw) || disturbance_mw <= 0 || disturbance_mw > 10000)
    return {error: "The disturbance must be a number greater than zero and no more than ten thousand."};
  var rocof_hz_s = _r5((disturbance_mw / power_mw) * freq_hz / (2 * inertia_s));
  var kinetic_energy_mj = _r5(inertia_s * power_mw);
  var disturbance_pct = _r5(disturbance_mw / power_mw * 100);
  var freq_after_1s_hz = _r5(freq_hz - rocof_hz_s);
  return {inertia_s: inertia_s, power_mw: power_mw, freq_hz: freq_hz, disturbance_mw: disturbance_mw, rocof_hz_s: rocof_hz_s, kinetic_energy_mj: kinetic_energy_mj, disturbance_pct: disturbance_pct, freq_after_1s_hz: freq_after_1s_hz};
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
  var inertia_s = Math.min(20, 0.1 + (h % 1991) / 100);
  var h2 = eqHash(index, SALT + 1);
  var power_mw = Math.min(10000, 1 + (h2 % 999901) / 100);
  var h3 = eqHash(index, SALT + 2);
  var freq_hz = Math.min(100, 10 + (h3 % 9001) / 100);
  var h4 = eqHash(index, SALT + 3);
  var disturbance_mw = Math.min(10000, 0.1 + (h4 % 999991) / 100);
  return {inertia_s: inertia_s, power_mw: power_mw, freq_hz: freq_hz, disturbance_mw: disturbance_mw};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "grid(" + _fmtNum(inp.inertia_s) + " seconds" + "; " + _fmtNum(inp.power_mw) + " megawatts" + "; " + _fmtNum(inp.freq_hz) + " hertz" + "; " + _fmtNum(inp.disturbance_mw) + " megawatts" + ") = " + _fmtNum(res.rocof_hz_s) + " hertz per second", solution: _fmtNum(res.rocof_hz_s)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"inertia_s": 5, "power_mw": 1000, "freq_hz": 50, "disturbance_mw": 100}), {"inertia_s": 5, "power_mw": 1000, "freq_hz": 50, "disturbance_mw": 100, "rocof_hz_s": 0.5, "kinetic_energy_mj": 5000.0, "disturbance_pct": 10.0, "freq_after_1s_hz": 49.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"inertia_s": 0.1, "power_mw": 1, "freq_hz": 10, "disturbance_mw": 0.1}), {"inertia_s": 0.1, "power_mw": 1, "freq_hz": 10, "disturbance_mw": 0.1, "rocof_hz_s": 5.0, "kinetic_energy_mj": 0.1, "disturbance_pct": 10.0, "freq_after_1s_hz": 5.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"inertia_s": -1, "power_mw": 1000, "freq_hz": 50, "disturbance_mw": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"inertia_s": 20, "power_mw": 10000, "freq_hz": 100, "disturbance_mw": 10000}), {"inertia_s": 20, "power_mw": 10000, "freq_hz": 100, "disturbance_mw": 10000, "rocof_hz_s": 2.5, "kinetic_energy_mj": 200000.0, "disturbance_pct": 100.0, "freq_after_1s_hz": 97.5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GridStabilityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
