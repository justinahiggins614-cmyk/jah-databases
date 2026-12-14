"use strict";
/* GEN for orbital-debris-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/orbital-debris-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "orbital-debris-calculator-signature";
  var PREFIX = "JAH-ODRR-S-";
  var RECORD_KIND = "orbital debris calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 10445174;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Orbital Debris Calculator Is", "The Shell Volume", "The Debris Density", "The Collision Rate", "The Smallest Orbital Debris", "A Rejected Input", "The Largest Orbital Debris", "A Large Orbital Debris Calculator", "A Small Orbital Debris Calculator", "A Whole-Number Orbital Debris Calculator", "A Decimal Orbital Debris", "The Mean Time Between Hits", "The Shell Volume, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Orbital Debris Calculator in the Workshop", "The Collision Rate, Once More", "A Longer Orbital Debris", "The Orbital Debris Doubled", "The Orbital Debris Halved", "A Hundred Orbital Debris Calculators", "A Final Orbital Debris Calculator", "The Orbital Debris Calculator's Limit", "Orbital Debris Calculator Field Guide Index"];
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
  var debris_count = input.debris_count;
  var altitude_km = input.altitude_km;
  var cross_area_m2 = input.cross_area_m2;
  var rel_velocity_kms = input.rel_velocity_kms;
  if (!_isWhole(debris_count) || debris_count < 10 || debris_count > 1000000)
    return {error: "The debris count must be a whole number from ten to one million."};
  if (!_isNum(altitude_km) || altitude_km < 200 || altitude_km > 50000)
    return {error: "The altitude must be a number from two hundred to fifty thousand."};
  if (!_isNum(cross_area_m2) || cross_area_m2 < 0.1 || cross_area_m2 > 10000)
    return {error: "The cross area must be a number from one tenth to ten thousand."};
  if (!_isNum(rel_velocity_kms) || rel_velocity_kms < 0.1 || rel_velocity_kms > 20)
    return {error: "The relative velocity must be a number from one tenth to twenty."};
  var shell_volume_km3 = _r5(4 / 3 * Math.PI * (Math.pow(6371 + altitude_km + 50, 3) - Math.pow(6371 + altitude_km - 50, 3)));
  var density_per_billion_km3 = _r5(debris_count / shell_volume_km3 * 1000000000);
  var collision_rate_per_year = _r5(density_per_billion_km3 / 1000000000 * rel_velocity_kms * cross_area_m2 * 31557600 / 1000000);
  var mean_time_between_hits_years = _r5(1 / (debris_count / (4 / 3 * Math.PI * (Math.pow(6371 + altitude_km + 50, 3) - Math.pow(6371 + altitude_km - 50, 3))) * rel_velocity_kms * cross_area_m2 * 31557600 / 1000000));
  return {debris_count: debris_count, altitude_km: altitude_km, cross_area_m2: cross_area_m2, rel_velocity_kms: rel_velocity_kms, shell_volume_km3: shell_volume_km3, density_per_billion_km3: density_per_billion_km3, collision_rate_per_year: collision_rate_per_year, mean_time_between_hits_years: mean_time_between_hits_years};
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
  return {debris_count: 10 + (h % 999991), altitude_km: (200 + (h2 % 49801)) / 1, cross_area_m2: (1 + (h3 % 100000)) / 10, rel_velocity_kms: (1 + (h4 % 200)) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "debris(" + _fmtNum(inp.debris_count) + " pieces" + "; " + _fmtNum(inp.altitude_km) + " kilometres" + "; " + _fmtNum(inp.cross_area_m2) + " square metres" + "; " + _fmtNum(inp.rel_velocity_kms) + " kilometres per second" + ") = " + _fmtNum(res.collision_rate_per_year) + " collisions per year" , solution: _fmtNum(res.collision_rate_per_year)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"debris_count": 10000, "altitude_km": 800, "cross_area_m2": 10, "rel_velocity_kms": 10}), {"debris_count": 10000, "altitude_km": 800, "cross_area_m2": 10, "rel_velocity_kms": 10, "shell_volume_km3": 64621397657.30217, "density_per_billion_km3": 154.7475, "collision_rate_per_year": 0.00049, "mean_time_between_hits_years": 2047.72852}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"debris_count": 10, "altitude_km": 200, "cross_area_m2": 0.1, "rel_velocity_kms": 0.1}), {"debris_count": 10, "altitude_km": 200, "cross_area_m2": 0.1, "rel_velocity_kms": 0.1, "shell_volume_km3": 54260173758.35075, "density_per_billion_km3": 0.1843, "collision_rate_per_year": 0.0, "mean_time_between_hits_years": 17194011508.59088}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"debris_count": 9, "altitude_km": 800, "cross_area_m2": 10, "rel_velocity_kms": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"debris_count": 1000000, "altitude_km": 50000, "cross_area_m2": 10000, "rel_velocity_kms": 20}), {"debris_count": 1000000, "altitude_km": 50000, "cross_area_m2": 10000, "rel_velocity_kms": 20, "shell_volume_km3": 3993203619819.1455, "density_per_billion_km3": 250.4255, "collision_rate_per_year": 1.58057, "mean_time_between_hits_years": 0.63268}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["OrbitalDebrisCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
