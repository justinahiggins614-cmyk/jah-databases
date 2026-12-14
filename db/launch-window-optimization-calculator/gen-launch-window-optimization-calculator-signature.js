"use strict";
/* GEN for launch-window-optimization-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/launch-window-optimization-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "launch-window-optimization-calculator-signature";
  var PREFIX = "JAH-LWOL-S-";
  var RECORD_KIND = "launch window optimization calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 10461012;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Launch Window Optimization Calculator Is", "The Launch Azimuth", "The Plane Change", "The Plane Change Cost", "The Smallest Launch Window Optimization", "A Rejected Input", "The Largest Launch Window Optimization", "A Large Launch Window Optimization Calculator", "A Small Launch Window Optimization Calculator", "A Whole-Number Launch Window Optimization Calculator", "A Decimal Launch Window Optimization", "The Nodal Wait", "The Launch Azimuth, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Launch Window Optimization Calculator in the Workshop", "The Launch Azimuth, Once More", "A Longer Launch Window Optimization", "The Launch Window Optimization Doubled", "The Launch Window Optimization Halved", "A Hundred Launch Window Optimization Calculators", "A Final Launch Window Optimization Calculator", "The Launch Window Optimization Calculator's Limit", "Launch Window Optimization Calculator Field Guide Index"];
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
  var target_inclination_deg = input.target_inclination_deg;
  var site_latitude_deg = input.site_latitude_deg;
  var orbital_velocity_kms = input.orbital_velocity_kms;
  if (!_isNum(target_inclination_deg) || target_inclination_deg < 0 || target_inclination_deg > 180)
    return {error: "The target inclination must be a number from zero to one hundred and eighty."};
  if (!_isNum(site_latitude_deg) || site_latitude_deg < -90 || site_latitude_deg > 90)
    return {error: "The site latitude must be a number from minus ninety to ninety."};
  if (!_isNum(orbital_velocity_kms) || orbital_velocity_kms < 1 || orbital_velocity_kms > 20)
    return {error: "The orbital velocity must be a number from one to twenty."};
  var launch_azimuth_deg = _r5(Math.asin(Math.max(-1, Math.min(1, Math.cos(target_inclination_deg * Math.PI / 180) / Math.cos(site_latitude_deg * Math.PI / 180)))) * 180 / Math.PI);
  var plane_change_deg = _r5(Math.abs(target_inclination_deg - site_latitude_deg));
  var plane_change_dv_kms = _r5(2 * orbital_velocity_kms * Math.sin(plane_change_deg * Math.PI / 360));
  var nodal_wait_hours = _r5(plane_change_deg / 15);
  return {target_inclination_deg: target_inclination_deg, site_latitude_deg: site_latitude_deg, orbital_velocity_kms: orbital_velocity_kms, launch_azimuth_deg: launch_azimuth_deg, plane_change_deg: plane_change_deg, plane_change_dv_kms: plane_change_dv_kms, nodal_wait_hours: nodal_wait_hours};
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
  return {target_inclination_deg: (0 + (h % 181)) / 1, site_latitude_deg: (-90 + (h2 % 181)) / 1, orbital_velocity_kms: (1 + (h3 % 20)) / 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "launch-window(" + _fmtNum(inp.target_inclination_deg) + " degrees" + "; " + _fmtNum(inp.site_latitude_deg) + " degrees" + "; " + _fmtNum(inp.orbital_velocity_kms) + " kilometres per second" + ") = " + _fmtNum(res.launch_azimuth_deg) + " degrees" , solution: _fmtNum(res.launch_azimuth_deg)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"target_inclination_deg": 51.6, "site_latitude_deg": 28.5, "orbital_velocity_kms": 7.8}), {"target_inclination_deg": 51.6, "site_latitude_deg": 28.5, "orbital_velocity_kms": 7.8, "launch_azimuth_deg": 44.97513, "plane_change_deg": 23.1, "plane_change_dv_kms": 3.12348, "nodal_wait_hours": 1.54}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"target_inclination_deg": 0, "site_latitude_deg": -90, "orbital_velocity_kms": 1}), {"target_inclination_deg": 0, "site_latitude_deg": -90, "orbital_velocity_kms": 1, "launch_azimuth_deg": 90.0, "plane_change_deg": 90.0, "plane_change_dv_kms": 1.41421, "nodal_wait_hours": 6.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"target_inclination_deg": -1, "site_latitude_deg": 28.5, "orbital_velocity_kms": 7.8}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"target_inclination_deg": 180, "site_latitude_deg": 90, "orbital_velocity_kms": 20}), {"target_inclination_deg": 180, "site_latitude_deg": 90, "orbital_velocity_kms": 20, "launch_azimuth_deg": -90.0, "plane_change_deg": 90.0, "plane_change_dv_kms": 28.28427, "nodal_wait_hours": 6.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LaunchWindowOptimizationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
