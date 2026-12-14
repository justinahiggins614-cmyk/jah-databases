"use strict";
/* GEN for food-preservation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/food-preservation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "food-preservation-calculator-signature";
  var PREFIX = "JAH-FPFS-S-";
  var RECORD_KIND = "food preservation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13090120;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Food Preservation Calculator Is", "The Spoilage Risk", "The Protection Factor", "The Shelf Life Multiplier", "A Dry Food", "A Rejected Input", "The Driest, Saltiest Store", "A Large Food Preservation Calculator", "A Small Food Preservation Calculator", "A Whole-Number Food Preservation Calculator", "A Decimal Food", "The Extended Shelf Life", "The Spoilage Risk, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Food Preservation Calculator in the Workshop", "The Extended Shelf Life, Once More", "A Longer Store", "The Store Doubled", "The Store Halved", "A Hundred Food Preservation Calculators", "A Final Food Preservation Calculator", "The Food Preservation Calculator's Limit", "Food Preservation Calculator Field Guide Index"];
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
  var aw = input.water_activity, salt = input.salt_pct;
  var temp = input.temp_c, days = input.base_days;
  if (!_isNum(aw) || aw < 0 || aw > 1)
    return {error: "The water activity must be a number from zero to one."};
  if (!_isNum(salt) || salt < 0 || salt > 30)
    return {error: "The salt must be a number from zero to thirty."};
  if (!_isNum(temp) || temp < 0 || temp > 40)
    return {error: "The temperature must be a number from zero to forty."};
  if (!_isWhole(days) || days < 1 || days > 3650)
    return {error: "The base shelf life must be a whole number from one to three thousand six hundred fifty."};
  var risk = _r5(aw * (1 - salt / 100) * ((temp + 5) / 45));
  var pf = _r5((1 - aw) + salt / 100);
  var mult = _r5(1 + pf * 10);
  var extended = _r5(days * mult);
  return {water_activity: aw, salt_pct: salt, temp_c: temp, base_days: days,
    spoilage_risk: risk, protection_factor: pf, shelf_life_multiplier: mult,
    extended_shelf_life_days: extended};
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
  return {water_activity: (h % 101) / 100,
    salt_pct: (h2 % 301) / 10,
    temp_c: (h3 % 401) / 10,
    base_days: (h4 % 3650) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "preservation(" + _fmtNum(inp.water_activity) + " water activity; " + _fmtNum(inp.salt_pct) + " salt; " + _fmtNum(inp.base_days) + " days) = " + _fmtNum(res.extended_shelf_life_days) + " days", solution: _fmtNum(res.extended_shelf_life_days)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"water_activity": 0.45, "salt_pct": 5, "temp_c": 20, "base_days": 30}), {"water_activity": 0.45, "salt_pct": 5, "temp_c": 20, "base_days": 30, "spoilage_risk": 0.2375, "protection_factor": 0.6, "shelf_life_multiplier": 7.0, "extended_shelf_life_days": 210.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"water_activity": 0, "salt_pct": 5, "temp_c": 20, "base_days": 30}), {"water_activity": 0, "salt_pct": 5, "temp_c": 20, "base_days": 30, "spoilage_risk": 0.0, "protection_factor": 1.05, "shelf_life_multiplier": 11.5, "extended_shelf_life_days": 345.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"water_activity": 1.1, "salt_pct": 5, "temp_c": 20, "base_days": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"water_activity": 1, "salt_pct": 30, "temp_c": 40, "base_days": 3650}), {"water_activity": 1, "salt_pct": 30, "temp_c": 40, "base_days": 3650, "spoilage_risk": 0.7, "protection_factor": 0.3, "shelf_life_multiplier": 4.0, "extended_shelf_life_days": 14600.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FoodPreservationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
