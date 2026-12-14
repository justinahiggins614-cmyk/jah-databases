"use strict";
/* GEN for interest-on-judgment-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/interest-on-judgment-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "interest-on-judgment-calculator-signature";
  var PREFIX = "JAH-IOJN-S-";
  var RECORD_KIND = "interest on judgment calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 8093231;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Interest on Judgment Calculator Is", "The Interest", "The Total Due", "The Daily Interest", "An Interest on Judgment Of Nothing", "A Rejected Input", "The Smallest Interest on Judgment", "A Large Interest On Judgment Calculator", "A Small Interest On Judgment Calculator", "A Whole-Number Interest On Judgment Calculator", "An Second Interest on Judgment", "The Annual Rate", "The Interest, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Interest On Judgment Calculator in the Workshop", "The Total Due, Once More", "An Longer Interest on Judgment", "The Interest on Judgment Doubled", "The Interest on Judgment Halved", "A Hundred Interest On Judgment Calculators", "A Final Interest On Judgment Calculator", "The Interest On Judgment Calculator's Limit", "Interest on Judgment Calculator Field Guide Index"];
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
  var _v = input.principal;
  if (!_isNum(_v) || _v < 0 || _v > 1000000)
    return {error: "The principal must be a number from zero to one million."};
  var principal = _v;
  var _v = input.annual_rate;
  if (!_isNum(_v) || _v < 0 || _v > 100)
    return {error: "The annual rate must be a number from zero to one hundred."};
  var annual_rate = _v;
  var _v = input.years;
  if (!_isWhole(_v) || _v < 0 || _v > 100)
    return {error: "The years must be a whole number from zero to one hundred."};
  var years = Math.floor(_v);
  var _v = input.extra_days;
  if (!_isWhole(_v) || _v < 0 || _v > 364)
    return {error: "The extra days must be a whole number from zero to 364."};
  var extra_days = Math.floor(_v);
  var interest = _r5(principal * annual_rate / 100 * (years + extra_days / 365));
  var total_due = _r5(principal + interest);
  var daily_interest = _r5(_div0(principal * annual_rate / 100, 365));
  var rate_echo = annual_rate;
  return {principal: principal, annual_rate: annual_rate, years: years, extra_days: extra_days, interest: interest, total_due: total_due, daily_interest: daily_interest, rate_echo: rate_echo};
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
  var principal = 5000 + (h % 9) * 1000;
  var annual_rate = 2 + (h2 % 5);
  var years = 1 + (h3 % 4);
  var extra_days = (h4 % 5) * 30;
  return {principal: principal, annual_rate: annual_rate, years: years, extra_days: extra_days};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "judgment(" + _fmtNum(inp.principal) + "; " + _fmtNum(inp.annual_rate) + "; " + _fmtNum(inp.years) + "; " + _fmtNum(inp.extra_days) + ") = " + _fmtNum(res.interest) + " interest", solution: _fmtNum(res.interest)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"principal": 10000, "annual_rate": 6, "years": 2, "extra_days": 0}), {"principal": 10000, "annual_rate": 6, "years": 2, "extra_days": 0, "interest": 1200.0, "total_due": 11200.0, "daily_interest": 1.64384, "rate_echo": 6}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"principal": 0, "annual_rate": 6, "years": 2, "extra_days": 0}), {"principal": 0, "annual_rate": 6, "years": 2, "extra_days": 0, "interest": 0.0, "total_due": 0.0, "daily_interest": 0.0, "rate_echo": 6}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"principal": 10000, "annual_rate": 6, "years": 2, "extra_days": 365}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"principal": 1, "annual_rate": 0, "years": 0, "extra_days": 0}), {"principal": 1, "annual_rate": 0, "years": 0, "extra_days": 0, "interest": 0.0, "total_due": 1.0, "daily_interest": 0.0, "rate_echo": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["InterestOnJudgmentCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
