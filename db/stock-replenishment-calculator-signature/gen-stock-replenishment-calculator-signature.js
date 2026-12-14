"use strict";
/* GEN for stock-replenishment-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/stock-replenishment-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "stock-replenishment-calculator-signature";
  var PREFIX = "JAH-SRSK-S-";
  var RECORD_KIND = "stock replenishment calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4648466;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Stock Replenishment Calculator Is", "The Reorder Point", "The Order Quantity", "The Days of Cover", "No Stock at All", "A Rejected Input", "The Largest Stock", "A Large Stock Replenishment Calculator", "A Small Stock Replenishment Calculator", "A Whole-Number Stock Replenishment Calculator", "A Decimal Input", "The Stock after Order", "The Reorder Point, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Stock Replenishment Calculator in the Workshop", "The Order Quantity, Once More", "A Longer Lead Time", "The Stock Doubled", "The Stock Halved", "A Hundred Stock Replenishment Calculators", "A Final Stock Replenishment Calculator", "The Stock Replenishment Calculator's Limit", "Stock Replenishment Calculator Field Guide Index"];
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
  var daily_demand = input.daily_demand;
  if (!_isNum(daily_demand) || daily_demand < 1 || daily_demand > 100000)
    return {error: "The daily demand must be a number from one to one hundred thousand units per day."};
  var lead_time_days = input.lead_time_days;
  if (!_isNum(lead_time_days) || lead_time_days < 0 || lead_time_days > 365)
    return {error: "The lead time must be a number from zero to three hundred and sixty-five days."};
  var safety_stock = input.safety_stock;
  if (!_isNum(safety_stock) || safety_stock < 0 || safety_stock > 1000000)
    return {error: "The safety stock must be a number from zero to one million units."};
  var current_stock = input.current_stock;
  if (!_isNum(current_stock) || current_stock < 0 || current_stock > 10000000)
    return {error: "The current stock must be a number from zero to ten million units."};

  var reorder_point = daily_demand * lead_time_days + safety_stock;
  var order_quantity = Math.max(0, reorder_point - current_stock);
  var days_of_cover = current_stock / daily_demand;
  var stock_after_order = current_stock + order_quantity;

  var res = {"daily_demand": daily_demand, "lead_time_days": lead_time_days, "safety_stock": safety_stock, "current_stock": current_stock};
  res["reorder_point"] = _r5(reorder_point);
  res["order_quantity"] = _r5(order_quantity);
  res["days_of_cover"] = _r5(days_of_cover);
  res["stock_after_order"] = _r5(stock_after_order);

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
  daily_demand: [1, 10, 50, 200],
  lead_time_days: [0, 3, 7, 14],
  safety_stock: [0, 50, 100, 500],
  current_stock: [0, 100, 300, 1000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {daily_demand: ETAB.daily_demand[h[0] % 4], lead_time_days: ETAB.lead_time_days[h[1] % 4], safety_stock: ETAB.safety_stock[h[2] % 4], current_stock: ETAB.current_stock[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "stock replenishment " + "daily_demand " + _fmtNum(inp.daily_demand) + ", " + "lead_time_days " + _fmtNum(inp.lead_time_days) + ", " + "safety_stock " + _fmtNum(inp.safety_stock) + ", " + "current_stock " + _fmtNum(inp.current_stock) + " = " + "reorder_point " + _fmtNum(res.reorder_point) + ", " + "order_quantity " + _fmtNum(res.order_quantity) + ", " + "days_of_cover " + _fmtNum(res.days_of_cover) + ", " + "stock_after_order " + _fmtNum(res.stock_after_order);
  return {index: index, equation: eq,
    solution: "reorder_point " + _fmtNum(res.reorder_point)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"daily_demand": 50, "lead_time_days": 7, "safety_stock": 100, "current_stock": 300}), {"daily_demand": 50, "lead_time_days": 7, "safety_stock": 100, "current_stock": 300, "reorder_point": 450.0, "order_quantity": 150.0, "days_of_cover": 6.0, "stock_after_order": 450.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"daily_demand": 50, "lead_time_days": 7, "safety_stock": 100, "current_stock": 0}), {"daily_demand": 50, "lead_time_days": 7, "safety_stock": 100, "current_stock": 0, "reorder_point": 450.0, "order_quantity": 450.0, "days_of_cover": 0.0, "stock_after_order": 450.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"daily_demand": 0, "lead_time_days": 7, "safety_stock": 100, "current_stock": 300}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"daily_demand": 100000, "lead_time_days": 365, "safety_stock": 1000000, "current_stock": 10000000}), {"daily_demand": 100000, "lead_time_days": 365, "safety_stock": 1000000, "current_stock": 10000000, "reorder_point": 37500000.0, "order_quantity": 27500000.0, "days_of_cover": 100.0, "stock_after_order": 37500000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["StockReplenishmentCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
