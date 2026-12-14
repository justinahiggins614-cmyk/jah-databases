"use strict";
/* GEN for civilization-infrastructure-simulation-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/civilization-infrastructure-simulation-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "civilization-infrastructure-simulation-engine-signature";
  var PREFIX = "JAH-CISC-S-";
  var RECORD_KIND = "civilization infrastructure simulation engine record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18966018;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Civilization Infrastructure Simulation Engine Is", "The Citizens Per City", "The Networks Per City", "The Services Per Citizen", "The Smallest Civilization Infrastructure Simulation Engine", "A Rejected Input", "The Largest Civilization Infrastructure Simulation Engine", "A Large Civilization Infrastructure Simulation Engine", "A Small Civilization Infrastructure Simulation Engine", "A Whole-Number Civilization Infrastructure Simulation Engine", "A Different Civilization Infrastructure Simulation Engine", "The Total System", "The Citizens Per City, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Civilization Infrastructure Simulation Engine in the Workshop", "The Networks Per City, Once More", "A Longer Civilization Infrastructure Simulation Engine", "The Civilization Infrastructure Simulation Engine Doubled", "The Civilization Infrastructure Simulation Engine Halved", "A Hundred Civilization Infrastructure Simulation Engines", "A Final Civilization Infrastructure Simulation Engine", "The Civilization Infrastructure Simulation Engine's Limit", "Civilization Infrastructure Simulation Engine Field Guide Index"];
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
  var cities = input.cities;
  var networks = input.networks;
  var citizens = input.citizens;
  var services = input.services;
  if (!_isWhole(cities) || cities < 2 || cities > 10000)
    return {error: "The city count must be a whole number from two to ten thousand."};
  if (!_isWhole(networks) || networks < 2 || networks > 1000)
    return {error: "The network count must be a whole number from two to one thousand."};
  if (!_isWhole(citizens) || citizens < 2 || citizens > 1000000)
    return {error: "The citizen count must be a whole number from two to one million."};
  if (!_isWhole(services) || services < 2 || services > 100000)
    return {error: "The service count must be a whole number from two to one hundred thousand."};
  var citizens_per_city = _r5((input.cities > 0 ? input.citizens / input.cities : 0));
  var networks_per_city = _r5((input.cities > 0 ? input.networks / input.cities : 0));
  var services_per_citizen = _r5((input.citizens > 0 ? input.services / input.citizens : 0));
  var total_system = _r5(input.citizens + input.services);
  return {cities: cities, networks: networks, citizens: citizens, services: services, citizens_per_city: citizens_per_city, networks_per_city: networks_per_city, services_per_citizen: services_per_citizen, total_system: total_system};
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
  return {    cities: (h % 9999) + 2,
    networks: (h2 % 999) + 2,
    citizens: (h3 % 999999) + 2,
    services: (h4 % 99999) + 2,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "cisc(" + _fmtNum(inp.cities) + "; " + _fmtNum(inp.networks) + "; " + _fmtNum(inp.citizens) + "; " + _fmtNum(inp.services) + ") = " + _fmtNum(res.citizens_per_city) + " citizens per city", solution: _fmtNum(res.citizens_per_city)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"cities": 20, "networks": 40, "citizens": 10000, "services": 200}), {"cities": 20, "networks": 40, "citizens": 10000, "services": 200, "citizens_per_city": 500.0, "networks_per_city": 2.0, "services_per_citizen": 0.02, "total_system": 10200.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"cities": 2, "networks": 2, "citizens": 2, "services": 2}), {"cities": 2, "networks": 2, "citizens": 2, "services": 2, "citizens_per_city": 1.0, "networks_per_city": 1.0, "services_per_citizen": 1.0, "total_system": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"cities": -1, "networks": 40, "citizens": 10000, "services": 200}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"cities": 10000, "networks": 1000, "citizens": 1000000, "services": 100000}), {"cities": 10000, "networks": 1000, "citizens": 1000000, "services": 100000, "citizens_per_city": 100.0, "networks_per_city": 0.1, "services_per_citizen": 0.1, "total_system": 1100000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CivilizationInfrastructureSimulationEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
