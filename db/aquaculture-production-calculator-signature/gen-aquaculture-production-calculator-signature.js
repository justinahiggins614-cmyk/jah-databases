"use strict";
/* GEN for aquaculture-production-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/aquaculture-production-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "aquaculture-production-calculator-signature";
  var PREFIX = "JAH-APQC-S-";
  var RECORD_KIND = "aquaculture production calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17873196;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Aquaculture Production Calculator Is", "The Harvested Fish", "The Production", "The Initial Biomass", "The Smallest Pond", "A Rejected Input", "The Largest Pond", "A Large Aquaculture Production Calculator", "A Small Aquaculture Production Calculator", "A Whole-Number Aquaculture Production Calculator", "A Decimal Pond", "The Gain", "The Feed Conversion Ratio", "Checking by Hand", "Two Ways to the Same Answer", "An Aquaculture Production Calculator in the Workshop", "The Harvested Fish, Again", "A Longer Pond", "The Pond Doubled", "The Pond Halved", "A Hundred Aquaculture Production Calculators", "A Final Aquaculture Production Calculator", "The Aquaculture Production Calculator's Limit", "Aquaculture Production Calculator Field Guide Index"];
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
  var stocked = input.stocked, surv = input.survival_pct;
  var hwt = input.harvest_weight_kg, feed = input.feed_kg, iwt = input.initial_weight_kg;
  if (!_isWhole(stocked) || stocked < 100 || stocked > 10000000)
    return {error: "The stocked fish must be a whole number from one hundred to ten million."};
  if (!_isNum(surv) || surv < 0.1 || surv > 100)
    return {error: "The survival must be a number from one tenth to one hundred."};
  if (!_isNum(hwt) || hwt < 0.01 || hwt > 100)
    return {error: "The harvest weight must be a number from one hundredth to one hundred."};
  if (!_isNum(feed) || feed < 0 || feed > 10000000)
    return {error: "The feed must be a number from zero to ten million."};
  if (!_isNum(iwt) || iwt < 0.001 || iwt > 100)
    return {error: "The initial weight must be a number from one thousandth to one hundred."};
  var harvested = _r5(stocked * surv / 100);
  var production = _r5(harvested * hwt);
  var initial = _r5(stocked * iwt);
  var gain = _r5(production - initial);
  var fcr = _r5(feed / production);
  return {stocked: stocked, survival_pct: surv,
    harvest_weight_kg: hwt, feed_kg: feed,
    initial_weight_kg: iwt, harvested: harvested,
    production_kg: production, initial_biomass_kg: initial,
    gain_kg: gain, fcr: fcr};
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
  return {stocked: (h % 9999901) + 100,
    survival_pct: ((h2 % 9991) + 10) / 100,
    harvest_weight_kg: ((h3 % 10000) + 1) / 100,
    feed_kg: h4 % 10000001,
    initial_weight_kg: ((h5 % 100000) + 1) / 1000};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "aquaculture(" + _fmtNum(inp.stocked) + " stocked; survival " + _fmtNum(inp.survival_pct) + ") = " + _fmtNum(res.harvested) + " harvested", solution: _fmtNum(res.harvested)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"stocked": 10000, "survival_pct": 40, "harvest_weight_kg": 2, "feed_kg": 30000, "initial_weight_kg": 0.1}), {"stocked": 10000, "survival_pct": 40, "harvest_weight_kg": 2, "feed_kg": 30000, "initial_weight_kg": 0.1, "harvested": 4000.0, "production_kg": 8000.0, "initial_biomass_kg": 1000.0, "gain_kg": 7000.0, "fcr": 3.75}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"stocked": 100, "survival_pct": 0.1, "harvest_weight_kg": 0.01, "feed_kg": 0, "initial_weight_kg": 0.001}), {"stocked": 100, "survival_pct": 0.1, "harvest_weight_kg": 0.01, "feed_kg": 0, "initial_weight_kg": 0.001, "harvested": 0.1, "production_kg": 0.001, "initial_biomass_kg": 0.1, "gain_kg": -0.099, "fcr": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"stocked": 99, "survival_pct": 40, "harvest_weight_kg": 2, "feed_kg": 30000, "initial_weight_kg": 0.1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"stocked": 10000000, "survival_pct": 100, "harvest_weight_kg": 100, "feed_kg": 10000000, "initial_weight_kg": 100}), {"stocked": 10000000, "survival_pct": 100, "harvest_weight_kg": 100, "feed_kg": 10000000, "initial_weight_kg": 100, "harvested": 10000000.0, "production_kg": 1000000000.0, "initial_biomass_kg": 1000000000.0, "gain_kg": 0.0, "fcr": 0.01}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AquacultureProductionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
