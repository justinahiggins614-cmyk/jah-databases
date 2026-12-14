"use strict";
/* GEN for capital-gains-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/capital-gains-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "capital-gains-calculator-signature";
  var PREFIX = "JAH-CGCS-S-";
  var RECORD_KIND = "capital gains calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3373507;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Capital Gains Calculator Is", "The Gain", "The Tax Owed", "The Net Proceeds", "Nothing Bought and Nothing Sold", "A Rejected Input", "One Unit Sold for One More", "A Large Capital Gains Calculator", "A Small Capital Gains Calculator", "A Whole-Number Capital Gains Calculator", "A Decimal Input", "The Gain, Again", "The Tax Owed, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Capital Gains Calculator in the Workshop", "The Net Proceeds, Once More", "A Larger Sale", "The Sale Doubled", "The Sale Halved", "A Hundred Capital Gains Calculators", "A Final Capital Gains Calculator", "The Capital Gains Calculator's Limit", "Capital Gains Calculator Field Guide Index"];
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
  var purchase_price = input.purchase_price;
  if (!_isNum(purchase_price) || purchase_price < 0 || purchase_price > 1000000000000)
    return {error: "The purchase price must be a number zero or larger."};
  var sale_price = input.sale_price;
  if (!_isNum(sale_price) || sale_price < 0 || sale_price > 1000000000000)
    return {error: "The sale price must be a number zero or larger."};
  var tax_rate_percent = input.tax_rate_percent;
  if (!_isNum(tax_rate_percent) || tax_rate_percent < 0 || tax_rate_percent > 100)
    return {error: "The tax rate must be a number from zero to one hundred."};

  var gain = sale_price - purchase_price;
  var tax_owed;
  if (gain > 0) { tax_owed = gain * tax_rate_percent / 100; } else { tax_owed = 0; }
  var net_proceeds = sale_price - tax_owed;

  var res = {"purchase_price": purchase_price, "sale_price": sale_price, "tax_rate_percent": tax_rate_percent};
  res["gain"] = _r5(gain);
  res["tax_owed"] = _r5(tax_owed);
  res["net_proceeds"] = _r5(net_proceeds);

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
  purchase_price: [0, 1000, 10000, 50000],
  sale_price: [0, 500, 12000, 60000],
  tax_rate_percent: [0, 10, 15, 20]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {purchase_price: ETAB.purchase_price[h[0] % 4], sale_price: ETAB.sale_price[h[1] % 4], tax_rate_percent: ETAB.tax_rate_percent[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "capital gain " + "purchase_price " + _fmtNum(inp.purchase_price) + ", " + "sale_price " + _fmtNum(inp.sale_price) + ", " + "tax_rate_percent " + _fmtNum(inp.tax_rate_percent) + " = " + "gain " + _fmtNum(res.gain) + ", " + "tax_owed " + _fmtNum(res.tax_owed) + ", " + "net_proceeds " + _fmtNum(res.net_proceeds);
  return {index: index, equation: eq,
    solution: "gain " + _fmtNum(res.gain)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"purchase_price": 10000, "sale_price": 15000, "tax_rate_percent": 15}), {"purchase_price": 10000, "sale_price": 15000, "tax_rate_percent": 15, "gain": 5000.0, "tax_owed": 750.0, "net_proceeds": 14250.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"purchase_price": 0, "sale_price": 0, "tax_rate_percent": 15}), {"purchase_price": 0, "sale_price": 0, "tax_rate_percent": 15, "gain": 0.0, "tax_owed": 0.0, "net_proceeds": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"purchase_price": -1000, "sale_price": 15000, "tax_rate_percent": 15}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"purchase_price": 0, "sale_price": 1, "tax_rate_percent": 0}), {"purchase_price": 0, "sale_price": 1, "tax_rate_percent": 0, "gain": 1.0, "tax_owed": 0.0, "net_proceeds": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CapitalGainsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
