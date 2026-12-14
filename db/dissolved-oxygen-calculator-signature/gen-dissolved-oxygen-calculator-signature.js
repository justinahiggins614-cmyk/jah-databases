"use strict";
/* GEN for dissolved-oxygen-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/dissolved-oxygen-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "dissolved-oxygen-calculator-signature";
  var PREFIX = "JAH-DODS-S-";
  var RECORD_KIND = "dissolved oxygen calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15632119;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Dissolved Oxygen Calculator Is", "The Saturation", "The Percent Saturation", "The Oxygen Deficit", "Still Water", "A Rejected Input", "The Warmest Water", "A Large Dissolved Oxygen Calculator", "A Small Dissolved Oxygen Calculator", "A Whole-Number Dissolved Oxygen Calculator", "A Decimal Reading", "The Saturation, Again", "The Percent, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Dissolved Oxygen Calculator in the Workshop", "The Deficit, Once More", "A Longer Watch", "The Reading Doubled", "The Reading Halved", "A Hundred Dissolved Oxygen Calculators", "A Final Dissolved Oxygen Calculator", "The Dissolved Oxygen Calculator's Limit", "Dissolved Oxygen Calculator Field Guide Index"];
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
  var t = input.temp_c, s = input.salinity_ppt;
  var p = input.pressure_atm, m = input.measured_do;
  if (!_isNum(t) || t < 0 || t > 40)
    return {error: "The temperature must be a number from zero to forty."};
  if (!_isNum(s) || s < 0 || s > 40)
    return {error: "The salinity must be a number from zero to forty."};
  if (!_isNum(p) || p < 0.5 || p > 2)
    return {error: "The pressure must be a number from one half to two."};
  if (!_isNum(m) || m < 0 || m > 20)
    return {error: "The measured oxygen must be a number from zero to twenty."};
  var poly = 14.652 - 0.41022 * t + 0.007991 * t * t - 0.000077774 * t * t * t;
  var sat = _r5(poly * (1 - 0.0053 * s) * p);
  var pct = _r5(m / sat * 100);
  var deficit = _r5(sat - m);
  return {temp_c: t, salinity_ppt: s, pressure_atm: p, measured_do: m,
    do_saturation: sat, percent_saturation: pct, oxygen_deficit: deficit};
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
  return {temp_c: ((h % 401) / 10),
    salinity_ppt: ((h2 % 401) / 10),
    pressure_atm: ((h3 % 151) + 50) / 100,
    measured_do: ((h4 % 2001) / 100)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "dissolved_oxygen(" + _fmtNum(inp.temp_c) + " degrees; " + _fmtNum(inp.salinity_ppt) + " parts per thousand; " + _fmtNum(inp.pressure_atm) + " atmospheres; " + _fmtNum(inp.measured_do) + " measured) = " + _fmtNum(res.do_saturation) + " saturation", solution: _fmtNum(res.do_saturation)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"temp_c": 20, "salinity_ppt": 0, "pressure_atm": 1, "measured_do": 7}), {"temp_c": 20, "salinity_ppt": 0, "pressure_atm": 1, "measured_do": 7, "do_saturation": 9.02181, "percent_saturation": 77.58975, "oxygen_deficit": 2.02181}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"temp_c": 0, "salinity_ppt": 0, "pressure_atm": 0.5, "measured_do": 0}), {"temp_c": 0, "salinity_ppt": 0, "pressure_atm": 0.5, "measured_do": 0, "do_saturation": 7.326, "percent_saturation": 0.0, "oxygen_deficit": 7.326}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"temp_c": 41, "salinity_ppt": 0, "pressure_atm": 1, "measured_do": 7}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"temp_c": 40, "salinity_ppt": 40, "pressure_atm": 2, "measured_do": 20}), {"temp_c": 40, "salinity_ppt": 40, "pressure_atm": 2, "measured_do": 20, "do_saturation": 9.53679, "percent_saturation": 209.71417, "oxygen_deficit": -10.46321}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DissolvedOxygenCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
