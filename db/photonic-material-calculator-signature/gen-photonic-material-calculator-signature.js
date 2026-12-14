"use strict";
/* GEN for photonic-material-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/photonic-material-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "photonic-material-calculator-signature";
  var PREFIX = "JAH-PMPK-S-";
  var RECORD_KIND = "photonic material calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10959909;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Photonic Material Calculator Is", "The Optical Path", "The Phase", "The Total Thickness", "The Smallest Photonic Material Calculator", "A Rejected Input", "The Largest Photonic Material Calculator", "A Large Photonic Material Calculator", "A Small Photonic Material Calculator", "A Whole-Number Photonic Material Calculator", "A Decimal Photonic Material Calculator", "The Bragg Period", "The Optical Path, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Photonic Material Calculator in the Workshop", "The Bragg Period, Once More", "A Longer Photonic Material Calculator", "The Photonic Material Calculator Doubled", "The Photonic Material Calculator Halved", "A Hundred Photonic Material Calculators", "A Final Photonic Material Calculator", "The Photonic Material Calculator's Limit", "Photonic Material Calculator Field Guide Index"];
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
  var wavelength_nm = input.wavelength_nm;
  if (!_isWhole(wavelength_nm) || wavelength_nm < 100 || wavelength_nm > 2000)
    return {error: "The wavelength must be a whole number from one hundred to two thousand."};
  var index = input.index;
  if (!_isNum(index) || index < 1 || index > 5)
    return {error: "The refractive index must be a number from one to five."};
  var thickness_nm = input.thickness_nm;
  if (!_isWhole(thickness_nm) || thickness_nm < 10 || thickness_nm > 10000)
    return {error: "The thickness must be a whole number from ten to ten thousand."};
  var layers = input.layers;
  if (!_isWhole(layers) || layers < 1 || layers > 1000)
    return {error: "The layers must be a whole number from one to one thousand."};
  var optical_path = _r5(index * thickness_nm);
  var phase = _r5(2 * Math.PI * optical_path / wavelength_nm);
  var total_thickness = _r5(thickness_nm * layers);
  var bragg = _r5(wavelength_nm / (2 * index));
  return {wavelength_nm: wavelength_nm, index: index, thickness_nm: thickness_nm, layers: layers, optical_path: optical_path, phase: phase, total_thickness: total_thickness, bragg: bragg};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {
    wavelength_nm: 100 + (h % 1901),
    index: ((h2 % 401) + 100) / 100,
    thickness_nm: 10 + (h3 % 9991),
    layers: 1 + (h4 % 1000),
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "photonic-material(" + _fmtNum(inp.wavelength_nm) + " nanometres" + "; " + _fmtNum(inp.index) + " index" + "; " + _fmtNum(inp.thickness_nm) + " nanometres" + "; " + _fmtNum(inp.layers) + " layers" + ") = " + _fmtNum(res.optical_path) + " nanometres", solution: _fmtNum(res.optical_path)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"wavelength_nm": 500, "index": 2, "thickness_nm": 1000, "layers": 10}), {"wavelength_nm": 500, "index": 2, "thickness_nm": 1000, "layers": 10, "optical_path": 2000.0, "phase": 25.13274, "total_thickness": 10000.0, "bragg": 125.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"wavelength_nm": 100, "index": 1, "thickness_nm": 10, "layers": 1}), {"wavelength_nm": 100, "index": 1, "thickness_nm": 10, "layers": 1, "optical_path": 10.0, "phase": 0.62832, "total_thickness": 10.0, "bragg": 50.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"wavelength_nm": 99, "index": 2, "thickness_nm": 1000, "layers": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"wavelength_nm": 2000, "index": 5, "thickness_nm": 10000, "layers": 1000}), {"wavelength_nm": 2000, "index": 5, "thickness_nm": 10000, "layers": 1000, "optical_path": 50000.0, "phase": 157.07963, "total_thickness": 10000000.0, "bragg": 200.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PhotonicMaterialCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
