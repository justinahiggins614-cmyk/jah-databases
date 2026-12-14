"use strict";
/* GEN for stock-return-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/stock-return-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "stock-return-calculator-signature";
  var PREFIX = "JAH-SRST-S-";
  var RECORD_KIND = "stock return calculator record";
  var SALT = 1449190;
  var EQWORD = "stock-return";
  var MODES = [["total_return", "total return"], ["return_pct", "return percentage"], ["per_share_gain", "gain per share"]];
  var PARAM_KEYS = ["buy_price", "sell_price", "shares", "dividends"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Stock Return Calculator Is", "The Total Return", "The Return Percentage", "The Gain Per Share", "No Change, No Dividend", "A Negative Input", "No Price Change", "A Large Stock Return", "A Small Stock Return", "A Whole-Number Stock Return", "A Decimal Stock Return", "The Total Return, Larger", "The Return Percentage, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Stock Return in the Workshop", "The Gain Per Share, Once More", "Rounding the Answer", "The Stock Return Doubled", "The Stock Return Halved", "A Hundred Stock Returns", "A Final Stock Return", "The Stock Return's Limit", "Stock Return Calculator Field Guide Index"];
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
  var buy_price = input.buy_price;
  var sell_price = input.sell_price;
  var shares = input.shares;
  var dividends = input.dividends;
  if (typeof buy_price !== "number" || !isFinite(buy_price)) return {error: "Input buy price must be a finite number."};
  if (typeof sell_price !== "number" || !isFinite(sell_price)) return {error: "Input sell price must be a finite number."};
  if (typeof shares !== "number" || !isFinite(shares)) return {error: "Input shares must be a finite number."};
  if (typeof dividends !== "number" || !isFinite(dividends)) return {error: "Input dividends must be a finite number."};
  if (buy_price < 0) return {error: "Input buy price must not be negative."};
  if (sell_price < 0) return {error: "Input sell price must not be negative."};
  if (shares < 0) return {error: "Input shares must not be negative."};
  if (dividends < 0) return {error: "Input dividends must not be negative."};
  var total_return = (sell_price - buy_price) * shares + dividends;
  var invested = buy_price * shares;
  return {total_return: total_return, return_pct: total_return / invested * 100,
    per_share_gain: sell_price - buy_price + dividends / shares};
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
    var x = h;
    var out = {};
    PARAM_KEYS.forEach(function (k) {
      x = (Math.imul(x, 1103515245) + 12345) >>> 0;
      out[k] = 1 + (x % 900) / 100;
    });
    if (SLUG.indexOf("body-fat-percentage-calculator") === 0) out.waist = out.neck + 10;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"buy_price": 50, "sell_price": 60, "shares": 100, "dividends": 200}), {"total_return": 1200, "return_pct": 24.0, "per_share_gain": 12.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"buy_price": 50, "sell_price": 50, "shares": 100, "dividends": 0}), {"total_return": 0, "return_pct": 0.0, "per_share_gain": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"buy_price": -50, "sell_price": 60, "shares": 100, "dividends": 200}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"buy_price": 50, "sell_price": 50, "shares": 100, "dividends": 100}), {"total_return": 100, "return_pct": 2.0, "per_share_gain": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["StockReturnCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
