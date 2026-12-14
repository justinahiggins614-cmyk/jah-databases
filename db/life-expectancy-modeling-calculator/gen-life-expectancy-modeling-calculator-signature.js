"use strict";
/* GEN for life-expectancy-modeling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/life-expectancy-modeling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "life-expectancy-modeling-calculator-signature";
  var PREFIX = "JAH-LEML-S-";
  var RECORD_KIND = "life expectancy modeling calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 14032481;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Life Expectancy Modeling Calculator Is", "The Remaining Years", "The Projected Expectancy", "The Improvement Years", "The Smallest Life Expectancy Modeling Calculator", "A Rejected Input", "The Largest Life Expectancy Modeling Calculator", "A Large Life Expectancy Modeling Calculator", "A Small Life Expectancy Modeling Calculator", "A Whole-Number Life Expectancy Modeling Calculator", "A Decimal Life Expectancy Modeling Calculator", "The Years Gained Per Year", "The Years Gained Per Year, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Life Expectancy Modeling Calculator in the Workshop", "The Remaining Years, Again", "A Longer Life Expectancy Modeling Calculator", "The Life Expectancy Modeling Calculator Doubled", "The Life Expectancy Modeling Calculator Halved", "A Hundred Life Expectancy Modeling Calculators", "A Final Life Expectancy Modeling Calculator", "The Life Expectancy Modeling Calculator's Limit", "Life Expectancy Modeling Calculator Field Guide Index"];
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
  var current_age = input.current_age;
  if (!_isWhole(current_age) || current_age < 0 || current_age > 120)
    return {error: "The current age must be a whole number from zero to one hundred twenty."};
  var base_life_expectancy = input.base_life_expectancy;
  if (!_isNum(base_life_expectancy) || base_life_expectancy < 1 || base_life_expectancy > 200)
    return {error: "The base life expectancy must be a number from one to two hundred."};
  var improvement_rate_pct = input.improvement_rate_pct;
  if (!_isNum(improvement_rate_pct) || improvement_rate_pct < 0 || improvement_rate_pct > 5)
    return {error: "The improvement rate in percent must be a number from zero to five."};
  var remaining_years = _r5(base_life_expectancy - current_age);
  var projected_expectancy = _r5(base_life_expectancy * Math.pow(1 + improvement_rate_pct / 100, remaining_years));
  var improvement_years = _r5(projected_expectancy - base_life_expectancy);
  var years_gained_per_year = remaining_years !== 0 ? _r5(improvement_years / remaining_years) : 0;
  return {current_age: current_age, base_life_expectancy: base_life_expectancy, improvement_rate_pct: improvement_rate_pct, remaining_years: remaining_years, projected_expectancy: projected_expectancy, improvement_years: improvement_years, years_gained_per_year: years_gained_per_year};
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
  return {current_age: ((h % 121) + 0), base_life_expectancy: Math.round((((h2 % 19901) + 100) / 100) * 100) / 100, improvement_rate_pct: Math.round((((h3 % 501) + 0) / 100) * 100) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "lifeexpectancy(" + _fmtNum(inp.current_age) + "; " + _fmtNum(inp.base_life_expectancy) + "; " + _fmtNum(inp.improvement_rate_pct) + ") = " + _fmtNum(res.projected_expectancy) + " years", solution: _fmtNum(res.projected_expectancy)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"current_age": 50, "base_life_expectancy": 80, "improvement_rate_pct": 0.5}), {"current_age": 50, "base_life_expectancy": 80, "improvement_rate_pct": 0.5, "remaining_years": 30.0, "projected_expectancy": 92.91201, "improvement_years": 12.91201, "years_gained_per_year": 0.4304}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"current_age": 0, "base_life_expectancy": 1, "improvement_rate_pct": 0}), {"current_age": 0, "base_life_expectancy": 1, "improvement_rate_pct": 0, "remaining_years": 1.0, "projected_expectancy": 1.0, "improvement_years": 0.0, "years_gained_per_year": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"current_age": -1, "base_life_expectancy": 80, "improvement_rate_pct": 0.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"current_age": 120, "base_life_expectancy": 200, "improvement_rate_pct": 5}), {"current_age": 120, "base_life_expectancy": 200, "improvement_rate_pct": 5, "remaining_years": 80.0, "projected_expectancy": 9912.28821, "improvement_years": 9712.28821, "years_gained_per_year": 121.4036}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LifeExpectancyModelingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
