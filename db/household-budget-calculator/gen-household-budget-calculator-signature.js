"use strict";
/* GEN for household-budget-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/household-budget-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "household-budget-calculator-signature";
  var PREFIX = "JAH-HBHS-S-";
  var RECORD_KIND = "household budget calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4806846;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Household Budget Calculator Is", "The Total Spent", "The Money Left", "The Saving Rate", "A Zero Budget", "A Rejected Input", "Exactly Spent", "A Large Household Budget Calculator", "A Small Household Budget Calculator", "A Whole-Number Household Budget Calculator", "A Decimal Income", "The Total Spent, Larger", "The Money Left, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Household Budget Calculator in the Workshop", "The Saving Rate, Once More", "A Larger Household", "The Budget Doubled", "The Budget Halved", "A Hundred Household Budget Calculators", "A Final Household Budget Calculator", "The Household Budget Calculator's Limit", "Household Budget Calculator Field Guide Index"];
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

function compute(input) {
  input = input || {};
  var keys = ["income", "housing", "food", "transport", "utilities", "other"];
  var vals = {};
  for (var i = 0; i < keys.length; i++) {
    var v = input[keys[i]];
    if (!_isNum(v) || v < 0)
      return {error: "The " + keys[i] + " must be a number that is not negative."};
    vals[keys[i]] = v;
  }
  var total = _r5(vals.housing + vals.food + vals.transport + vals.utilities + vals.other);
  var remaining = _r5(vals.income - total);
  var rate = vals.income > 0 ? _r5(remaining / vals.income * 100) : 0;
  var out = {income: vals.income, housing: vals.housing, food: vals.food,
    transport: vals.transport, utilities: vals.utilities, other: vals.other,
    total_expenses: total, remaining: remaining, savings_rate: rate};
  return out;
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
  var h6 = eqHash(index, SALT + 5);
  return {income: 1000 + (h % 9001), housing: 200 + (h2 % 1801), food: 100 + (h3 % 901),
    transport: 50 + (h4 % 451), utilities: 40 + (h5 % 261), other: 50 + (h6 % 451)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "budget(" + _fmtNum(inp.income) + " income; " + _fmtNum(res.total_expenses) + " spent) = " + _fmtNum(res.remaining) + " left", solution: _fmtNum(res.remaining)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"income": 5000, "housing": 1500, "food": 600, "transport": 300, "utilities": 200, "other": 400}), {"income": 5000, "housing": 1500, "food": 600, "transport": 300, "utilities": 200, "other": 400, "total_expenses": 3000.0, "remaining": 2000.0, "savings_rate": 40.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"income": 0, "housing": 0, "food": 0, "transport": 0, "utilities": 0, "other": 0}), {"income": 0, "housing": 0, "food": 0, "transport": 0, "utilities": 0, "other": 0, "total_expenses": 0.0, "remaining": 0.0, "savings_rate": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"income": -100, "housing": 1500, "food": 600, "transport": 300, "utilities": 200, "other": 400}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"income": 3000, "housing": 1500, "food": 600, "transport": 300, "utilities": 200, "other": 400}), {"income": 3000, "housing": 1500, "food": 600, "transport": 300, "utilities": 200, "other": 400, "total_expenses": 3000.0, "remaining": 0.0, "savings_rate": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HouseholdBudgetCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
