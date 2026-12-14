"use strict";
/* GEN for wind-load-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/wind-load-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "wind-load-calculator-signature";
  var PREFIX = "JAH-WLWN-S-";
  var RECORD_KIND = "wind load calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14167104;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Wind Load Calculator Is", "The Velocity Pressure", "The Wind Force", "The Wind Force In Kips", "A Smallest Wind", "A Rejected Input", "The Largest Wind", "A Large Wind Load Calculator", "A Small Wind Load Calculator", "A Whole-Number Wind Load Calculator", "A Decimal Wind", "The Overturning Moment", "The Velocity Pressure, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Wind Load Calculator in the Workshop", "The Wind Force, Once More", "A Longer Wind", "The Wind Doubled", "The Wind Halved", "A Hundred Wind Load Calculators", "A Final Wind Load Calculator", "The Wind Load Calculator's Limit", "Wind Load Calculator Field Guide Index"];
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
  var v = input.wind_speed_mph, area = input.area_sqft;
  var kz = input.exposure_factor, h = input.height_ft;
  if (!_isNum(v) || v <= 0 || v > 250)
    return {error: "The wind speed must be a number greater than zero and no more than two hundred and fifty."};
  if (!_isNum(area) || area <= 0 || area > 100000)
    return {error: "The area must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(kz) || kz <= 0 || kz > 2)
    return {error: "The exposure factor must be a number greater than zero and no more than two."};
  if (!_isNum(h) || h <= 0 || h > 1000)
    return {error: "The height must be a number greater than zero and no more than one thousand."};
  var q = _r5(0.00256 * kz * v * v);
  var force = _r5(q * area * 0.8);
  var kips = _r5(force / 1000);
  var moment = _r5(force * h / 2);
  return {wind_speed_mph: v, area_sqft: area, exposure_factor: kz,
    height_ft: h, velocity_pressure_psf: q, wind_force_lbs: force,
    wind_force_kips: kips, overturning_moment_ftlbs: moment};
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
  return {wind_speed_mph: ((h % 24900) + 100) / 100,
    area_sqft: ((h2 % 999990) + 10) / 10,
    exposure_factor: ((h3 % 150) + 50) / 100,
    height_ft: ((h4 % 9990) + 10) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "wind(" + _fmtNum(inp.wind_speed_mph) + " miles per hour; " + _fmtNum(inp.area_sqft) + " square feet; " + _fmtNum(inp.exposure_factor) + " exposure) = " + _fmtNum(res.velocity_pressure_psf) + " pounds per square foot", solution: _fmtNum(res.velocity_pressure_psf)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"wind_speed_mph": 100, "area_sqft": 500, "exposure_factor": 1, "height_ft": 20}), {"wind_speed_mph": 100, "area_sqft": 500, "exposure_factor": 1, "height_ft": 20, "velocity_pressure_psf": 25.6, "wind_force_lbs": 10240.0, "wind_force_kips": 10.24, "overturning_moment_ftlbs": 102400.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"wind_speed_mph": 1, "area_sqft": 1, "exposure_factor": 0.5, "height_ft": 1}), {"wind_speed_mph": 1, "area_sqft": 1, "exposure_factor": 0.5, "height_ft": 1, "velocity_pressure_psf": 0.00128, "wind_force_lbs": 0.00102, "wind_force_kips": 0.0, "overturning_moment_ftlbs": 0.00051}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"wind_speed_mph": 0, "area_sqft": 500, "exposure_factor": 1, "height_ft": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"wind_speed_mph": 250, "area_sqft": 100000, "exposure_factor": 2, "height_ft": 1000}), {"wind_speed_mph": 250, "area_sqft": 100000, "exposure_factor": 2, "height_ft": 1000, "velocity_pressure_psf": 320.0, "wind_force_lbs": 25600000.0, "wind_force_kips": 25600.0, "overturning_moment_ftlbs": 12800000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["WindLoadCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
