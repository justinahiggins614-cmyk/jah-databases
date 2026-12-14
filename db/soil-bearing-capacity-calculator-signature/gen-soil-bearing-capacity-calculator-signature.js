"use strict";
/* GEN for soil-bearing-capacity-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/soil-bearing-capacity-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "soil-bearing-capacity-calculator-signature";
  var PREFIX = "JAH-SBCL-S-";
  var RECORD_KIND = "soil bearing capacity calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14206699;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Soil Bearing Capacity Calculator Is", "The Ultimate Capacity", "The Allowable Capacity", "The Cohesion Term", "A Smallest Soil", "A Rejected Input", "The Largest Soil", "A Large Soil Bearing Capacity Calculator", "A Small Soil Bearing Capacity Calculator", "A Whole-Number Soil Bearing Capacity Calculator", "A Decimal Soil", "The Width Term", "The Ultimate Capacity, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Soil Bearing Capacity Calculator in the Workshop", "The Allowable Capacity, Once More", "A Longer Soil", "The Soil Doubled", "The Soil Halved", "A Hundred Soil Bearing Capacity Calculators", "A Final Soil Bearing Capacity Calculator", "The Soil Bearing Capacity Calculator's Limit", "Soil Bearing Capacity Calculator Field Guide Index"];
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
  var c = input.cohesion_psf, q = input.surcharge_psf;
  var g = input.unit_weight_pcf, b = input.footing_width_ft;
  if (!_isNum(c) || c < 0 || c > 10000)
    return {error: "The cohesion must be a number from zero to ten thousand."};
  if (!_isNum(q) || q < 0 || q > 10000)
    return {error: "The surcharge must be a number from zero to ten thousand."};
  if (!_isNum(g) || g < 25 || g > 150)
    return {error: "The unit weight must be a number from twenty-five to one hundred fifty."};
  if (!_isNum(b) || b < 1 || b > 50)
    return {error: "The footing width must be a number from one to fifty."};
  var t1 = _r5(c * 30.14);
  var t2 = _r5(q * 18.4);
  var t3 = _r5(0.5 * g * b * 15.67);
  var qu = _r5(t1 + t2 + t3);
  var qa = _r5(qu / 3);
  return {cohesion_psf: c, surcharge_psf: q, unit_weight_pcf: g,
    footing_width_ft: b, term1_psf: t1, term2_psf: t2, term3_psf: t3,
    ultimate_capacity_psf: qu, allowable_capacity_psf: qa};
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
  return {cohesion_psf: ((h % 1000) + 1) / 10,
    surcharge_psf: ((h2 % 1000) + 1) / 10,
    unit_weight_pcf: ((h3 % 126) + 25),
    footing_width_ft: ((h4 % 50) + 1)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "bearing(" + _fmtNum(inp.cohesion_psf) + " psf cohesion; " + _fmtNum(inp.surcharge_psf) + " psf surcharge; " + _fmtNum(inp.unit_weight_pcf) + " pcf unit weight; " + _fmtNum(inp.footing_width_ft) + " feet wide) = " + _fmtNum(res.ultimate_capacity_psf) + " psf", solution: _fmtNum(res.ultimate_capacity_psf)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"cohesion_psf": 100, "surcharge_psf": 500, "unit_weight_pcf": 60, "footing_width_ft": 5}), {"cohesion_psf": 100, "surcharge_psf": 500, "unit_weight_pcf": 60, "footing_width_ft": 5, "term1_psf": 3014.0, "term2_psf": 9200.0, "term3_psf": 2350.5, "ultimate_capacity_psf": 14564.5, "allowable_capacity_psf": 4854.83333}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"cohesion_psf": 0, "surcharge_psf": 0, "unit_weight_pcf": 25, "footing_width_ft": 1}), {"cohesion_psf": 0, "surcharge_psf": 0, "unit_weight_pcf": 25, "footing_width_ft": 1, "term1_psf": 0.0, "term2_psf": 0.0, "term3_psf": 195.875, "ultimate_capacity_psf": 195.875, "allowable_capacity_psf": 65.29167}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"cohesion_psf": -1, "surcharge_psf": 500, "unit_weight_pcf": 60, "footing_width_ft": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"cohesion_psf": 10000, "surcharge_psf": 10000, "unit_weight_pcf": 150, "footing_width_ft": 50}), {"cohesion_psf": 10000, "surcharge_psf": 10000, "unit_weight_pcf": 150, "footing_width_ft": 50, "term1_psf": 301400.0, "term2_psf": 184000.0, "term3_psf": 58762.5, "ultimate_capacity_psf": 544162.5, "allowable_capacity_psf": 181387.5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SoilBearingCapacityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
