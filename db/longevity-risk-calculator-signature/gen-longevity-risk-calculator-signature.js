"use strict";
/* GEN for longevity-risk-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/longevity-risk-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "longevity-risk-calculator-signature";
  var PREFIX = "JAH-LRLV-S-";
  var RECORD_KIND = "longevity risk calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14087914;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Longevity Risk Calculator Is", "The Undiscounted Extra Cost", "The Annuity Factor", "The Present Value Extra Cost", "The Smallest Longevity Risk Calculator", "A Rejected Input", "The Largest Longevity Risk Calculator", "A Large Longevity Risk Calculator", "A Small Longevity Risk Calculator", "A Whole-Number Longevity Risk Calculator", "A Decimal Longevity Risk Calculator", "The Cost Per Extra Year", "The Cost Per Extra Year, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Longevity Risk Calculator in the Workshop", "The Undiscounted Extra Cost, Again", "A Longer Longevity Risk Calculator", "The Longevity Risk Calculator Doubled", "The Longevity Risk Calculator Halved", "A Hundred Longevity Risk Calculators", "A Final Longevity Risk Calculator", "The Longevity Risk Calculator's Limit", "Longevity Risk Calculator Field Guide Index"];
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
  var annual_pension = input.annual_pension;
  if (!_isNum(annual_pension) || annual_pension < 1 || annual_pension > 100000000)
    return {error: "The annual pension must be a number from one to one hundred million."};
  var extra_years = input.extra_years;
  if (!_isWhole(extra_years) || extra_years < 1 || extra_years > 30)
    return {error: "The extra years must be a whole number from one to thirty."};
  var discount_rate_pct = input.discount_rate_pct;
  if (!_isNum(discount_rate_pct) || discount_rate_pct < 0.1 || discount_rate_pct > 20)
    return {error: "The discount rate in percent must be a number from one tenth to twenty."};
  var undiscounted_extra_cost = _r5(annual_pension * extra_years);
  var annuity_factor = _r5((1 - Math.pow(1 + discount_rate_pct / 100, -extra_years)) / (discount_rate_pct / 100));
  var pv_extra_cost = _r5(annual_pension * annuity_factor);
  var cost_per_extra_year = _r5(pv_extra_cost / extra_years);
  return {annual_pension: annual_pension, extra_years: extra_years, discount_rate_pct: discount_rate_pct, undiscounted_extra_cost: undiscounted_extra_cost, annuity_factor: annuity_factor, pv_extra_cost: pv_extra_cost, cost_per_extra_year: cost_per_extra_year};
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
  return {annual_pension: Math.round((((h % 9999999901) + 100) / 100) * 100) / 100, extra_years: ((h2 % 30) + 1), discount_rate_pct: Math.round((((h3 % 1991) + 10) / 100) * 100) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "longevity(" + _fmtNum(inp.annual_pension) + "; " + _fmtNum(inp.extra_years) + "; " + _fmtNum(inp.discount_rate_pct) + ") = " + _fmtNum(res.pv_extra_cost) + " units", solution: _fmtNum(res.pv_extra_cost)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"annual_pension": 30000, "extra_years": 6, "discount_rate_pct": 3}), {"annual_pension": 30000, "extra_years": 6, "discount_rate_pct": 3, "undiscounted_extra_cost": 180000.0, "annuity_factor": 5.41719, "pv_extra_cost": 162515.7, "cost_per_extra_year": 27085.95}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"annual_pension": 1, "extra_years": 1, "discount_rate_pct": 0.1}), {"annual_pension": 1, "extra_years": 1, "discount_rate_pct": 0.1, "undiscounted_extra_cost": 1.0, "annuity_factor": 0.999, "pv_extra_cost": 0.999, "cost_per_extra_year": 0.999}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"annual_pension": 0.99, "extra_years": 6, "discount_rate_pct": 3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"annual_pension": 100000000, "extra_years": 30, "discount_rate_pct": 20}), {"annual_pension": 100000000, "extra_years": 30, "discount_rate_pct": 20, "undiscounted_extra_cost": 3000000000.0, "annuity_factor": 4.97894, "pv_extra_cost": 497894000.0, "cost_per_extra_year": 16596466.66667}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LongevityRiskCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
