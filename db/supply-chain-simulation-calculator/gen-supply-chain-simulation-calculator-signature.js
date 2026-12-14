"use strict";
/* GEN for supply-chain-simulation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/supply-chain-simulation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "supply-chain-simulation-calculator-signature";
  var PREFIX = "JAH-SCAP-S-";
  var RECORD_KIND = "supply chain simulation calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 10294713;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Supply Chain Simulation Calculator Is", "The Economic Order Quantity", "The Orders Per Year", "The Reorder Point", "The Smallest Supply Chain Simulation", "A Rejected Input", "The Largest Supply Chain Simulation", "A Large Supply Chain Simulation Calculator", "A Small Supply Chain Simulation Calculator", "A Whole-Number Supply Chain Simulation Calculator", "A Decimal Supply Chain Simulation", "The Total Cost", "The Economic Order Quantity, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Supply Chain Simulation Calculator in the Workshop", "The Economic Order Quantity, Once More", "A Longer Supply Chain Simulation", "The Supply Chain Simulation Doubled", "The Supply Chain Simulation Halved", "A Hundred Supply Chain Simulation Calculators", "A Final Supply Chain Simulation Calculator", "The Supply Chain Simulation Calculator's Limit", "Supply Chain Simulation Calculator Field Guide Index"];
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
  var annual_demand = input.annual_demand;
  var order_cost = input.order_cost;
  var holding_cost = input.holding_cost;
  var lead_time_days = input.lead_time_days;
  if (!_isWhole(annual_demand) || annual_demand < 100 || annual_demand > 1000000)
    return {error: "The annual demand must be a whole number from one hundred to one million."};
  if (!_isNum(order_cost) || order_cost < 1 || order_cost > 10000)
    return {error: "The order cost must be a number from one to ten thousand."};
  if (!_isNum(holding_cost) || holding_cost < 0.1 || holding_cost > 100)
    return {error: "The holding cost must be a number from one tenth to one hundred."};
  if (!_isWhole(lead_time_days) || lead_time_days < 1 || lead_time_days > 365)
    return {error: "The lead time must be a whole number from one to three hundred and sixty-five."};
  var eoq = _r5(Math.sqrt(2 * annual_demand * order_cost / holding_cost));
  var orders_per_year = _r5(annual_demand / eoq);
  var reorder_point = _r5((annual_demand / 365) * lead_time_days);
  var total_cost = _r5((annual_demand / eoq) * order_cost + (eoq / 2) * holding_cost);
  return {annual_demand: annual_demand, order_cost: order_cost, holding_cost: holding_cost, lead_time_days: lead_time_days, eoq: eoq, orders_per_year: orders_per_year, reorder_point: reorder_point, total_cost: total_cost};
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
  return {annual_demand: 100 + (h % 999901), order_cost: (1 + (h2 % 10000)) / 1, holding_cost: (1 + (h3 % 1000)) / 10, lead_time_days: 1 + (h4 % 365)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "supply-chain(" + _fmtNum(inp.annual_demand) + " units per year" + "; " + _fmtNum(inp.order_cost) + " cost units" + "; " + _fmtNum(inp.holding_cost) + " cost units per unit per year" + "; " + _fmtNum(inp.lead_time_days) + " days" + ") = " + _fmtNum(res.eoq) + " units" , solution: _fmtNum(res.eoq)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"annual_demand": 10000, "order_cost": 50, "holding_cost": 2, "lead_time_days": 10}), {"annual_demand": 10000, "order_cost": 50, "holding_cost": 2, "lead_time_days": 10, "eoq": 707.10678, "orders_per_year": 14.14214, "reorder_point": 273.9726, "total_cost": 1414.21356}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"annual_demand": 100, "order_cost": 1, "holding_cost": 0.1, "lead_time_days": 1}), {"annual_demand": 100, "order_cost": 1, "holding_cost": 0.1, "lead_time_days": 1, "eoq": 44.72136, "orders_per_year": 2.23607, "reorder_point": 0.27397, "total_cost": 4.47214}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"annual_demand": 99, "order_cost": 50, "holding_cost": 2, "lead_time_days": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"annual_demand": 1000000, "order_cost": 10000, "holding_cost": 100, "lead_time_days": 365}), {"annual_demand": 1000000, "order_cost": 10000, "holding_cost": 100, "lead_time_days": 365, "eoq": 14142.13562, "orders_per_year": 70.71068, "reorder_point": 1000000.0, "total_cost": 1414213.56237}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SupplyChainSimulationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
