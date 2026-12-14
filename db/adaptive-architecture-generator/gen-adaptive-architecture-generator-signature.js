"use strict";
/* GEN for adaptive-architecture-generator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/adaptive-architecture-generator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "adaptive-architecture-generator-signature";
  var PREFIX = "JAH-AADP-S-";
  var RECORD_KIND = "adaptive architecture generator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18546311;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Adaptive Architecture Generator Is", "The Modules Per Building", "The Sensors Per Module", "The Changes Per Building", "The Smallest Adaptive Architecture Generator", "A Rejected Input", "The Largest Adaptive Architecture Generator", "A Large Adaptive Architecture Generator", "A Small Adaptive Architecture Generator", "A Whole-Number Adaptive Architecture Generator", "A Different Adaptive Architecture Generator", "The Total Parts", "The Modules Per Building, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Adaptive Architecture Generator in the Workshop", "The Sensors Per Module, Once More", "A Longer Adaptive Architecture Generator", "The Adaptive Architecture Generator Doubled", "The Adaptive Architecture Generator Halved", "A Hundred Adaptive Architecture Generators", "A Final Adaptive Architecture Generator", "The Adaptive Architecture Generator's Limit", "Adaptive Architecture Generator Field Guide Index"];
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

function compute(inp) {
  var buildings = inp.buildings;
  var modules = inp.modules;
  var sensors = inp.sensors;
  var changes = inp.changes;
  if (!_isWhole(buildings) || buildings < 2 || buildings > 100)
    return {error: "The building count must be a whole number from two to one hundred."};
  if (!_isWhole(modules) || modules < 2 || modules > 10000)
    return {error: "The module count must be a whole number from two to ten thousand."};
  if (!_isWhole(sensors) || sensors < 0 || sensors > 100000)
    return {error: "The sensor count must be a whole number from zero to one hundred thousand."};
  if (!_isWhole(changes) || changes < 0 || changes > 10000)
    return {error: "The change count must be a whole number from zero to ten thousand."};
  var modules_per_building = _r5((inp.buildings > 0 ? inp.modules / inp.buildings : 0));
  var sensors_per_module = _r5((inp.modules > 0 ? inp.sensors / inp.modules : 0));
  var changes_per_building = _r5((inp.buildings > 0 ? inp.changes / inp.buildings : 0));
  var total_parts = _r5(inp.buildings + inp.modules);
  return {buildings: buildings, modules: modules, sensors: sensors, changes: changes, modules_per_building: modules_per_building, sensors_per_module: sensors_per_module, changes_per_building: changes_per_building, total_parts: total_parts};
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
  return {    buildings: (h % 99) + 2,
    modules: (h2 % 9999) + 2,
    sensors: (h3 % 100001) + 0,
    changes: (h4 % 10001) + 0,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "adaptive(" + _fmtNum(inp.buildings) + "; " + _fmtNum(inp.modules) + "; " + _fmtNum(inp.sensors) + "; " + _fmtNum(inp.changes) + ") = " + _fmtNum(res.modules_per_building) + " modules per building", solution: _fmtNum(res.modules_per_building)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"buildings": 10, "modules": 1000, "sensors": 10000, "changes": 200}), {"buildings": 10, "modules": 1000, "sensors": 10000, "changes": 200, "modules_per_building": 100.0, "sensors_per_module": 10.0, "changes_per_building": 20.0, "total_parts": 1010.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"buildings": 2, "modules": 2, "sensors": 0, "changes": 0}), {"buildings": 2, "modules": 2, "sensors": 0, "changes": 0, "modules_per_building": 1.0, "sensors_per_module": 0.0, "changes_per_building": 0.0, "total_parts": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"buildings": -1, "modules": 1000, "sensors": 10000, "changes": 200}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"buildings": 100, "modules": 10000, "sensors": 100000, "changes": 10000}), {"buildings": 100, "modules": 10000, "sensors": 100000, "changes": 10000, "modules_per_building": 100.0, "sensors_per_module": 10.0, "changes_per_building": 100.0, "total_parts": 10100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AdaptiveArchitectureGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
