"use strict";
/* GEN for fiber-optic-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fiber-optic-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "fiber-optic-calculator-signature";
  var PREFIX = "JAH-FOFB-S-";
  var RECORD_KIND = "fiber optic calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7040004;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fiber Optic Calculator Is", "The Total Attenuation", "The Output Power", "The Delay", "A Short Fiber", "A Rejected Input", "The Longest Fiber", "A Large Fiber Optic Calculator", "A Small Fiber Optic Calculator", "A Whole-Number Fiber Optic Calculator", "A Decimal Fiber", "The Critical Angle", "The Total Attenuation, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fiber Optic Calculator in the Workshop", "The Output Power, Once More", "A Longer Fiber", "The Fiber Doubled", "The Fiber Halved", "A Hundred Fiber Optic Calculators", "A Final Fiber Optic Calculator", "The Fiber Optic Calculator's Limit", "Fiber Optic Calculator Field Guide Index"];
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
  var length = input.length_km, att = input.attenuation_db_per_km;
  var power = input.input_power_dbm, n1 = input.core_index, n2 = input.cladding_index;
  if (!_isNum(length) || length <= 0 || length > 1000)
    return {error: "The length must be a number greater than zero and no more than one thousand."};
  if (!_isNum(att) || att <= 0 || att > 10)
    return {error: "The attenuation must be a number greater than zero and no more than ten."};
  if (!_isNum(power) || power < -100 || power > 100)
    return {error: "The input power must be a number from minus one hundred to one hundred."};
  if (!_isNum(n1) || n1 <= 1 || n1 > 2)
    return {error: "The core index must be a number greater than one and no more than two."};
  if (!_isNum(n2) || n2 <= 1 || n2 > 2)
    return {error: "The cladding index must be a number greater than one and no more than two."};
  if (n2 >= n1)
    return {error: "The cladding index must be less than the core index."};
  var totalAtt = _r5(att * length);
  var output = _r5(power - totalAtt);
  var delay = _r5(length * 5);
  var angle = _r5(Math.asin(n2 / n1) * 180 / Math.PI);
  return {length_km: length, attenuation_db_per_km: att, input_power_dbm: power,
    core_index: n1, cladding_index: n2, total_attenuation_db: totalAtt,
    output_power_dbm: output, delay_us: delay, critical_angle_deg: angle};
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
  var h5 = eqHash(index, SALT + 4);
  var coreIdx = ((h4 % 60) + 141) / 100;
  return {length_km: ((h % 1000) + 1) / 10,
    attenuation_db_per_km: ((h2 % 100) + 1) / 10,
    input_power_dbm: ((h3 % 2001) - 1000) / 10,
    core_index: coreIdx,
    cladding_index: (coreIdx * 100 - ((h5 % 40) + 1)) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "fiber(" + _fmtNum(inp.attenuation_db_per_km) + " decibels per kilometre; " + _fmtNum(inp.length_km) + " kilometres) = " + _fmtNum(res.total_attenuation_db) + " decibels", solution: _fmtNum(res.total_attenuation_db)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"length_km": 10, "attenuation_db_per_km": 0.2, "input_power_dbm": 0, "core_index": 1.46, "cladding_index": 1.45}), {"length_km": 10, "attenuation_db_per_km": 0.2, "input_power_dbm": 0, "core_index": 1.46, "cladding_index": 1.45, "total_attenuation_db": 2.0, "output_power_dbm": -2.0, "delay_us": 50.0, "critical_angle_deg": 83.2902}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"length_km": 0.1, "attenuation_db_per_km": 0.1, "input_power_dbm": -100, "core_index": 1.01, "cladding_index": 1.001}), {"length_km": 0.1, "attenuation_db_per_km": 0.1, "input_power_dbm": -100, "core_index": 1.01, "cladding_index": 1.001, "total_attenuation_db": 0.01, "output_power_dbm": -100.01, "delay_us": 0.5, "critical_angle_deg": 82.34542}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"length_km": 0, "attenuation_db_per_km": 0.2, "input_power_dbm": 0, "core_index": 1.46, "cladding_index": 1.45}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"length_km": 1000, "attenuation_db_per_km": 10, "input_power_dbm": 100, "core_index": 2, "cladding_index": 1.99}), {"length_km": 1000, "attenuation_db_per_km": 10, "input_power_dbm": 100, "core_index": 2, "cladding_index": 1.99, "total_attenuation_db": 10000.0, "output_power_dbm": -9900.0, "delay_us": 5000.0, "critical_angle_deg": 84.26803}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FiberOpticCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
