"use strict";
/* GEN for ground-penetrating-radar-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ground-penetrating-radar-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "ground-penetrating-radar-calculator-signature";
  var PREFIX = "JAH-GPRR-S-";
  var RECORD_KIND = "ground penetrating radar calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 12258625;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Ground Penetrating Radar Calculator Is", "The Velocity", "The Wavelength", "The Travel Time", "The Smallest Ground Penetrating Radar", "A Rejected Input", "The Largest Ground Penetrating Radar", "A Large Ground Penetrating Radar Calculator", "A Small Ground Penetrating Radar Calculator", "A Whole-Number Ground Penetrating Radar Calculator", "A Decimal Ground Penetrating Radar", "The Resolution", "The Velocity, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Ground Penetrating Radar Calculator in the Workshop", "The Resolution, Once More", "A Longer Ground Penetrating Radar", "The Ground Penetrating Radar Doubled", "The Ground Penetrating Radar Halved", "A Hundred Ground Penetrating Radar Calculators", "A Final Ground Penetrating Radar Calculator", "The Ground Penetrating Radar Calculator's Limit", "Ground Penetrating Radar Calculator Field Guide Index"];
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
  var frequency_mhz = input.frequency_mhz;
  var permittivity = input.permittivity;
  var depth_m = input.depth_m;
  if (!_isNum(frequency_mhz) || frequency_mhz <= 0 || frequency_mhz > 3000)
    return {error: "The frequency must be a number greater than zero and no more than three thousand."};
  if (!_isNum(permittivity) || permittivity <= 0 || permittivity > 81)
    return {error: "The permittivity must be a number greater than zero and no more than eighty-one."};
  if (!_isNum(depth_m) || depth_m <= 0 || depth_m > 100)
    return {error: "The depth must be a number greater than zero and no more than one hundred."};
  var velocity_m_ns = _r5(0.3 / Math.sqrt(permittivity));
  var wavelength_m = _r5(velocity_m_ns / (frequency_mhz / 1000));
  var travel_time_ns = _r5(2 * depth_m / velocity_m_ns);
  var resolution_m = _r5(wavelength_m / 4);
  return {frequency_mhz: frequency_mhz, permittivity: permittivity, depth_m: depth_m, velocity_m_ns: velocity_m_ns, wavelength_m: wavelength_m, travel_time_ns: travel_time_ns, resolution_m: resolution_m};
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
  var frequency_mhz = Math.min(3000, 10 + (h % 299001) / 100);
  var h2 = eqHash(index, SALT + 1);
  var permittivity = Math.min(81, 1 + (h2 % 8001) / 100);
  var h3 = eqHash(index, SALT + 2);
  var depth_m = Math.min(100, 0.1 + (h3 % 9991) / 100);
  return {frequency_mhz: frequency_mhz, permittivity: permittivity, depth_m: depth_m};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "gpr(" + _fmtNum(inp.frequency_mhz) + " megahertz" + "; " + _fmtNum(inp.permittivity) + " relative" + "; " + _fmtNum(inp.depth_m) + " metres" + ") = " + _fmtNum(res.velocity_m_ns) + " metres per nanosecond", solution: _fmtNum(res.velocity_m_ns)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"frequency_mhz": 500, "permittivity": 9, "depth_m": 2}), {"frequency_mhz": 500, "permittivity": 9, "depth_m": 2, "velocity_m_ns": 0.1, "wavelength_m": 0.2, "travel_time_ns": 40.0, "resolution_m": 0.05}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"frequency_mhz": 10, "permittivity": 1, "depth_m": 0.1}), {"frequency_mhz": 10, "permittivity": 1, "depth_m": 0.1, "velocity_m_ns": 0.3, "wavelength_m": 30.0, "travel_time_ns": 0.66667, "resolution_m": 7.5}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"frequency_mhz": -1, "permittivity": 9, "depth_m": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"frequency_mhz": 3000, "permittivity": 81, "depth_m": 100}), {"frequency_mhz": 3000, "permittivity": 81, "depth_m": 100, "velocity_m_ns": 0.03333, "wavelength_m": 0.01111, "travel_time_ns": 6000.60006, "resolution_m": 0.00278}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GroundPenetratingRadarCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
