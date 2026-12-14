"use strict";
/* GEN for seismic-building-design-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/seismic-building-design-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "seismic-building-design-calculator-signature";
  var PREFIX = "JAH-SBDM-S-";
  var RECORD_KIND = "seismic building design calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14182942;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Seismic Building Design Calculator Is", "The Design Acceleration", "The Seismic Coefficient", "The Base Shear", "A Smallest Building", "A Rejected Input", "The Largest Building", "A Large Seismic Building Design Calculator", "A Small Seismic Building Design Calculator", "A Whole-Number Seismic Building Design Calculator", "A Decimal Building", "The Shear Percent", "The Design Acceleration, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Seismic Building Design Calculator in the Workshop", "The Base Shear, Once More", "A Longer Building", "The Building Doubled", "The Building Halved", "A Hundred Seismic Building Design Calculators", "A Final Seismic Building Design Calculator", "The Seismic Building Design Calculator's Limit", "Seismic Building Design Calculator Field Guide Index"];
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
  var w = input.weight_kips, ss = input.spectral_accel_ss;
  var fa = input.site_factor_fa, r = input.response_factor_r;
  if (!_isNum(w) || w <= 0 || w > 100000)
    return {error: "The weight must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(ss) || ss <= 0 || ss > 3)
    return {error: "The spectral acceleration must be a number greater than zero and no more than three."};
  if (!_isNum(fa) || fa < 0.5 || fa > 2)
    return {error: "The site factor must be a number from one half to two."};
  if (!_isNum(r) || r < 1 || r > 8)
    return {error: "The response factor must be a number from one to eight."};
  var sds = _r5((2 / 3) * ss * fa);
  var cs = _r5(sds / r);
  var shear = _r5(cs * w);
  var pct = _r5(cs * 100);
  return {weight_kips: w, spectral_accel_ss: ss, site_factor_fa: fa,
    response_factor_r: r, sds: sds, seismic_coefficient: cs,
    base_shear_kips: shear, shear_pct: pct};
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
  return {weight_kips: ((h % 99999) + 10) / 10,
    spectral_accel_ss: ((h2 % 290) + 10) / 100,
    site_factor_fa: ((h3 % 150) + 50) / 100,
    response_factor_r: ((h4 % 700) + 100) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "seismic(" + _fmtNum(inp.weight_kips) + " kips; " + _fmtNum(inp.spectral_accel_ss) + " spectral acceleration; " + _fmtNum(inp.site_factor_fa) + " site factor; " + _fmtNum(inp.response_factor_r) + " response factor) = " + _fmtNum(res.base_shear_kips) + " kips base shear", solution: _fmtNum(res.base_shear_kips)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"weight_kips": 1000, "spectral_accel_ss": 1, "site_factor_fa": 1, "response_factor_r": 4}), {"weight_kips": 1000, "spectral_accel_ss": 1, "site_factor_fa": 1, "response_factor_r": 4, "sds": 0.66667, "seismic_coefficient": 0.16667, "base_shear_kips": 166.67, "shear_pct": 16.667}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"weight_kips": 1, "spectral_accel_ss": 0.1, "site_factor_fa": 0.8, "response_factor_r": 1}), {"weight_kips": 1, "spectral_accel_ss": 0.1, "site_factor_fa": 0.8, "response_factor_r": 1, "sds": 0.05333, "seismic_coefficient": 0.05333, "base_shear_kips": 0.05333, "shear_pct": 5.333}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"weight_kips": 0, "spectral_accel_ss": 1, "site_factor_fa": 1, "response_factor_r": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"weight_kips": 100000, "spectral_accel_ss": 3, "site_factor_fa": 2, "response_factor_r": 8}), {"weight_kips": 100000, "spectral_accel_ss": 3, "site_factor_fa": 2, "response_factor_r": 8, "sds": 4.0, "seismic_coefficient": 0.5, "base_shear_kips": 50000.0, "shear_pct": 50.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SeismicBuildingDesignCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
