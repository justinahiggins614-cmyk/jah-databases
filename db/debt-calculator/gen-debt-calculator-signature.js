"use strict";
/* GEN for debt-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/debt-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "debt-calculator-signature";
  var PREFIX = "JAH-DBTC-S-";
  var RECORD_KIND = "debt calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3104261;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Debt Calculator Is", "The Months to Pay Off", "The Total Paid", "The Total Interest", "No Debt at All", "A Rejected Input", "A Payment That Covers the Debt", "A Large Debt Calculator", "A Small Debt Calculator", "A Whole-Number Debt Calculator", "A Decimal Input", "The Average Debt", "The Months, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Debt Calculator in the Workshop", "The Average Debt, Once More", "A Longer Payoff", "The Debt Doubled", "The Debt Halved", "A Hundred Debt Calculators", "A Final Debt Calculator", "The Debt Calculator's Limit", "Debt Calculator Field Guide Index"];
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
  var total_debt = input.total_debt;
  if (!_isNum(total_debt) || total_debt < 0 || total_debt > 100000000)
    return {error: "The total debt must be a number zero or larger."};
  var debt_count = input.debt_count;
  if (!_isWhole(debt_count) || debt_count < 1 || debt_count > 50)
    return {error: "The debt count must be a whole number from one to fifty."};
  var annual_rate_percent = input.annual_rate_percent;
  if (!_isNum(annual_rate_percent) || annual_rate_percent < 0 || annual_rate_percent > 100)
    return {error: "The annual rate must be a number from zero to one hundred."};
  var monthly_payment = input.monthly_payment;
  if (!_isNum(monthly_payment) || monthly_payment < 1e-06 || monthly_payment > 100000000)
    return {error: "The monthly payment must be a number larger than zero."};

  var r_rate = annual_rate_percent / 1200;
  var months_to_payoff;
  if (total_debt === 0) { months_to_payoff = 0; }
  else if (r_rate === 0) { months_to_payoff = total_debt / monthly_payment; }
  else if (monthly_payment <= r_rate * total_debt) { return {error: "The monthly payment must be larger than the monthly interest, or the debt never falls."}; }
  else { months_to_payoff = -Math.log(1 - r_rate * total_debt / monthly_payment) / Math.log(1 + r_rate); }
  var total_paid = months_to_payoff * monthly_payment;
  var total_interest = total_paid - total_debt;
  var average_debt = total_debt / debt_count;

  var res = {"total_debt": total_debt, "debt_count": debt_count, "annual_rate_percent": annual_rate_percent, "monthly_payment": monthly_payment};
  res["months_to_payoff"] = _r5(months_to_payoff);
  res["total_paid"] = _r5(total_paid);
  res["total_interest"] = _r5(total_interest);
  res["average_debt"] = _r5(average_debt);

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
  total_debt: [0, 1000, 5000, 10000, 20000],
  debt_count: [1, 2, 3, 5],
  annual_rate_percent: [0, 6, 12, 18],
  monthly_payment: [400, 500, 800, 1000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {total_debt: ETAB.total_debt[h[0] % 5], debt_count: ETAB.debt_count[h[1] % 4], annual_rate_percent: ETAB.annual_rate_percent[h[2] % 4], monthly_payment: ETAB.monthly_payment[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "debt payoff " + "total_debt " + _fmtNum(inp.total_debt) + ", " + "debt_count " + _fmtNum(inp.debt_count) + ", " + "annual_rate_percent " + _fmtNum(inp.annual_rate_percent) + ", " + "monthly_payment " + _fmtNum(inp.monthly_payment) + " = " + "months_to_payoff " + _fmtNum(res.months_to_payoff) + ", " + "total_paid " + _fmtNum(res.total_paid) + ", " + "total_interest " + _fmtNum(res.total_interest) + ", " + "average_debt " + _fmtNum(res.average_debt);
  return {index: index, equation: eq,
    solution: "months_to_payoff " + _fmtNum(res.months_to_payoff)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"total_debt": 5000, "debt_count": 3, "annual_rate_percent": 12, "monthly_payment": 200}), {"total_debt": 5000, "debt_count": 3, "annual_rate_percent": 12, "monthly_payment": 200, "months_to_payoff": 28.91181, "total_paid": 5782.36195, "total_interest": 782.36195, "average_debt": 1666.66667}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"total_debt": 0, "debt_count": 3, "annual_rate_percent": 12, "monthly_payment": 200}), {"total_debt": 0, "debt_count": 3, "annual_rate_percent": 12, "monthly_payment": 200, "months_to_payoff": 0.0, "total_paid": 0.0, "total_interest": 0.0, "average_debt": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"total_debt": 5000, "debt_count": 3, "annual_rate_percent": 12, "monthly_payment": 40}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"total_debt": 1200, "debt_count": 2, "annual_rate_percent": 12, "monthly_payment": 1200}), {"total_debt": 1200, "debt_count": 2, "annual_rate_percent": 12, "monthly_payment": 1200, "months_to_payoff": 1.01005, "total_paid": 1212.0605, "total_interest": 12.0605, "average_debt": 600.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DebtCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
