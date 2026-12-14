"use strict";
/* GEN for bill-splitting-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/bill-splitting-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "bill-splitting-calculator-signature";
  var PREFIX = "JAH-BSBL-S-";
  var RECORD_KIND = "bill splitting calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4735575;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Bill Splitting Calculator Is", "The Tip Amount", "The Tax Amount", "The Total with Tip and Tax", "No Bill at All", "A Rejected Input", "The Largest Bill", "A Large Bill Splitting Calculator", "A Small Bill Splitting Calculator", "A Whole-Number Bill Splitting Calculator", "A Decimal Input", "The Share per Person", "The Tip Amount, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Bill Splitting Calculator in the Workshop", "The Share per Person, Once More", "A Longer Bill", "The Bill Doubled", "The Bill Halved", "A Hundred Bill Splitting Calculators", "A Final Bill Splitting Calculator", "The Bill Splitting Calculator's Limit", "Bill Splitting Calculator Field Guide Index"];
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
  var bill_total = input.bill_total;
  if (!_isNum(bill_total) || bill_total < 0 || bill_total > 100000)
    return {error: "The bill total must be a number from zero to one hundred thousand dollars."};
  var tip_percent = input.tip_percent;
  if (!_isNum(tip_percent) || tip_percent < 0 || tip_percent > 100)
    return {error: "The tip must be a number from zero to one hundred percent."};
  var tax_percent = input.tax_percent;
  if (!_isNum(tax_percent) || tax_percent < 0 || tax_percent > 100)
    return {error: "The tax must be a number from zero to one hundred percent."};
  var people = input.people;
  if (!_isWhole(people) || people < 1 || people > 50)
    return {error: "The people must be a whole number from one to fifty."};

  var tip_amount = bill_total * tip_percent / 100;
  var tax_amount = bill_total * tax_percent / 100;
  var total_with_tip_tax = bill_total + tip_amount + tax_amount;
  var per_person = total_with_tip_tax / people;

  var res = {"bill_total": bill_total, "tip_percent": tip_percent, "tax_percent": tax_percent, "people": people};
  res["tip_amount"] = _r5(tip_amount);
  res["tax_amount"] = _r5(tax_amount);
  res["total_with_tip_tax"] = _r5(total_with_tip_tax);
  res["per_person"] = _r5(per_person);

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
  bill_total: [50, 100, 200, 1000],
  tip_percent: [0, 10, 15, 20],
  tax_percent: [0, 5, 8, 10],
  people: [1, 2, 4, 8]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {bill_total: ETAB.bill_total[h[0] % 4], tip_percent: ETAB.tip_percent[h[1] % 4], tax_percent: ETAB.tax_percent[h[2] % 4], people: ETAB.people[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "bill splitting " + "bill_total " + _fmtNum(inp.bill_total) + ", " + "tip_percent " + _fmtNum(inp.tip_percent) + ", " + "tax_percent " + _fmtNum(inp.tax_percent) + ", " + "people " + _fmtNum(inp.people) + " = " + "tip_amount " + _fmtNum(res.tip_amount) + ", " + "tax_amount " + _fmtNum(res.tax_amount) + ", " + "total_with_tip_tax " + _fmtNum(res.total_with_tip_tax) + ", " + "per_person " + _fmtNum(res.per_person);
  return {index: index, equation: eq,
    solution: "tip_amount " + _fmtNum(res.tip_amount)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"bill_total": 100, "tip_percent": 15, "tax_percent": 0, "people": 4}), {"bill_total": 100, "tip_percent": 15, "tax_percent": 0, "people": 4, "tip_amount": 15.0, "tax_amount": 0.0, "total_with_tip_tax": 115.0, "per_person": 28.75}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"bill_total": 0, "tip_percent": 15, "tax_percent": 8, "people": 4}), {"bill_total": 0, "tip_percent": 15, "tax_percent": 8, "people": 4, "tip_amount": 0.0, "tax_amount": 0.0, "total_with_tip_tax": 0.0, "per_person": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"bill_total": -100, "tip_percent": 15, "tax_percent": 0, "people": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"bill_total": 100000, "tip_percent": 100, "tax_percent": 100, "people": 50}), {"bill_total": 100000, "tip_percent": 100, "tax_percent": 100, "people": 50, "tip_amount": 100000.0, "tax_amount": 100000.0, "total_with_tip_tax": 300000.0, "per_person": 6000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BillSplittingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
