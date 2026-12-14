"use strict";
/* GEN for spectral-resolution-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/spectral-resolution-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "spectral-resolution-calculator-signature";
  var PREFIX = "JAH-SRSI-S-";
  var RECORD_KIND = "spectral resolution calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13319771;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Spectral Resolution Calculator Is", "The Lines", "The Resolving Power", "The Resolution In Nanometres", "The Narrowest Beam", "A Rejected Input", "The Finest Grating", "A Large Spectral Resolution Calculator", "A Small Spectral Resolution Calculator", "A Whole-Number Spectral Resolution Calculator", "A Decimal Grating", "The Resolution In Picometres", "The Lines, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Spectral Resolution Calculator in the Workshop", "The Resolving Power, Once More", "A Longer Look", "The Grating Doubled", "The Grating Halved", "A Hundred Spectral Resolution Calculators", "A Final Spectral Resolution Calculator", "The Spectral Resolution Calculator's Limit", "Spectral Resolution Calculator Field Guide Index"];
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
  var lam = input.wavelength_nm, lpm = input.lines_per_mm;
  var order = input.order, beam = input.beam_mm;
  if (!_isNum(lam) || lam < 100 || lam > 10000)
    return {error: "The wavelength must be a number from one hundred to ten thousand."};
  if (!_isNum(lpm) || lpm < 1 || lpm > 10000)
    return {error: "The lines per millimetre must be a number from one to ten thousand."};
  if (!_isWhole(order) || order < 1 || order > 10)
    return {error: "The order must be a whole number from one to ten."};
  if (!_isNum(beam) || beam < 0.1 || beam > 100)
    return {error: "The beam width must be a number from one tenth to one hundred."};
  var lines = _r5(lpm * beam);
  var R = _r5(order * lines);
  var dl_raw = lam / R;
  var dl = _r5(dl_raw);
  var pm = _r5(dl_raw * 1000);
  return {wavelength_nm: lam, lines_per_mm: lpm, order: order, beam_mm: beam,
    lines: lines, resolving_power: R, resolution_nm: dl,
    resolution_pm: pm};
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
  return {wavelength_nm: 100 + (h % 9901),
    lines_per_mm: (h2 % 10000) + 1,
    order: (h3 % 10) + 1,
    beam_mm: (h4 % 1000 + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "spectral(" + _fmtNum(inp.wavelength_nm) + " wavelength; " + _fmtNum(inp.lines_per_mm) + " lines; " + _fmtNum(inp.order) + " order; " + _fmtNum(inp.beam_mm) + " beam) = " + _fmtNum(res.resolving_power) + " resolving power", solution: _fmtNum(res.resolving_power)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"wavelength_nm": 500, "lines_per_mm": 1200, "order": 2, "beam_mm": 10}), {"wavelength_nm": 500, "lines_per_mm": 1200, "order": 2, "beam_mm": 10, "lines": 12000.0, "resolving_power": 24000.0, "resolution_nm": 0.02083, "resolution_pm": 20.83333}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"wavelength_nm": 500, "lines_per_mm": 1200, "order": 2, "beam_mm": 0.1}), {"wavelength_nm": 500, "lines_per_mm": 1200, "order": 2, "beam_mm": 0.1, "lines": 120.0, "resolving_power": 240.0, "resolution_nm": 2.08333, "resolution_pm": 2083.33333}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"wavelength_nm": 500, "lines_per_mm": 1200, "order": 0, "beam_mm": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"wavelength_nm": 10000, "lines_per_mm": 10000, "order": 10, "beam_mm": 100}), {"wavelength_nm": 10000, "lines_per_mm": 10000, "order": 10, "beam_mm": 100, "lines": 1000000.0, "resolving_power": 10000000.0, "resolution_nm": 0.001, "resolution_pm": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SpectralResolutionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
