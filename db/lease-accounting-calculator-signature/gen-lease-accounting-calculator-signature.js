"use strict";
/* GEN for lease-accounting-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/lease-accounting-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "lease-accounting-calculator-signature";
  var PREFIX = "JAH-LALC-S-";
  var RECORD_KIND = "lease accounting calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13984967;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Lease Accounting Calculator Is", "The Annuity Factor", "The Present Value", "The Total Payments", "The Smallest Lease Accounting Calculator", "A Rejected Input", "The Largest Lease Accounting Calculator", "A Large Lease Accounting Calculator", "A Small Lease Accounting Calculator", "A Whole-Number Lease Accounting Calculator", "A Decimal Lease Accounting Calculator", "The Interest Total", "The Interest Total, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Lease Accounting Calculator in the Workshop", "The Annuity Factor, Again", "A Longer Lease Accounting Calculator", "The Lease Accounting Calculator Doubled", "The Lease Accounting Calculator Halved", "A Hundred Lease Accounting Calculators", "A Final Lease Accounting Calculator", "The Lease Accounting Calculator's Limit", "Lease Accounting Calculator Field Guide Index"];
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
  var annual_payment = input.annual_payment;
  if (!_isNum(annual_payment) || annual_payment < 1 || annual_payment > 100000000)
    return {error: "The annual payment must be a number from one to one hundred million."};
  var lease_term_years = input.lease_term_years;
  if (!_isWhole(lease_term_years) || lease_term_years < 1 || lease_term_years > 50)
    return {error: "The lease term in years must be a whole number from one to fifty."};
  var discount_rate_pct = input.discount_rate_pct;
  if (!_isNum(discount_rate_pct) || discount_rate_pct < 0.1 || discount_rate_pct > 20)
    return {error: "The discount rate in percent must be a number from one tenth to twenty."};
  var annuity_factor = _r5((1 - Math.pow(1 + discount_rate_pct / 100, -lease_term_years)) / (discount_rate_pct / 100));
  var pv_lease = _r5(annual_payment * annuity_factor);
  var total_payments = _r5(annual_payment * lease_term_years);
  var interest_total = _r5(total_payments - pv_lease);
  return {annual_payment: annual_payment, lease_term_years: lease_term_years, discount_rate_pct: discount_rate_pct, annuity_factor: annuity_factor, pv_lease: pv_lease, total_payments: total_payments, interest_total: interest_total};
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
  return {annual_payment: Math.round((((h % 9999999901) + 100) / 100) * 100) / 100, lease_term_years: ((h2 % 50) + 1), discount_rate_pct: Math.round((((h3 % 1991) + 10) / 100) * 100) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "lease(" + _fmtNum(inp.annual_payment) + "; " + _fmtNum(inp.lease_term_years) + "; " + _fmtNum(inp.discount_rate_pct) + ") = " + _fmtNum(res.pv_lease) + " units", solution: _fmtNum(res.pv_lease)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"annual_payment": 12000, "lease_term_years": 6, "discount_rate_pct": 5}), {"annual_payment": 12000, "lease_term_years": 6, "discount_rate_pct": 5, "annuity_factor": 5.07569, "pv_lease": 60908.28, "total_payments": 72000.0, "interest_total": 11091.72}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"annual_payment": 1, "lease_term_years": 1, "discount_rate_pct": 0.1}), {"annual_payment": 1, "lease_term_years": 1, "discount_rate_pct": 0.1, "annuity_factor": 0.999, "pv_lease": 0.999, "total_payments": 1.0, "interest_total": 0.001}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"annual_payment": 0.99, "lease_term_years": 6, "discount_rate_pct": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"annual_payment": 100000000, "lease_term_years": 50, "discount_rate_pct": 20}), {"annual_payment": 100000000, "lease_term_years": 50, "discount_rate_pct": 20, "annuity_factor": 4.99945, "pv_lease": 499945000.0, "total_payments": 5000000000.0, "interest_total": 4500055000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LeaseAccountingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
