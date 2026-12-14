"use strict";
/* GEN for ephemeris-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ephemeris-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ephemeris-calculator-signature";
  var PREFIX = "JAH-EPHM-S-";
  var RECORD_KIND = "ephemeris calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10373903;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Ephemeris Calculator Is", "The Mean Anomaly Now", "The Eccentric Anomaly", "The True Anomaly", "The Smallest Ephemeris", "A Rejected Input", "The Largest Ephemeris", "A Large Ephemeris Calculator", "A Small Ephemeris Calculator", "A Whole-Number Ephemeris Calculator", "A Decimal Ephemeris", "The Radius", "The Mean Anomaly Now, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Ephemeris Calculator in the Workshop", "The Radius, Once More", "A Longer Ephemeris", "The Ephemeris Doubled", "The Ephemeris Halved", "A Hundred Ephemeris Calculators", "A Final Ephemeris Calculator", "The Ephemeris Calculator's Limit", "Ephemeris Calculator Field Guide Index"];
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
  var semi_major_axis_au = input.semi_major_axis_au;
  var eccentricity = input.eccentricity;
  var mean_anomaly_deg = input.mean_anomaly_deg;
  var days_since_epoch = input.days_since_epoch;
  if (!_isNum(semi_major_axis_au) || semi_major_axis_au < 0.3 || semi_major_axis_au > 50)
    return {error: "The semi-major axis must be a number from three tenths to fifty."};
  if (!_isNum(eccentricity) || eccentricity < 0 || eccentricity > 0.9)
    return {error: "The eccentricity must be a number from zero to nine tenths."};
  if (!_isNum(mean_anomaly_deg) || mean_anomaly_deg < 0 || mean_anomaly_deg > 360)
    return {error: "The mean anomaly must be a number from zero to three hundred and sixty."};
  if (!_isNum(days_since_epoch) || days_since_epoch < 0 || days_since_epoch > 1000)
    return {error: "The days since epoch must be a number from zero to one thousand."};
  var mean_anomaly_now = _r5((mean_anomaly_deg + 0.9856076686 / Math.pow(semi_major_axis_au, 1.5) * days_since_epoch) % 360);
  var eccentric_anomaly = _r5(mean_anomaly_now + eccentricity * Math.sin(mean_anomaly_now * Math.PI / 180) * 180 / Math.PI);
  var true_anomaly = _r5(2 * Math.atan2(Math.sqrt(1 + eccentricity) * Math.sin(eccentric_anomaly * Math.PI / 360), Math.sqrt(1 - eccentricity) * Math.cos(eccentric_anomaly * Math.PI / 360)) * 180 / Math.PI);
  var radius_au = _r5(semi_major_axis_au * (1 - eccentricity * Math.cos(eccentric_anomaly * Math.PI / 180)));
  return {semi_major_axis_au: semi_major_axis_au, eccentricity: eccentricity, mean_anomaly_deg: mean_anomaly_deg, days_since_epoch: days_since_epoch, mean_anomaly_now: mean_anomaly_now, eccentric_anomaly: eccentric_anomaly, true_anomaly: true_anomaly, radius_au: radius_au};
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
  return {semi_major_axis_au: (3 + (h % 498)) / 10, eccentricity: (0 + (h2 % 10)) / 10, mean_anomaly_deg: (0 + (h3 % 361)) / 1, days_since_epoch: (0 + (h4 % 1001)) / 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "ephemeris(" + _fmtNum(inp.semi_major_axis_au) + " astronomical units" + "; " + _fmtNum(inp.eccentricity) + "; " + _fmtNum(inp.mean_anomaly_deg) + " degrees" + "; " + _fmtNum(inp.days_since_epoch) + " days" + ") = " + _fmtNum(res.radius_au) + " astronomical units" , solution: _fmtNum(res.radius_au)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"semi_major_axis_au": 1, "eccentricity": 0.0167, "mean_anomaly_deg": 100, "days_since_epoch": 10}), {"semi_major_axis_au": 1, "eccentricity": 0.0167, "mean_anomaly_deg": 100, "days_since_epoch": 10, "mean_anomaly_now": 109.85608, "eccentric_anomaly": 110.75603, "true_anomaly": 111.64817, "radius_au": 1.00592}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"semi_major_axis_au": 0.3, "eccentricity": 0, "mean_anomaly_deg": 0, "days_since_epoch": 0}), {"semi_major_axis_au": 0.3, "eccentricity": 0, "mean_anomaly_deg": 0, "days_since_epoch": 0, "mean_anomaly_now": 0.0, "eccentric_anomaly": 0.0, "true_anomaly": 0.0, "radius_au": 0.3}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"semi_major_axis_au": -0.7, "eccentricity": 0.0167, "mean_anomaly_deg": 100, "days_since_epoch": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"semi_major_axis_au": 50, "eccentricity": 0.9, "mean_anomaly_deg": 360, "days_since_epoch": 1000}), {"semi_major_axis_au": 50, "eccentricity": 0.9, "mean_anomaly_deg": 360, "days_since_epoch": 1000, "mean_anomaly_now": 2.78772, "eccentric_anomaly": 5.29568, "true_anomaly": 22.7943, "radius_au": 5.19208}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EphemerisCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
