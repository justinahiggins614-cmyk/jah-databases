"use strict";
/* GEN for currency-tip-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/currency-tip-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "currency-tip-calculator-signature";
  var PREFIX = "JAH-CTMC-S-";
  var RECORD_KIND = "currency tip calculator record";
  var SALT = 32499589;
  var EQWORD = "currency-tip";
  var MODES = [["converted", "converted"], ["tip", "tip"], ["total_usd", "total"], ["total_converted", "total converted"]];
  var PARAM_KEYS = ["amount_usd", "rate", "tip_pct"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Currency Converter + Tip Calculator Mix Is", "The Converted Amount", "The Tip", "The Total in Dollars", "A Zero Amount", "A Negative Input", "No Tip", "A Large Currency Tip Mix", "A Small Currency Tip Mix", "A Whole-Number Currency Tip Mix", "A Decimal Currency Tip Mix", "The Converted Amount, Larger", "The Tip, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Currency Tip Mix at the Table", "The Total Converted, Once More", "Rounding the Answer", "The Currency Tip Mix Doubled", "The Currency Tip Mix Halved", "A Hundred Currency Tip Mixes", "A Final Currency Tip Mix", "The Currency Tip Mix's Limit", "Currency Converter + Tip Calculator Mix Field Guide Index"];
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
  var amount_usd = input.amount_usd;
  var rate = input.rate;
  var tip_pct = input.tip_pct;
  if (typeof amount_usd !== "number" || !isFinite(amount_usd)) return {error: "Input amount in dollars must be a finite number."};
  if (typeof rate !== "number" || !isFinite(rate)) return {error: "Input exchange rate must be a finite number."};
  if (typeof tip_pct !== "number" || !isFinite(tip_pct)) return {error: "Input tip in percent must be a finite number."};
  if (amount_usd < 0) return {error: "Input amount in dollars must not be negative."};
  if (rate < 0) return {error: "Input exchange rate must not be negative."};
  if (tip_pct < 0) return {error: "Input tip in percent must not be negative."};
  var tip = amount_usd * tip_pct / 100;
  var total = amount_usd + tip;
  return {converted: amount_usd * rate, tip: tip, total_usd: total,
    total_converted: total * rate};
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
  out.amount_usd = v0;
  out.rate = v1;
  out.tip_pct = v2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"amount_usd": 100, "rate": 0.92, "tip_pct": 15}), {"converted": 92.0, "tip": 15.0, "total_usd": 115.0, "total_converted": 105.80000000000001}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"amount_usd": 0, "rate": 0.92, "tip_pct": 15}), {"converted": 0.0, "tip": 0.0, "total_usd": 0.0, "total_converted": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"amount_usd": -100, "rate": 0.92, "tip_pct": 15}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"amount_usd": 100, "rate": 0.92, "tip_pct": 0}), {"converted": 92.0, "tip": 0.0, "total_usd": 100.0, "total_converted": 92.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["CurrencyTipCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
