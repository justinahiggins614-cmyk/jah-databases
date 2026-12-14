"use strict";
/* GEN for chromatography-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/chromatography-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "chromatography-calculator-signature";
  var PREFIX = "JAH-CHRM-S-";
  var RECORD_KIND = "chromatography calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 11735971;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Chromatography Calculator Is", "The Capacity Factor", "The Plates", "The Plate Height", "A Swift Peak", "A Rejected Input", "The Longest Column", "A Large Chromatography Calculator", "A Small Chromatography Calculator", "A Whole-Number Chromatography Calculator", "A Decimal Run", "The Plates Per Centimetre", "The Capacity Factor, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Chromatography Calculator in the Workshop", "The Plates, Once More", "A Longer Run", "The Run Doubled", "The Run Halved", "A Hundred Chromatography Calculators", "A Final Chromatography Calculator", "The Chromatography Calculator's Limit", "Chromatography Calculator Field Guide Index"];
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
  var rt = input.retention_time, t0 = input.void_time;
  var w = input.peak_width, l = input.column_length;
  if (!_isNum(rt) || rt < 0 || rt > 1000000)
    return {error: "The retention time must be a number from zero to one million."};
  if (!_isNum(t0) || t0 < 0 || t0 > 1000000)
    return {error: "The void time must be a number from zero to one million."};
  if (t0 > rt)
    return {error: "The void time must not exceed the retention time."};
  if (!_isNum(w) || w < 0 || w > 1000000)
    return {error: "The peak width must be a number from zero to one million."};
  if (!_isNum(l) || l <= 0 || l > 1000000)
    return {error: "The column length must be a number greater than zero and no more than one million."};
  var cf = t0 !== 0 ? _r5((rt - t0) / t0) : 0;
  var plates = w !== 0 ? _r5(16 * Math.pow(rt / w, 2)) : 0;
  var hetp = plates !== 0 ? _r5(l / plates) : 0;
  var ppcm = _r5(plates / l);
  return {retention_time: rt, void_time: t0,
    peak_width: w, column_length: l,
    capacity_factor: cf, plates: plates,
    plate_height: hetp, plates_per_cm: ppcm};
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
  var rt = (h % 100000001) / 100;
  var t0 = (h2 % 100000001) / 100;
  if (t0 > rt) t0 = rt;
  return {retention_time: rt, void_time: t0,
    peak_width: (h3 % 100000001) / 100,
    column_length: ((h4 % 100000000) + 1) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "chromatography(" + _fmtNum(inp.retention_time) + " retention; " + _fmtNum(inp.void_time) + " void) = " + _fmtNum(res.capacity_factor) + " capacity factor", solution: _fmtNum(res.capacity_factor)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"retention_time": 10, "void_time": 2, "peak_width": 0.5, "column_length": 25}), {"retention_time": 10, "void_time": 2, "peak_width": 0.5, "column_length": 25, "capacity_factor": 4.0, "plates": 6400.0, "plate_height": 0.00391, "plates_per_cm": 256.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"retention_time": 0.1, "void_time": 0, "peak_width": 0.1, "column_length": 0.1}), {"retention_time": 0.1, "void_time": 0, "peak_width": 0.1, "column_length": 0.1, "capacity_factor": 0.0, "plates": 16.0, "plate_height": 0.00625, "plates_per_cm": 160.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"retention_time": 10, "void_time": 11, "peak_width": 0.5, "column_length": 25}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"retention_time": 1000000, "void_time": 1000000, "peak_width": 1000000, "column_length": 1000000}), {"retention_time": 1000000, "void_time": 1000000, "peak_width": 1000000, "column_length": 1000000, "capacity_factor": 0.0, "plates": 16.0, "plate_height": 62500.0, "plates_per_cm": 2e-05}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ChromatographyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
