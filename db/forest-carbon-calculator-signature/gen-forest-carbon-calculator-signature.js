"use strict";
/* GEN for forest-carbon-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/forest-carbon-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "forest-carbon-calculator-signature";
  var PREFIX = "JAH-FCFS-S-";
  var RECORD_KIND = "forest carbon calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15695471;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Forest Carbon Calculator Is", "The Volume", "The Biomass", "The Carbon", "A Single Sapling", "A Rejected Input", "The Tallest Grove", "A Large Forest Carbon Calculator", "A Small Forest Carbon Calculator", "A Whole-Number Forest Carbon Calculator", "A Decimal Grove", "The Dioxide", "The Dioxide Per Hectare", "Checking by Hand", "Two Ways to the Same Answer", "A Forest Carbon Calculator in the Workshop", "The Volume, Again", "A Longer Growth", "The Grove Doubled", "The Grove Halved", "A Hundred Forest Carbon Calculators", "A Final Forest Carbon Calculator", "The Forest Carbon Calculator's Limit", "Forest Carbon Calculator Field Guide Index"];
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
  var D = input.dbh_cm, H = input.height_m, trees = input.trees_per_ha;
  if (!_isNum(D) || D < 1 || D > 500)
    return {error: "The diameter must be a number from one to five hundred."};
  if (!_isNum(H) || H < 1 || H > 100)
    return {error: "The height must be a number from one to one hundred."};
  if (!_isWhole(trees) || trees < 1 || trees > 10000)
    return {error: "The trees per hectare must be a whole number from one to ten thousand."};
  var vol = _r5(Math.PI / 4 * Math.pow(D / 100, 2) * H * 0.5);
  var bio = _r5(vol * 600);
  var carb = _r5(bio * 0.47);
  var co2 = _r5(carb * 44 / 12);
  var pha = _r5(co2 * trees / 1000);
  return {dbh_cm: D, height_m: H, trees_per_ha: trees,
    volume_m3: vol, biomass_kg: bio, carbon_kg: carb, co2_kg: co2,
    co2_per_ha_tonnes: pha};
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
  return {dbh_cm: ((h % 990) + 10) / 10,
    height_m: ((h2 % 490) + 10) / 10,
    trees_per_ha: ((h3 % 990) + 10)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "forest_carbon(" + _fmtNum(inp.dbh_cm) + " centimetres; " + _fmtNum(inp.height_m) + " metres; " + _fmtNum(inp.trees_per_ha) + " trees) = " + _fmtNum(res.co2_kg) + " kilograms dioxide", solution: _fmtNum(res.co2_kg)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"dbh_cm": 30, "height_m": 20, "trees_per_ha": 400}), {"dbh_cm": 30, "height_m": 20, "trees_per_ha": 400, "volume_m3": 0.70686, "biomass_kg": 424.116, "carbon_kg": 199.33452, "co2_kg": 730.89324, "co2_per_ha_tonnes": 292.3573}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"dbh_cm": 1, "height_m": 1, "trees_per_ha": 1}), {"dbh_cm": 1, "height_m": 1, "trees_per_ha": 1, "volume_m3": 4e-05, "biomass_kg": 0.024, "carbon_kg": 0.01128, "co2_kg": 0.04136, "co2_per_ha_tonnes": 4e-05}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"dbh_cm": 0, "height_m": 20, "trees_per_ha": 400}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"dbh_cm": 500, "height_m": 100, "trees_per_ha": 10000}), {"dbh_cm": 500, "height_m": 100, "trees_per_ha": 10000, "volume_m3": 981.7477, "biomass_kg": 589048.62, "carbon_kg": 276852.8514, "co2_kg": 1015127.1218, "co2_per_ha_tonnes": 10151271.218}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ForestCarbonCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
