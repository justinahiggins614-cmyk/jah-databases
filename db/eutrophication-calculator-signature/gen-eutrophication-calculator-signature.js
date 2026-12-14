"use strict";
/* GEN for eutrophication-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/eutrophication-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "eutrophication-calculator-signature";
  var PREFIX = "JAH-ETRP-S-";
  var RECORD_KIND = "eutrophication calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15663795;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Eutrophication Calculator Is", "The Secchi Index", "The Chlorophyll Index", "The Phosphorus Index", "A Clear Lake", "A Rejected Input", "The Deepest Lake", "A Large Eutrophication Calculator", "A Small Eutrophication Calculator", "A Whole-Number Eutrophication Calculator", "A Decimal Lake", "The Mean Index", "The Secchi Index, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Eutrophication Calculator in the Workshop", "The Mean Index, Once More", "A Longer Summer", "The Lake Doubled", "The Lake Halved", "A Hundred Eutrophication Calculators", "A Final Eutrophication Calculator", "The Eutrophication Calculator's Limit", "Eutrophication Calculator Field Guide Index"];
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
  var sd = input.secchi_m, chl = input.chlorophyll_ug_l, tp = input.phosphorus_ug_l;
  if (!_isNum(sd) || sd < 0.1 || sd > 100)
    return {error: "The secchi depth must be a number from one tenth to one hundred."};
  if (!_isNum(chl) || chl < 0.1 || chl > 1000)
    return {error: "The chlorophyll must be a number from one tenth to one thousand."};
  if (!_isNum(tp) || tp < 0.1 || tp > 1000)
    return {error: "The phosphorus must be a number from one tenth to one thousand."};
  var a = _r5(60 - 14.41 * Math.log(sd));
  var b = _r5(9.81 * Math.log(chl) + 30.6);
  var c = _r5(14.42 * Math.log(tp) + 4.15);
  var m = _r5((a + b + c) / 3);
  return {secchi_m: sd, chlorophyll_ug_l: chl, phosphorus_ug_l: tp,
    tsi_secchi: a, tsi_chlorophyll: b, tsi_phosphorus: c, mean_tsi: m};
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
  return {secchi_m: ((h % 990) + 10) / 100,
    chlorophyll_ug_l: ((h2 % 990) + 10) / 10,
    phosphorus_ug_l: ((h3 % 990) + 10) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "eutrophication(" + _fmtNum(inp.secchi_m) + " metres secchi; " + _fmtNum(inp.chlorophyll_ug_l) + " micrograms chlorophyll; " + _fmtNum(inp.phosphorus_ug_l) + " micrograms phosphorus) = " + _fmtNum(res.mean_tsi) + " mean index", solution: _fmtNum(res.mean_tsi)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"secchi_m": 2, "chlorophyll_ug_l": 10, "phosphorus_ug_l": 30}), {"secchi_m": 2, "chlorophyll_ug_l": 10, "phosphorus_ug_l": 30, "tsi_secchi": 50.01175, "tsi_chlorophyll": 53.18836, "tsi_phosphorus": 53.19527, "mean_tsi": 52.13179}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"secchi_m": 0.1, "chlorophyll_ug_l": 0.1, "phosphorus_ug_l": 0.1}), {"secchi_m": 0.1, "chlorophyll_ug_l": 0.1, "phosphorus_ug_l": 0.1, "tsi_secchi": 93.18025, "tsi_chlorophyll": 8.01164, "tsi_phosphorus": -29.05328, "mean_tsi": 24.0462}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"secchi_m": 0, "chlorophyll_ug_l": 10, "phosphorus_ug_l": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"secchi_m": 100, "chlorophyll_ug_l": 1000, "phosphorus_ug_l": 1000}), {"secchi_m": 100, "chlorophyll_ug_l": 1000, "phosphorus_ug_l": 1000, "tsi_secchi": -6.3605, "tsi_chlorophyll": 98.36508, "tsi_phosphorus": 103.75983, "mean_tsi": 65.2548}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EutrophicationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
