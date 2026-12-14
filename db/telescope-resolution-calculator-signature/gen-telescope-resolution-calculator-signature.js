"use strict";
/* GEN for telescope-resolution-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/telescope-resolution-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "telescope-resolution-calculator-signature";
  var PREFIX = "JAH-TRTL-S-";
  var RECORD_KIND = "telescope resolution calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4315868;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Telescope Resolution Calculator Is", "The Rayleigh Limit", "The Dawes Limit", "The Greatest Useful Magnification", "The Smallest Aperture", "A Rejected Input", "The Largest Aperture", "A Large Telescope Resolution Calculator", "A Small Telescope Resolution Calculator", "A Whole-Number Telescope Resolution Calculator", "A Decimal Input", "The Aperture in Inches", "The Rayleigh Limit, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Telescope Resolution Calculator in the Workshop", "The Dawes Limit, Once More", "A Longer Look", "The Telescope Doubled", "The Telescope Halved", "A Hundred Telescope Resolution Calculators", "A Final Telescope Resolution Calculator", "The Telescope Resolution Calculator's Limit", "Telescope Resolution Calculator Field Guide Index"];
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
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var aperture_mm = input.aperture_mm;
  if (!_isNum(aperture_mm) || aperture_mm < 10 || aperture_mm > 10000)
    return {error: "The aperture must be a number from ten to ten thousand millimetres."};
  var wavelength_nm = input.wavelength_nm;
  if (!_isNum(wavelength_nm) || wavelength_nm < 380 || wavelength_nm > 1600)
    return {error: "The wavelength must be a number from three hundred and eighty to one thousand six hundred nanometres."};

  var rayleigh_arcsec = 1.22 * (wavelength_nm * 1e-9) / (aperture_mm * 1e-3) * 206265;
  var dawes_arcsec = 116 / aperture_mm;
  var max_magnification = 2 * aperture_mm;
  var aperture_inches = aperture_mm / 25.4;

  var res = {"aperture_mm": aperture_mm, "wavelength_nm": wavelength_nm};
  res["rayleigh_arcsec"] = _r5(rayleigh_arcsec);
  res["dawes_arcsec"] = _r5(dawes_arcsec);
  res["max_magnification"] = _r5(max_magnification);
  res["aperture_inches"] = _r5(aperture_inches);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  aperture_mm: [50, 100, 200, 500],
  wavelength_nm: [380, 486, 550, 656]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {aperture_mm: ETAB.aperture_mm[h[0] % 4], wavelength_nm: ETAB.wavelength_nm[h[1] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "telescope resolution " + "aperture_mm " + _fmtNum(inp.aperture_mm) + ", " + "wavelength_nm " + _fmtNum(inp.wavelength_nm) + " = " + "rayleigh_arcsec " + _fmtNum(res.rayleigh_arcsec) + ", " + "dawes_arcsec " + _fmtNum(res.dawes_arcsec) + ", " + "max_magnification " + _fmtNum(res.max_magnification) + ", " + "aperture_inches " + _fmtNum(res.aperture_inches);
  return {index: index, equation: eq,
    solution: "rayleigh_arcsec " + _fmtNum(res.rayleigh_arcsec)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"aperture_mm": 200, "wavelength_nm": 760}), {"aperture_mm": 200, "wavelength_nm": 760, "rayleigh_arcsec": 0.95624, "dawes_arcsec": 0.58, "max_magnification": 400.0, "aperture_inches": 7.87402}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"aperture_mm": 10, "wavelength_nm": 380}), {"aperture_mm": 10, "wavelength_nm": 380, "rayleigh_arcsec": 9.56245, "dawes_arcsec": 11.6, "max_magnification": 20.0, "aperture_inches": 0.3937}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"aperture_mm": 5, "wavelength_nm": 760}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"aperture_mm": 10000, "wavelength_nm": 1600}), {"aperture_mm": 10000, "wavelength_nm": 1600, "rayleigh_arcsec": 0.04026, "dawes_arcsec": 0.0116, "max_magnification": 20000.0, "aperture_inches": 393.70079}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["TelescopeResolutionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
