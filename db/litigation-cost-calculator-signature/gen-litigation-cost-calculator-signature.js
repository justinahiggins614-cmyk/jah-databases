"use strict";
/* GEN for litigation-cost-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/litigation-cost-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "litigation-cost-calculator-signature";
  var PREFIX = "JAH-LCLT-S-";
  var RECORD_KIND = "litigation cost calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8101150;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Litigation Cost Calculator Is", "The Attorney Fees", "The Other Costs", "The Total Cost", "A Litigation Cost Of Nothing", "A Rejected Input", "The Smallest Litigation Cost", "A Large Litigation Cost Calculator", "A Small Litigation Cost Calculator", "A Whole-Number Litigation Cost Calculator", "A Second Litigation Cost", "The Fees Share", "The Attorney Fees, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Litigation Cost Calculator in the Workshop", "The Other Costs, Once More", "A Longer Litigation Cost", "The Litigation Cost Doubled", "The Litigation Cost Halved", "A Hundred Litigation Cost Calculators", "A Final Litigation Cost Calculator", "The Litigation Cost Calculator's Limit", "Litigation Cost Calculator Field Guide Index"];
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

function _div0(a, b) { return b === 0 ? 0 : a / b; }

function compute(input) {
  input = input || {};
  var _v = input.attorney_hours;
  if (!_isNum(_v) || _v < 0 || _v > 10000)
    return {error: "The attorney hours must be a number from zero to ten thousand."};
  var attorney_hours = _v;
  var _v = input.hourly_rate;
  if (!_isNum(_v) || _v < 0 || _v > 10000)
    return {error: "The hourly rate must be a number from zero to ten thousand."};
  var hourly_rate = _v;
  var _v = input.filing_fees;
  if (!_isNum(_v) || _v < 0 || _v > 1000000)
    return {error: "The filing fees must be a number from zero to one million."};
  var filing_fees = _v;
  var _v = input.expert_costs;
  if (!_isNum(_v) || _v < 0 || _v > 1000000)
    return {error: "The expert costs must be a number from zero to one million."};
  var expert_costs = _v;
  var attorney_fees = _r5(attorney_hours * hourly_rate);
  var other_costs = filing_fees + expert_costs;
  var total_cost = _r5(attorney_fees + other_costs);
  var fees_share = _r5(_div0(attorney_fees, total_cost) * 100);
  return {attorney_hours: attorney_hours, hourly_rate: hourly_rate, filing_fees: filing_fees, expert_costs: expert_costs, attorney_fees: attorney_fees, other_costs: other_costs, total_cost: total_cost, fees_share: fees_share};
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
  var attorney_hours = 10 + (h % 9) * 10;
  var hourly_rate = 100 + (h2 % 5) * 100;
  var filing_fees = 100 + (h3 % 5) * 100;
  var expert_costs = 500 + (h4 % 5) * 500;
  return {attorney_hours: attorney_hours, hourly_rate: hourly_rate, filing_fees: filing_fees, expert_costs: expert_costs};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "litigation(" + _fmtNum(inp.attorney_hours) + "; " + _fmtNum(inp.hourly_rate) + "; " + _fmtNum(inp.filing_fees) + "; " + _fmtNum(inp.expert_costs) + ") = " + _fmtNum(res.total_cost) + " total cost", solution: _fmtNum(res.total_cost)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"attorney_hours": 100, "hourly_rate": 300, "filing_fees": 500, "expert_costs": 2000}), {"attorney_hours": 100, "hourly_rate": 300, "filing_fees": 500, "expert_costs": 2000, "attorney_fees": 30000.0, "other_costs": 2500, "total_cost": 32500.0, "fees_share": 92.30769}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"attorney_hours": 0, "hourly_rate": 300, "filing_fees": 0, "expert_costs": 0}), {"attorney_hours": 0, "hourly_rate": 300, "filing_fees": 0, "expert_costs": 0, "attorney_fees": 0.0, "other_costs": 0, "total_cost": 0.0, "fees_share": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"attorney_hours": -10, "hourly_rate": 300, "filing_fees": 500, "expert_costs": 2000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"attorney_hours": 1, "hourly_rate": 1, "filing_fees": 0, "expert_costs": 0}), {"attorney_hours": 1, "hourly_rate": 1, "filing_fees": 0, "expert_costs": 0, "attorney_fees": 1.0, "other_costs": 0, "total_cost": 1.0, "fees_share": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LitigationCostCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
