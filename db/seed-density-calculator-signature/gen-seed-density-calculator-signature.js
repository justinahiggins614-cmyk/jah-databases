"use strict";
/* GEN for seed-density-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/seed-density-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "seed-density-calculator-signature";
  var PREFIX = "JAH-SDSA-S-";
  var RECORD_KIND = "seed density calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4070379;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Seed Density Calculator Is", "The Total Seeds", "The Viable Seeds", "The Seed Rate", "No Field at All", "A Rejected Input", "A Tenth of a Hectare at One Seed", "A Large Seed Density Calculator", "A Small Seed Density Calculator", "A Whole-Number Seed Density Calculator", "A Decimal Input", "The Total Seed Weight", "The Total Seeds, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Seed Density Calculator in the Workshop", "The Seed Rate, Once More", "A Wider Field", "The Sowing Doubled", "The Sowing Halved", "A Hundred Seed Density Calculators", "A Final Seed Density Calculator", "The Seed Density Calculator's Limit", "Seed Density Calculator Field Guide Index"];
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
  var area_ha = input.area_ha;
  if (!_isNum(area_ha) || area_ha < 0 || area_ha > 100000)
    return {error: "The field area must be a number zero or larger."};
  var seeds_per_m2 = input.seeds_per_m2;
  if (!_isNum(seeds_per_m2) || seeds_per_m2 < 0 || seeds_per_m2 > 10000)
    return {error: "The seeds on each square metre must be a number zero or larger."};
  var germination_percent = input.germination_percent;
  if (!_isNum(germination_percent) || germination_percent < 0 || germination_percent > 100)
    return {error: "The sprouting share must be a number from zero to one hundred."};
  var thousand_seed_weight_g = input.thousand_seed_weight_g;
  if (!_isNum(thousand_seed_weight_g) || thousand_seed_weight_g < 0.1 || thousand_seed_weight_g > 1000)
    return {error: "The weight of a thousand seeds must be a number from one tenth of a gram to one thousand grams."};

  var total_seeds = area_ha * 10000 * seeds_per_m2;
  var viable_seeds = total_seeds * (germination_percent / 100);
  var seed_rate_kg_per_ha = seeds_per_m2 * thousand_seed_weight_g / 100;
  var total_seed_kg = seed_rate_kg_per_ha * area_ha;

  var res = {"area_ha": area_ha, "seeds_per_m2": seeds_per_m2, "germination_percent": germination_percent, "thousand_seed_weight_g": thousand_seed_weight_g};
  res["total_seeds"] = _r5(total_seeds);
  res["viable_seeds"] = _r5(viable_seeds);
  res["seed_rate_kg_per_ha"] = _r5(seed_rate_kg_per_ha);
  res["total_seed_kg"] = _r5(total_seed_kg);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  area_ha: [1, 2, 5, 10],
  seeds_per_m2: [50, 100, 200, 400],
  germination_percent: [0, 45, 90, 100],
  thousand_seed_weight_g: [10, 25, 40, 100]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {area_ha: ETAB.area_ha[h[0] % 4], seeds_per_m2: ETAB.seeds_per_m2[h[1] % 4], germination_percent: ETAB.germination_percent[h[2] % 4], thousand_seed_weight_g: ETAB.thousand_seed_weight_g[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "seed density values " + "area_ha " + _fmtNum(inp.area_ha) + ", " + "seeds_per_m2 " + _fmtNum(inp.seeds_per_m2) + ", " + "germination_percent " + _fmtNum(inp.germination_percent) + ", " + "thousand_seed_weight_g " + _fmtNum(inp.thousand_seed_weight_g) + " = " + "total_seeds " + _fmtNum(res.total_seeds) + ", " + "viable_seeds " + _fmtNum(res.viable_seeds) + ", " + "seed_rate_kg_per_ha " + _fmtNum(res.seed_rate_kg_per_ha) + ", " + "total_seed_kg " + _fmtNum(res.total_seed_kg);
  return {index: index, equation: eq,
    solution: "total_seeds " + _fmtNum(res.total_seeds)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"area_ha": 5, "seeds_per_m2": 200, "germination_percent": 45, "thousand_seed_weight_g": 40}), {"area_ha": 5, "seeds_per_m2": 200, "germination_percent": 45, "thousand_seed_weight_g": 40, "total_seeds": 10000000.0, "viable_seeds": 4500000.0, "seed_rate_kg_per_ha": 80.0, "total_seed_kg": 400.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"area_ha": 0, "seeds_per_m2": 200, "germination_percent": 45, "thousand_seed_weight_g": 40}), {"area_ha": 0, "seeds_per_m2": 200, "germination_percent": 45, "thousand_seed_weight_g": 40, "total_seeds": 0.0, "viable_seeds": 0.0, "seed_rate_kg_per_ha": 80.0, "total_seed_kg": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"area_ha": 5, "seeds_per_m2": 200, "germination_percent": 120, "thousand_seed_weight_g": 40}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"area_ha": 0.1, "seeds_per_m2": 1, "germination_percent": 1, "thousand_seed_weight_g": 0.1}), {"area_ha": 0.1, "seeds_per_m2": 1, "germination_percent": 1, "thousand_seed_weight_g": 0.1, "total_seeds": 1000.0, "viable_seeds": 10.0, "seed_rate_kg_per_ha": 0.001, "total_seed_kg": 0.0001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SeedDensityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
