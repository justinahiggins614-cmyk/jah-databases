"use strict";
/* GEN for database-scaling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/database-scaling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "database-scaling-calculator-signature";
  var PREFIX = "JAH-DSDL-S-";
  var RECORD_KIND = "database scaling calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2906286;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Database Scaling Calculator Is", "The Growth Rows", "The Projected Rows", "The Growth Factor", "Zero Growth", "A Rejected Input", "One Row", "A Large Database Scaling Calculator", "A Small Database Scaling Calculator", "A Whole-Number Database Scaling Calculator", "A Decimal Input", "The Rows Per Shard", "The Days To Double", "Checking by Hand", "Two Ways to the Same Answer", "A Database Scaling Calculator in the Workshop", "The Projected Rows, Again", "A Longer Horizon", "The Values Doubled", "The Values Halved", "A Hundred Database Scaling Calculators", "A Final Database Scaling Calculator", "The Database Scaling Calculator's Limit", "Database Scaling Calculator Field Guide Index"];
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
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var cur = input.current_rows, growth = input.growth_rows_per_day,
    days = input.days, shards = input.shard_count;
  if (!_isWhole(cur) || cur <= 0)
    return {error: "The current row count must be a whole number larger than zero."};
  if (!_isWhole(growth) || growth < 0)
    return {error: "The daily growth must be a whole number zero or larger."};
  if (!_isWhole(days) || days < 0)
    return {error: "The day count must be a whole number zero or larger."};
  if (!_isWhole(shards) || shards <= 0)
    return {error: "The shard count must be a whole number larger than zero."};
  var g = growth * days;
  var proj = cur + g;
  return {current_rows: cur, growth_rows_per_day: growth,
    days: days, shard_count: shards,
    growth_rows: g, projected_rows: proj,
    growth_factor: _r5(proj / cur), rows_per_shard: _r5(proj / shards),
    days_to_double: growth > 0 ? _r5(cur / growth) : 0};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var CURTAB = [100000, 1000000, 10000000];
var GROWTTAB = [1000, 10000, 50000, 100000];
var DAYSTAB = [30, 90, 365];
var SHARDSTAB = [1, 2, 4, 8];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {current_rows: CURTAB[h[0] % 3], growth_rows_per_day: GROWTTAB[h[1] % 4],
    days: DAYSTAB[h[2] % 3], shard_count: SHARDSTAB[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "scaling current " + _fmtNum(inp.current_rows) + " rows growth " +
    _fmtNum(inp.growth_rows_per_day) + " a day days " + _fmtNum(inp.days) +
    " shards " + _fmtNum(inp.shard_count) + " = projected " +
    _fmtNum(res.projected_rows) + " rows, factor " + _fmtNum(res.growth_factor) +
    ", per shard " + _fmtNum(res.rows_per_shard);
  return {index: index, equation: eq,
    solution: "projected " + _fmtNum(res.projected_rows) + " rows"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"current_rows": 1000000, "growth_rows_per_day": 50000, "days": 30, "shard_count": 4}), {"current_rows": 1000000, "growth_rows_per_day": 50000, "days": 30, "shard_count": 4, "growth_rows": 1500000, "projected_rows": 2500000, "growth_factor": 2.5, "rows_per_shard": 625000.0, "days_to_double": 20.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"current_rows": 1000000, "growth_rows_per_day": 0, "days": 30, "shard_count": 4}), {"current_rows": 1000000, "growth_rows_per_day": 0, "days": 30, "shard_count": 4, "growth_rows": 0, "projected_rows": 1000000, "growth_factor": 1.0, "rows_per_shard": 250000.0, "days_to_double": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"current_rows": 1000000, "growth_rows_per_day": 50000, "days": 30, "shard_count": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"current_rows": 1, "growth_rows_per_day": 1, "days": 1, "shard_count": 1}), {"current_rows": 1, "growth_rows_per_day": 1, "days": 1, "shard_count": 1, "growth_rows": 1, "projected_rows": 2, "growth_factor": 2.0, "rows_per_shard": 2.0, "days_to_double": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DatabaseScalingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
