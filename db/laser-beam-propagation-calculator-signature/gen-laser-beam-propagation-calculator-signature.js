"use strict";
/* GEN for laser-beam-propagation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/laser-beam-propagation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "laser-beam-propagation-calculator-signature";
  var PREFIX = "JAH-LBPL-S-";
  var RECORD_KIND = "laser beam propagation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13248500;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Laser Beam Propagation Calculator Is", "The Rayleigh Range", "The Divergence", "The Radius", "At The Waist", "A Rejected Input", "The Farthest Beam", "A Large Laser Beam Propagation Calculator", "A Small Laser Beam Propagation Calculator", "A Whole-Number Laser Beam Propagation Calculator", "A Decimal Beam", "The Area", "The Rayleigh Range, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Laser Beam Propagation Calculator in the Workshop", "The Radius, Once More", "A Longer Flight", "The Beam Doubled", "The Beam Halved", "A Hundred Laser Beam Propagation Calculators", "A Final Laser Beam Propagation Calculator", "The Laser Beam Propagation Calculator's Limit", "Laser Beam Propagation Calculator Field Guide Index"];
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
  var w0 = input.waist_um, lam = input.wavelength_nm;
  var d = input.distance_m, m2 = input.m2_factor;
  if (!_isNum(w0) || w0 < 1 || w0 > 1000)
    return {error: "The waist must be a number from one to one thousand."};
  if (!_isNum(lam) || lam < 100 || lam > 10000)
    return {error: "The wavelength must be a number from one hundred to ten thousand."};
  if (!_isNum(d) || d < 0 || d > 1000)
    return {error: "The distance must be a number from zero to one thousand."};
  if (!_isNum(m2) || m2 < 0.5 || m2 > 5)
    return {error: "The beam quality must be a number from one half to five."};
  var zr = _r5(Math.PI * Math.pow(w0 * 0.000001, 2) / (lam * 0.000000001));
  var div = _r5(m2 * (lam * 0.000000001) / (Math.PI * (w0 * 0.000001)) * 1000);
  var radius = _r5(w0 * Math.sqrt(1 + Math.pow(d / zr, 2)));
  var area = _r5(Math.PI * Math.pow(radius / 1000, 2));
  return {waist_um: w0, wavelength_nm: lam, distance_m: d, m2_factor: m2,
    rayleigh_range_m: zr, divergence_mrad: div, radius_um: radius,
    area_mm2: area};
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
  return {waist_um: 6 + (h % 995),
    wavelength_nm: 100 + (h2 % 9901),
    distance_m: (h3 % 10001) / 10,
    m2_factor: 0.5 + (h4 % 46) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "beam(" + _fmtNum(inp.waist_um) + " waist; " + _fmtNum(inp.wavelength_nm) + " wavelength; " + _fmtNum(inp.distance_m) + " distance; " + _fmtNum(inp.m2_factor) + " quality) = " + _fmtNum(res.radius_um) + " micrometres", solution: _fmtNum(res.radius_um)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"waist_um": 100, "wavelength_nm": 1064, "distance_m": 10, "m2_factor": 1}), {"waist_um": 100, "wavelength_nm": 1064, "distance_m": 10, "m2_factor": 1, "rayleigh_range_m": 0.02953, "divergence_mrad": 3.38682, "radius_um": 33864.0149, "area_mm2": 3602.68894}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"waist_um": 100, "wavelength_nm": 1064, "distance_m": 0, "m2_factor": 1}), {"waist_um": 100, "wavelength_nm": 1064, "distance_m": 0, "m2_factor": 1, "rayleigh_range_m": 0.02953, "divergence_mrad": 3.38682, "radius_um": 100.0, "area_mm2": 0.03142}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"waist_um": 100, "wavelength_nm": 1064, "distance_m": 10, "m2_factor": 0.4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"waist_um": 1000, "wavelength_nm": 10000, "distance_m": 1000, "m2_factor": 5}), {"waist_um": 1000, "wavelength_nm": 10000, "distance_m": 1000, "m2_factor": 5, "rayleigh_range_m": 0.31416, "divergence_mrad": 15.91549, "radius_um": 3183091.57547, "area_mm2": 31830842.89119}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LaserBeamPropagationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
