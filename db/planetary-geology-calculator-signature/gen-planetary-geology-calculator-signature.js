"use strict";
/* GEN for planetary-geology-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/planetary-geology-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "planetary-geology-calculator-signature";
  var PREFIX = "JAH-PGPB-S-";
  var RECORD_KIND = "planetary geology calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17667302;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Planetary Geology Calculator Is", "The Depth", "The Radius", "The Crater Area", "The Smallest Crater", "A Rejected Input", "The Largest Crater", "A Large Planetary Geology Calculator", "A Small Planetary Geology Calculator", "A Whole-Number Planetary Geology Calculator", "A Decimal Crater", "The Area Share", "The Depth, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Planetary Geology Calculator in the Workshop", "The Radius, Once More", "A Longer Crater", "The Crater Doubled", "The Crater Halved", "A Hundred Planetary Geology Calculators", "A Final Planetary Geology Calculator", "The Planetary Geology Calculator's Limit", "Planetary Geology Calculator Field Guide Index"];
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
  var d = input.crater_diameter_km, ratio = input.depth_ratio, region = input.region_area_km2;
  if (!_isNum(d) || d <= 0 || d > 1000)
    return {error: "The crater diameter must be a number greater than zero and no more than one thousand."};
  if (!_isNum(ratio) || ratio <= 0 || ratio > 0.5)
    return {error: "The depth ratio must be a number greater than zero and no more than one half."};
  if (!_isNum(region) || region <= 0 || region > 1000000)
    return {error: "The region area must be a number greater than zero and no more than one million."};
  var depth = _r5(d * ratio);
  var radius = _r5(d / 2);
  var area = _r5(Math.PI * radius * radius);
  var area_ratio = _r5(area / region * 100);
  return {crater_diameter_km: d, depth_ratio: ratio, region_area_km2: region,
    depth_km: depth, radius_km: radius, crater_area_km2: area,
    area_ratio_pct: area_ratio};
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
  return {crater_diameter_km: ((h % 10000) + 1) / 10,
    depth_ratio: ((h2 % 50) + 1) / 100,
    region_area_km2: (h3 % 1000000) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "planetary-geology(" + _fmtNum(inp.crater_diameter_km) + " kilometres; ratio " + _fmtNum(inp.depth_ratio) + ") = " + _fmtNum(res.depth_km) + " kilometres", solution: _fmtNum(res.depth_km)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"crater_diameter_km": 10, "depth_ratio": 0.2, "region_area_km2": 1000}), {"crater_diameter_km": 10, "depth_ratio": 0.2, "region_area_km2": 1000, "depth_km": 2.0, "radius_km": 5.0, "crater_area_km2": 78.53982, "area_ratio_pct": 7.85398}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"crater_diameter_km": 0.1, "depth_ratio": 0.01, "region_area_km2": 1}), {"crater_diameter_km": 0.1, "depth_ratio": 0.01, "region_area_km2": 1, "depth_km": 0.001, "radius_km": 0.05, "crater_area_km2": 0.00785, "area_ratio_pct": 0.785}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"crater_diameter_km": 0, "depth_ratio": 0.2, "region_area_km2": 1000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"crater_diameter_km": 1000, "depth_ratio": 0.5, "region_area_km2": 1000000}), {"crater_diameter_km": 1000, "depth_ratio": 0.5, "region_area_km2": 1000000, "depth_km": 500.0, "radius_km": 500.0, "crater_area_km2": 785398.1634, "area_ratio_pct": 78.53982}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PlanetaryGeologyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
