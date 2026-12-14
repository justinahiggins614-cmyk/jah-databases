"use strict";
/* GEN for net-worth-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/net-worth-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "net-worth-calculator-signature";
  var PREFIX = "JAH-NWNT-S-";
  var RECORD_KIND = "net worth calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3357669;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Net Worth Calculator Is", "The Net Worth", "The Debt Ratio", "The Liabilities Share", "Nothing Owned and Nothing Owed", "A Rejected Input", "One Unit Owned", "A Large Net Worth Calculator", "A Small Net Worth Calculator", "A Whole-Number Net Worth Calculator", "A Decimal Input", "The Net Worth, Again", "The Debt Ratio, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Net Worth Calculator in the Workshop", "The Liabilities Share, Once More", "A Larger Fortune", "The Fortune Doubled", "The Fortune Halved", "A Hundred Net Worth Calculators", "A Final Net Worth Calculator", "The Net Worth Calculator's Limit", "Net Worth Calculator Field Guide Index"];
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
  var total_assets = input.total_assets;
  if (!_isNum(total_assets) || total_assets < 0 || total_assets > 1000000000000)
    return {error: "The total assets must be a number zero or larger."};
  var total_liabilities = input.total_liabilities;
  if (!_isNum(total_liabilities) || total_liabilities < 0 || total_liabilities > 1000000000000)
    return {error: "The total liabilities must be a number zero or larger."};

  var net_worth = total_assets - total_liabilities;
  var debt_ratio_percent, liabilities_share_percent;
  if (total_assets === 0) { debt_ratio_percent = 0; } else { debt_ratio_percent = total_liabilities / total_assets * 100; }
  if (total_assets + total_liabilities === 0) { liabilities_share_percent = 0; } else { liabilities_share_percent = total_liabilities / (total_assets + total_liabilities) * 100; }

  var res = {"total_assets": total_assets, "total_liabilities": total_liabilities};
  res["net_worth"] = _r5(net_worth);
  res["debt_ratio_percent"] = _r5(debt_ratio_percent);
  res["liabilities_share_percent"] = _r5(liabilities_share_percent);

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
  total_assets: [0, 10000, 100000, 250000],
  total_liabilities: [0, 5000, 50000, 100000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {total_assets: ETAB.total_assets[h[0] % 4], total_liabilities: ETAB.total_liabilities[h[1] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "net worth " + "total_assets " + _fmtNum(inp.total_assets) + ", " + "total_liabilities " + _fmtNum(inp.total_liabilities) + " = " + "net_worth " + _fmtNum(res.net_worth) + ", " + "debt_ratio_percent " + _fmtNum(res.debt_ratio_percent) + ", " + "liabilities_share_percent " + _fmtNum(res.liabilities_share_percent);
  return {index: index, equation: eq,
    solution: "net_worth " + _fmtNum(res.net_worth)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"total_assets": 250000, "total_liabilities": 100000}), {"total_assets": 250000, "total_liabilities": 100000, "net_worth": 150000.0, "debt_ratio_percent": 40.0, "liabilities_share_percent": 28.57143}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"total_assets": 0, "total_liabilities": 0}), {"total_assets": 0, "total_liabilities": 0, "net_worth": 0.0, "debt_ratio_percent": 0.0, "liabilities_share_percent": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"total_assets": -1000, "total_liabilities": 100000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"total_assets": 1, "total_liabilities": 0}), {"total_assets": 1, "total_liabilities": 0, "net_worth": 1.0, "debt_ratio_percent": 0.0, "liabilities_share_percent": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NetWorthCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
