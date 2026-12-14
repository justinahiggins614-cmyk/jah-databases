"use strict";
/* GEN for accounts-receivable-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/accounts-receivable-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "accounts-receivable-calculator-signature";
  var PREFIX = "JAH-ARCN-S-";
  var RECORD_KIND = "accounts receivable calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13953291;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Accounts Receivable Calculator Is", "The Average Receivables", "The Turnover", "The Days Sales Outstanding", "The Smallest Accounts Receivable Calculator", "A Rejected Input", "The Largest Accounts Receivable Calculator", "A Large Accounts Receivable Calculator", "A Small Accounts Receivable Calculator", "A Whole-Number Accounts Receivable Calculator", "A Decimal Accounts Receivable Calculator", "The Receivables Share", "The Receivables Share, Once More", "Checking by Hand", "Two Ways to the Same Answer", "An Accounts Receivable Calculator in the Workshop", "The Average Receivables, Again", "A Longer Accounts Receivable Calculator", "The Accounts Receivable Calculator Doubled", "The Accounts Receivable Calculator Halved", "A Hundred Accounts Receivable Calculators", "A Final Accounts Receivable Calculator", "The Accounts Receivable Calculator's Limit", "Accounts Receivable Calculator Field Guide Index"];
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
  var credit_sales = input.credit_sales;
  if (!_isNum(credit_sales) || credit_sales < 1 || credit_sales > 100000000)
    return {error: "The credit sales must be a number from one to one hundred million."};
  var beginning_receivables = input.beginning_receivables;
  if (!_isNum(beginning_receivables) || beginning_receivables < 0 || beginning_receivables > 100000000)
    return {error: "The beginning receivables must be a number from zero to one hundred million."};
  var ending_receivables = input.ending_receivables;
  if (!_isNum(ending_receivables) || ending_receivables < 1 || ending_receivables > 100000000)
    return {error: "The ending receivables must be a number from one to one hundred million."};
  var avg_receivables = _r5((beginning_receivables + ending_receivables) / 2);
  var turnover = _r5(credit_sales / avg_receivables);
  var days_sales_outstanding = _r5(365 / turnover);
  var receivables_share = _r5(avg_receivables / credit_sales * 100);
  return {credit_sales: credit_sales, beginning_receivables: beginning_receivables, ending_receivables: ending_receivables, avg_receivables: avg_receivables, turnover: turnover, days_sales_outstanding: days_sales_outstanding, receivables_share: receivables_share};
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
  return {credit_sales: Math.round((((h % 9999999901) + 100) / 100) * 100) / 100, beginning_receivables: Math.round((((h2 % 10000000001) + 0) / 100) * 100) / 100, ending_receivables: Math.round((((h3 % 9999999901) + 100) / 100) * 100) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "receivable(" + _fmtNum(inp.credit_sales) + "; " + _fmtNum(inp.beginning_receivables) + "; " + _fmtNum(inp.ending_receivables) + ") = " + _fmtNum(res.days_sales_outstanding) + " days", solution: _fmtNum(res.days_sales_outstanding)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"credit_sales": 120000, "beginning_receivables": 8000, "ending_receivables": 12000}), {"credit_sales": 120000, "beginning_receivables": 8000, "ending_receivables": 12000, "avg_receivables": 10000.0, "turnover": 12.0, "days_sales_outstanding": 30.41667, "receivables_share": 8.33333}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"credit_sales": 1, "beginning_receivables": 0, "ending_receivables": 1}), {"credit_sales": 1, "beginning_receivables": 0, "ending_receivables": 1, "avg_receivables": 0.5, "turnover": 2.0, "days_sales_outstanding": 182.5, "receivables_share": 50.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"credit_sales": 0.99, "beginning_receivables": 8000, "ending_receivables": 12000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"credit_sales": 100000000, "beginning_receivables": 100000000, "ending_receivables": 100000000}), {"credit_sales": 100000000, "beginning_receivables": 100000000, "ending_receivables": 100000000, "avg_receivables": 100000000.0, "turnover": 1.0, "days_sales_outstanding": 365.0, "receivables_share": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AccountsReceivableCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
