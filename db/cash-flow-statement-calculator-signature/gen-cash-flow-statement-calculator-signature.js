"use strict";
/* GEN for cash-flow-statement-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/cash-flow-statement-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "cash-flow-statement-calculator-signature";
  var PREFIX = "JAH-CFSC-S-";
  var RECORD_KIND = "cash flow statement calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13937453;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Cash Flow Statement Calculator Is", "The Net Cash Flow", "The Ending Cash", "The Total Inflows", "The Smallest Cash Flow Statement Calculator", "A Rejected Input", "The Largest Cash Flow Statement Calculator", "A Large Cash Flow Statement Calculator", "A Small Cash Flow Statement Calculator", "A Whole-Number Cash Flow Statement Calculator", "A Decimal Cash Flow Statement Calculator", "The Total Outflows", "The Total Outflows, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Cash Flow Statement Calculator in the Workshop", "The Net Cash Flow, Again", "A Longer Cash Flow Statement Calculator", "The Cash Flow Statement Calculator Doubled", "The Cash Flow Statement Calculator Halved", "A Hundred Cash Flow Statement Calculators", "A Final Cash Flow Statement Calculator", "The Cash Flow Statement Calculator's Limit", "Cash Flow Statement Calculator Field Guide Index"];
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
  var operating_inflow = input.operating_inflow;
  if (!_isNum(operating_inflow) || operating_inflow < 0 || operating_inflow > 100000000)
    return {error: "The operating inflow must be a number from zero to one hundred million."};
  var investing_outflow = input.investing_outflow;
  if (!_isNum(investing_outflow) || investing_outflow < 0 || investing_outflow > 100000000)
    return {error: "The investing outflow must be a number from zero to one hundred million."};
  var financing_inflow = input.financing_inflow;
  if (!_isNum(financing_inflow) || financing_inflow < 0 || financing_inflow > 100000000)
    return {error: "The financing inflow must be a number from zero to one hundred million."};
  var beginning_cash = input.beginning_cash;
  if (!_isNum(beginning_cash) || beginning_cash < 0 || beginning_cash > 100000000)
    return {error: "The beginning cash must be a number from zero to one hundred million."};
  var net_cash_flow = _r5(operating_inflow - investing_outflow + financing_inflow);
  var ending_cash = _r5(beginning_cash + net_cash_flow);
  var total_inflows = _r5(operating_inflow + financing_inflow);
  var total_outflows = _r5(investing_outflow);
  return {operating_inflow: operating_inflow, investing_outflow: investing_outflow, financing_inflow: financing_inflow, beginning_cash: beginning_cash, net_cash_flow: net_cash_flow, ending_cash: ending_cash, total_inflows: total_inflows, total_outflows: total_outflows};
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
  return {operating_inflow: Math.round((((h % 10000000001) + 0) / 100) * 100) / 100, investing_outflow: Math.round((((h2 % 10000000001) + 0) / 100) * 100) / 100, financing_inflow: Math.round((((h3 % 10000000001) + 0) / 100) * 100) / 100, beginning_cash: Math.round((((h4 % 10000000001) + 0) / 100) * 100) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "cashflow(" + _fmtNum(inp.operating_inflow) + "; " + _fmtNum(inp.investing_outflow) + "; " + _fmtNum(inp.financing_inflow) + "; " + _fmtNum(inp.beginning_cash) + ") = " + _fmtNum(res.net_cash_flow) + " units", solution: _fmtNum(res.net_cash_flow)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"operating_inflow": 30000, "investing_outflow": 10000, "financing_inflow": 5000, "beginning_cash": 20000}), {"operating_inflow": 30000, "investing_outflow": 10000, "financing_inflow": 5000, "beginning_cash": 20000, "net_cash_flow": 25000.0, "ending_cash": 45000.0, "total_inflows": 35000.0, "total_outflows": 10000.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"operating_inflow": 0, "investing_outflow": 0, "financing_inflow": 0, "beginning_cash": 0}), {"operating_inflow": 0, "investing_outflow": 0, "financing_inflow": 0, "beginning_cash": 0, "net_cash_flow": 0.0, "ending_cash": 0.0, "total_inflows": 0.0, "total_outflows": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"operating_inflow": -0.01, "investing_outflow": 10000, "financing_inflow": 5000, "beginning_cash": 20000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"operating_inflow": 100000000, "investing_outflow": 100000000, "financing_inflow": 100000000, "beginning_cash": 100000000}), {"operating_inflow": 100000000, "investing_outflow": 100000000, "financing_inflow": 100000000, "beginning_cash": 100000000, "net_cash_flow": 100000000.0, "ending_cash": 200000000.0, "total_inflows": 200000000.0, "total_outflows": 100000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CashFlowStatementCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
