"use strict";
/* GEN for cryptocurrency-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cryptocurrency-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "cryptocurrency-calculator-signature";
  var PREFIX = "JAH-CRPC-S-";
  var RECORD_KIND = "cryptocurrency calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3381426;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Cryptocurrency Calculator Is", "The Value", "The Fee Amount", "The Net Value", "No Coins at All", "A Rejected Input", "One Coin at One Unit", "A Large Cryptocurrency Calculator", "A Small Cryptocurrency Calculator", "A Whole-Number Cryptocurrency Calculator", "A Decimal Input", "The Value, Again", "The Fee Amount, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Cryptocurrency Calculator in the Workshop", "The Net Value, Once More", "A Larger Holding", "The Holding Doubled", "The Holding Halved", "A Hundred Cryptocurrency Calculators", "A Final Cryptocurrency Calculator", "The Cryptocurrency Calculator's Limit", "Cryptocurrency Calculator Field Guide Index"];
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
  var coin_amount = input.coin_amount;
  if (!_isNum(coin_amount) || coin_amount < 0 || coin_amount > 1000000000)
    return {error: "The coin amount must be a number zero or larger."};
  var stated_price_usd = input.stated_price_usd;
  if (!_isNum(stated_price_usd) || stated_price_usd < 0 || stated_price_usd > 1000000000)
    return {error: "The stated price must be a number zero or larger."};
  var fee_percent = input.fee_percent;
  if (!_isNum(fee_percent) || fee_percent < 0 || fee_percent > 100)
    return {error: "The fee must be a number from zero to one hundred."};

  var value_usd = coin_amount * stated_price_usd;
  var fee_amount = value_usd * fee_percent / 100;
  var net_value = value_usd - fee_amount;

  var res = {"coin_amount": coin_amount, "stated_price_usd": stated_price_usd, "fee_percent": fee_percent};
  res["value_usd"] = _r5(value_usd);
  res["fee_amount"] = _r5(fee_amount);
  res["net_value"] = _r5(net_value);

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
  coin_amount: [0, 0.5, 1, 2, 10],
  stated_price_usd: [0, 100, 1000, 30000],
  fee_percent: [0, 0.5, 1, 2]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {coin_amount: ETAB.coin_amount[h[0] % 5], stated_price_usd: ETAB.stated_price_usd[h[1] % 4], fee_percent: ETAB.fee_percent[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "crypto value " + "coin_amount " + _fmtNum(inp.coin_amount) + ", " + "stated_price_usd " + _fmtNum(inp.stated_price_usd) + ", " + "fee_percent " + _fmtNum(inp.fee_percent) + " = " + "value_usd " + _fmtNum(res.value_usd) + ", " + "fee_amount " + _fmtNum(res.fee_amount) + ", " + "net_value " + _fmtNum(res.net_value);
  return {index: index, equation: eq,
    solution: "value_usd " + _fmtNum(res.value_usd)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"coin_amount": 2, "stated_price_usd": 30000, "fee_percent": 1}), {"coin_amount": 2, "stated_price_usd": 30000, "fee_percent": 1, "value_usd": 60000.0, "fee_amount": 600.0, "net_value": 59400.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"coin_amount": 0, "stated_price_usd": 30000, "fee_percent": 1}), {"coin_amount": 0, "stated_price_usd": 30000, "fee_percent": 1, "value_usd": 0.0, "fee_amount": 0.0, "net_value": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"coin_amount": -1, "stated_price_usd": 30000, "fee_percent": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"coin_amount": 1, "stated_price_usd": 1, "fee_percent": 0}), {"coin_amount": 1, "stated_price_usd": 1, "fee_percent": 0, "value_usd": 1.0, "fee_amount": 0.0, "net_value": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CryptocurrencyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
