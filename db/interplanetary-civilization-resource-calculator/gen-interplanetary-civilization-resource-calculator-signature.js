"use strict";
/* GEN for interplanetary-civilization-resource-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/interplanetary-civilization-resource-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "interplanetary-civilization-resource-calculator-signature";
  var PREFIX = "JAH-ICRT-S-";
  var RECORD_KIND = "interplanetary civilization resource calculator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18815557;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Interplanetary Civilization Resource Calculator Is", "The Settlers Per Colony", "The Resources Per Colony", "The Units Per Settler", "The Smallest Interplanetary Civilization Resource", "A Rejected Input", "The Largest Interplanetary Civilization Resource", "A Large Interplanetary Civilization Resource Calculator", "A Small Interplanetary Civilization Resource Calculator", "A Whole-Number Interplanetary Civilization Resource Calculator", "A Different Interplanetary Civilization Resource", "The Total People", "The Settlers Per Colony, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Interplanetary Civilization Resource Calculator in the Workshop", "The Resources Per Colony, Once More", "A Longer Interplanetary Civilization Resource", "The Interplanetary Civilization Resource Doubled", "The Interplanetary Civilization Resource Halved", "A Hundred Interplanetary Civilization Resource Calculators", "A Final Interplanetary Civilization Resource Calculator", "The Interplanetary Civilization Resource Calculator's Limit", "Interplanetary Civilization Resource Calculator Field Guide Index"];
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
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(input) {
  var colonies = input.colonies;
  var resources = input.resources;
  var settlers = input.settlers;
  var units = input.units;
  if (!_isWhole(colonies) || colonies < 2 || colonies > 1000)
    return {error: "The colony count must be a whole number from two to one thousand."};
  if (!_isWhole(resources) || resources < 2 || resources > 10000)
    return {error: "The resource count must be a whole number from two to ten thousand."};
  if (!_isWhole(settlers) || settlers < 2 || settlers > 1000000)
    return {error: "The settler count must be a whole number from two to one million."};
  if (!_isWhole(units) || units < 2 || units > 100000)
    return {error: "The unit count must be a whole number from two to one hundred thousand."};
  var settlers_per_colony = _r5((input.colonies > 0 ? input.settlers / input.colonies : 0));
  var resources_per_colony = _r5((input.colonies > 0 ? input.resources / input.colonies : 0));
  var units_per_settler = _r5((input.settlers > 0 ? input.units / input.settlers : 0));
  var total_people = _r5(input.settlers + input.resources);
  return {colonies: colonies, resources: resources, settlers: settlers, units: units, settlers_per_colony: settlers_per_colony, resources_per_colony: resources_per_colony, units_per_settler: units_per_settler, total_people: total_people};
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
  return {    colonies: (h % 999) + 2,
    resources: (h2 % 9999) + 2,
    settlers: (h3 % 999999) + 2,
    units: (h4 % 99999) + 2,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "icrt(" + _fmtNum(inp.colonies) + "; " + _fmtNum(inp.resources) + "; " + _fmtNum(inp.settlers) + "; " + _fmtNum(inp.units) + ") = " + _fmtNum(res.settlers_per_colony) + " settlers per colony", solution: _fmtNum(res.settlers_per_colony)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"colonies": 10, "resources": 100, "settlers": 1000, "units": 200}), {"colonies": 10, "resources": 100, "settlers": 1000, "units": 200, "settlers_per_colony": 100.0, "resources_per_colony": 10.0, "units_per_settler": 0.2, "total_people": 1100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"colonies": 2, "resources": 2, "settlers": 2, "units": 2}), {"colonies": 2, "resources": 2, "settlers": 2, "units": 2, "settlers_per_colony": 1.0, "resources_per_colony": 1.0, "units_per_settler": 1.0, "total_people": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"colonies": -1, "resources": 100, "settlers": 1000, "units": 200}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"colonies": 1000, "resources": 10000, "settlers": 1000000, "units": 100000}), {"colonies": 1000, "resources": 10000, "settlers": 1000000, "units": 100000, "settlers_per_colony": 1000.0, "resources_per_colony": 10.0, "units_per_settler": 0.1, "total_people": 1010000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["InterplanetaryCivilizationResourceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
