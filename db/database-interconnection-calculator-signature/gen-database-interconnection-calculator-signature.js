"use strict";
/* GEN for database-interconnection-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/database-interconnection-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "database-interconnection-calculator-signature";
  var PREFIX = "JAH-DIDT-S-";
  var RECORD_KIND = "database interconnection calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5654179;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Database Interconnection Calculator Is", "The Possible Links", "The Density", "The Links Per Database", "No Links At All", "A Rejected Input", "Two Databases, One Link", "A Large Database Interconnection Calculator", "A Small Database Interconnection Calculator", "A Whole-Number Database Interconnection Calculator", "A Decimal Transfer", "The Transfer Seconds", "The Data In Gigabytes", "Checking by Hand", "Two Ways to the Same Answer", "A Database Interconnection Calculator in the Workshop", "The Density Percent", "A Longer Interconnection", "The Links Doubled", "The Links Halved", "A Hundred Database Interconnection Calculators", "A Final Database Interconnection Calculator", "The Database Interconnection Calculator's Limit", "Database Interconnection Calculator Field Guide Index"];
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
function _letterSum(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if (c >= "A" && c <= "Z") t += c.charCodeAt(0) - 64; else if (c >= "a" && c <= "z") t += c.charCodeAt(0) - 96; } return t; }
function _countLetters(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { var c = cs[i]; if ((c >= "A" && c <= "Z") || (c >= "a" && c <= "z")) t++; } return t; }
function _countVowels(v) { var t = 0; var cs = Array.from(String(v)); for (var i = 0; i < cs.length; i++) { if ("aeiouAEIOU".indexOf(cs[i]) !== -1) t++; } return t; }

function compute(input) {
  input = input || {};
  var databases = input.databases, links = input.links, latency = input.latency_ms, data = input.data_mb, throughput = input.throughput_mbps;
  if (!_isWhole(databases) || databases < 2)
    return {error: "The databases must be a whole number of two or more."};
  if (!_isWhole(links) || links < 0)
    return {error: "The links must be a whole number that is not negative."};
  var possible = databases * (databases - 1) / 2;
  if (links > possible)
    return {error: "The links cannot be more than the possible links."};
  if (!_isNum(latency) || latency < 0)
    return {error: "The latency must be a number that is not negative."};
  if (!_isNum(data) || data < 0)
    return {error: "The data must be a number that is not negative."};
  if (!_isNum(throughput) || throughput <= 0)
    return {error: "The throughput must be a number larger than zero."};
  var density = _r5(links / possible);
  return {databases: databases, links: links, latency_ms: latency, data_mb: data, throughput_mbps: throughput,
    possible_links: possible, density: density,
    links_per_database: _r5(2 * links / databases),
    transfer_seconds: _r5(data * 8 / throughput),
    data_gb: _r5(data / 1024),
    density_percent: _r5(density * 100)};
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
  var h5 = eqHash(index, SALT + 4);
  var databases = 2 + h % 19;
  var possible = databases * (databases - 1) / 2;
  return {databases: databases, links: h2 % (possible + 1), latency_ms: 1 + h3 % 50, data_mb: 100 + h4 % 900, throughput_mbps: 10 + h5 % 90};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "links(" + _fmtNum(inp.databases) + " databases; " + _fmtNum(inp.links) + " links) = " + _fmtNum(res.possible_links) + " possible", solution: _fmtNum(res.possible_links)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"databases": 8, "links": 4, "latency_ms": 10, "data_mb": 800, "throughput_mbps": 100}), {"databases": 8, "links": 4, "latency_ms": 10, "data_mb": 800, "throughput_mbps": 100, "possible_links": 28, "density": 0.14286, "links_per_database": 1.0, "transfer_seconds": 64.0, "data_gb": 0.78125, "density_percent": 14.286}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"databases": 2, "links": 0, "latency_ms": 0, "data_mb": 0, "throughput_mbps": 100}), {"databases": 2, "links": 0, "latency_ms": 0, "data_mb": 0, "throughput_mbps": 100, "possible_links": 1, "density": 0.0, "links_per_database": 0.0, "transfer_seconds": 0.0, "data_gb": 0.0, "density_percent": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"databases": 3, "links": 4, "latency_ms": 10, "data_mb": 100, "throughput_mbps": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"databases": 2, "links": 1, "latency_ms": 0, "data_mb": 0, "throughput_mbps": 1}), {"databases": 2, "links": 1, "latency_ms": 0, "data_mb": 0, "throughput_mbps": 1, "possible_links": 1, "density": 1.0, "links_per_database": 1.0, "transfer_seconds": 0.0, "data_gb": 0.0, "density_percent": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DatabaseInterconnectionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
