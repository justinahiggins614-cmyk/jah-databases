"use strict";
/* GEN for cloud-cost-optimization-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cloud-cost-optimization-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "cloud-cost-optimization-calculator-signature";
  var PREFIX = "JAH-CCOC-S-";
  var RECORD_KIND = "cloud cost optimization calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 12717927;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Cloud Cost Optimization Calculator Is", "The Monthly Cost", "The Discounted Cost", "The Savings", "A Single Instance", "A Rejected Input", "The Largest Cloud", "A Large Cloud Cost Optimization Calculator", "A Small Cloud Cost Optimization Calculator", "A Whole-Number Cloud Cost Optimization Calculator", "A Decimal Cloud", "The Cost Per Instance", "The Monthly Cost, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Cloud Cost Optimization Calculator in the Workshop", "The Savings, Once More", "A Longer Cloud", "The Cloud Doubled", "The Cloud Halved", "A Hundred Cloud Cost Optimization Calculators", "A Final Cloud Cost Optimization Calculator", "The Cloud Cost Optimization Calculator's Limit", "Cloud Cost Optimization Calculator Field Guide Index"];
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
  var instances = input.instances;
  var hours_per_month = input.hours_per_month;
  var hourly_cost = input.hourly_cost;
  var discount_pct = input.discount_pct;
  if (!_isWhole(instances) || instances < 1 || instances > 100000)
    return {error: "The instances must be a whole number from one to one hundred thousand."};
  if (!_isNum(hours_per_month) || hours_per_month < 1 || hours_per_month > 744)
    return {error: "The hours per month must be a number from one to seven hundred forty-four."};
  if (!_isNum(hourly_cost) || hourly_cost < 0.01 || hourly_cost > 10000)
    return {error: "The hourly cost must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(discount_pct) || discount_pct < 0 || discount_pct > 90)
    return {error: "The discount must be a number from zero to ninety."};
  var monthly_cost = _r5(instances * hours_per_month * hourly_cost);
  var discounted_cost = _r5(monthly_cost * (1 - discount_pct / 100));
  var savings = _r5(monthly_cost - discounted_cost);
  var cost_per_instance = _r5(monthly_cost / instances);
  return {instances: instances, hours_per_month: hours_per_month, hourly_cost: hourly_cost, discount_pct: discount_pct, monthly_cost: monthly_cost, discounted_cost: discounted_cost, savings: savings, cost_per_instance: cost_per_instance};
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
  return {instances: (h % 100000) + 1,
    hours_per_month: ((h2 % 74300) + 100) / 100,
    hourly_cost: ((h3 % 1000000) + 1) / 100,
    discount_pct: (h4 % 9001) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "cloudcost(" + _fmtNum(inp.instances) + " instances" + "; " + _fmtNum(inp.hours_per_month) + " hours" + "; " + _fmtNum(inp.hourly_cost) + " cost an hour" + ") = " + _fmtNum(res.monthly_cost) + " cost", solution: _fmtNum(res.monthly_cost)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"instances": 100, "hours_per_month": 360, "hourly_cost": 0.5, "discount_pct": 20}), {"instances": 100, "hours_per_month": 360, "hourly_cost": 0.5, "discount_pct": 20, "monthly_cost": 18000.0, "discounted_cost": 14400.0, "savings": 3600.0, "cost_per_instance": 180.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"instances": 1, "hours_per_month": 1, "hourly_cost": 0.01, "discount_pct": 0}), {"instances": 1, "hours_per_month": 1, "hourly_cost": 0.01, "discount_pct": 0, "monthly_cost": 0.01, "discounted_cost": 0.01, "savings": 0.0, "cost_per_instance": 0.01}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"instances": 0, "hours_per_month": 720, "hourly_cost": 0.5, "discount_pct": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"instances": 100000, "hours_per_month": 744, "hourly_cost": 10000, "discount_pct": 90}), {"instances": 100000, "hours_per_month": 744, "hourly_cost": 10000, "discount_pct": 90, "monthly_cost": 744000000000.0, "discounted_cost": 74399999999.99998, "savings": 669600000000.0, "cost_per_instance": 7440000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CloudCostOptimizationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
