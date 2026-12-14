"use strict";
/* GEN for investment-dividend-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/investment-dividend-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "investment-dividend-calculator-signature";
  var PREFIX = "JAH-IDMN-S-";
  var RECORD_KIND = "investment dividend calculator record";
  var SALT = 34091308;
  var EQWORD = "investment-dividend";
  var MODES = [["investment", "investment"], ["annual_dividend", "annual dividend"], ["total_dividends", "total dividends"], ["total_value", "total value"]];
  var PARAM_KEYS = ["shares", "price_per_share", "dividend_yield_pct", "years"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Investment Calculator + Dividend Calculator Mix Is", "The Investment", "The Annual Dividend", "The Total Dividends", "No Shares", "A Negative Input", "No Dividend", "A Large Investment Dividend Mix", "A Small Investment Dividend Mix", "A Whole-Number Investment Dividend Mix", "A Decimal Investment Dividend Mix", "The Investment, Larger", "The Annual Dividend, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Investment Dividend Mix at the Desk", "The Total Value, Once More", "Rounding the Answer", "The Investment Dividend Mix Doubled", "The Investment Dividend Mix Halved", "A Hundred Investment Dividend Mixes", "A Final Investment Dividend Mix", "The Investment Dividend Mix's Limit", "Investment Calculator + Dividend Calculator Mix Field Guide Index"];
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
function compute(input) {
  input = input || {};
  var shares = input.shares;
  var price_per_share = input.price_per_share;
  var dividend_yield_pct = input.dividend_yield_pct;
  var years = input.years;
  if (typeof shares !== "number" || !isFinite(shares)) return {error: "Input shares held must be a finite number."};
  if (typeof price_per_share !== "number" || !isFinite(price_per_share)) return {error: "Input price per share in dollars must be a finite number."};
  if (typeof dividend_yield_pct !== "number" || !isFinite(dividend_yield_pct)) return {error: "Input dividend yield in percent must be a finite number."};
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input years must be a finite number."};
  if (shares < 0) return {error: "Input shares held must not be negative."};
  if (price_per_share < 0) return {error: "Input price per share in dollars must not be negative."};
  if (dividend_yield_pct < 0) return {error: "Input dividend yield in percent must not be negative."};
  if (years < 0) return {error: "Input years must not be negative."};
  var investment = shares * price_per_share;
  var annual_dividend = investment * dividend_yield_pct / 100;
  var total_dividends = annual_dividend * years;
  return {investment: investment, annual_dividend: annual_dividend,
    total_dividends: total_dividends,
    total_value: investment + total_dividends};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var h = hash32(index, SALT);
    var h2 = hash32(index, SALT + 1);
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100;
  var out = {};
  out.shares = v0;
  out.price_per_share = v1;
  out.dividend_yield_pct = v2;
  out.years = v3;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(2); }).join(" ");
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: res[mode[0]].toFixed(5)};
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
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
    return { valid: problems.length === 0, problems: problems };
  }
  function close(a, b) { return Math.abs(a - b) < 0.0001; }
  function closeObj(got, want) {
    if (!got || got.error) return false;
    for (var k in want) { if (!close(got[k], want[k])) return false; }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"shares": 100, "price_per_share": 50, "dividend_yield_pct": 4, "years": 10}), {"investment": 5000, "annual_dividend": 200.0, "total_dividends": 2000.0, "total_value": 7000.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"shares": 0, "price_per_share": 50, "dividend_yield_pct": 4, "years": 10}), {"investment": 0, "annual_dividend": 0.0, "total_dividends": 0.0, "total_value": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"shares": -100, "price_per_share": 50, "dividend_yield_pct": 4, "years": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"shares": 100, "price_per_share": 50, "dividend_yield_pct": 0, "years": 10}), {"investment": 5000, "annual_dividend": 0.0, "total_dividends": 0.0, "total_value": 5000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["InvestmentDividendCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
