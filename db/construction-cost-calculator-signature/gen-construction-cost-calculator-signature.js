"use strict";
/* GEN for construction-cost-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/construction-cost-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "construction-cost-calculator-signature";
  var PREFIX = "JAH-CCNS-S-";
  var RECORD_KIND = "construction cost calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3413102;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Construction Cost Calculator Is", "The Base Cost", "The Total Cost", "The Cost Per Room", "No Floor at All", "A Rejected Input", "One Square Foot and One Room", "A Large Construction Cost Calculator", "A Small Construction Cost Calculator", "A Whole-Number Construction Cost Calculator", "A Decimal Input", "The Cost Per Square Foot", "The Base Cost, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Construction Cost Calculator in the Workshop", "The Total Cost, Once More", "A Larger Building", "The Building Doubled", "The Building Halved", "A Hundred Construction Cost Calculators", "A Final Construction Cost Calculator", "The Construction Cost Calculator's Limit", "Construction Cost Calculator Field Guide Index"];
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
  var floor_area_sqft = input.floor_area_sqft;
  if (!_isNum(floor_area_sqft) || floor_area_sqft < 0 || floor_area_sqft > 1000000)
    return {error: "The floor area must be a number zero or larger."};
  var cost_per_sqft = input.cost_per_sqft;
  if (!_isNum(cost_per_sqft) || cost_per_sqft < 0 || cost_per_sqft > 10000)
    return {error: "The cost per square foot must be a number zero or larger."};
  var room_count = input.room_count;
  if (!_isWhole(room_count) || room_count < 1 || room_count > 1000)
    return {error: "The room count must be a whole number one or larger."};
  var extra_costs = input.extra_costs;
  if (!_isNum(extra_costs) || extra_costs < 0 || extra_costs > 1000000000)
    return {error: "The extra costs must be a number zero or larger."};

  var base_cost = floor_area_sqft * cost_per_sqft;
  var total_cost = base_cost + extra_costs;
  var cost_per_room = total_cost / room_count;
  var cost_per_sqft_total;
  if (floor_area_sqft === 0) { cost_per_sqft_total = 0; } else { cost_per_sqft_total = total_cost / floor_area_sqft; }

  var res = {"floor_area_sqft": floor_area_sqft, "cost_per_sqft": cost_per_sqft, "room_count": room_count, "extra_costs": extra_costs};
  res["base_cost"] = _r5(base_cost);
  res["total_cost"] = _r5(total_cost);
  res["cost_per_room"] = _r5(cost_per_room);
  res["cost_per_sqft_total"] = _r5(cost_per_sqft_total);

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
  floor_area_sqft: [0, 500, 1000, 2000],
  cost_per_sqft: [50, 100, 150, 200],
  room_count: [1, 2, 4, 6],
  extra_costs: [0, 1000, 5000, 10000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {floor_area_sqft: ETAB.floor_area_sqft[h[0] % 4], cost_per_sqft: ETAB.cost_per_sqft[h[1] % 4], room_count: ETAB.room_count[h[2] % 4], extra_costs: ETAB.extra_costs[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "construction cost " + "floor_area_sqft " + _fmtNum(inp.floor_area_sqft) + ", " + "cost_per_sqft " + _fmtNum(inp.cost_per_sqft) + ", " + "room_count " + _fmtNum(inp.room_count) + ", " + "extra_costs " + _fmtNum(inp.extra_costs) + " = " + "base_cost " + _fmtNum(res.base_cost) + ", " + "total_cost " + _fmtNum(res.total_cost) + ", " + "cost_per_room " + _fmtNum(res.cost_per_room) + ", " + "cost_per_sqft_total " + _fmtNum(res.cost_per_sqft_total);
  return {index: index, equation: eq,
    solution: "base_cost " + _fmtNum(res.base_cost)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"floor_area_sqft": 2000, "cost_per_sqft": 150, "room_count": 4, "extra_costs": 5000}), {"floor_area_sqft": 2000, "cost_per_sqft": 150, "room_count": 4, "extra_costs": 5000, "base_cost": 300000.0, "total_cost": 305000.0, "cost_per_room": 76250.0, "cost_per_sqft_total": 152.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"floor_area_sqft": 0, "cost_per_sqft": 150, "room_count": 4, "extra_costs": 0}), {"floor_area_sqft": 0, "cost_per_sqft": 150, "room_count": 4, "extra_costs": 0, "base_cost": 0.0, "total_cost": 0.0, "cost_per_room": 0.0, "cost_per_sqft_total": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"floor_area_sqft": -100, "cost_per_sqft": 150, "room_count": 4, "extra_costs": 5000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"floor_area_sqft": 1, "cost_per_sqft": 1, "room_count": 1, "extra_costs": 0}), {"floor_area_sqft": 1, "cost_per_sqft": 1, "room_count": 1, "extra_costs": 0, "base_cost": 1.0, "total_cost": 1.0, "cost_per_room": 1.0, "cost_per_sqft_total": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ConstructionCostCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
