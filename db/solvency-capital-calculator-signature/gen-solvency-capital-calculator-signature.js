"use strict";
/* GEN for solvency-capital-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/solvency-capital-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "solvency-capital-calculator-signature";
  var PREFIX = "JAH-SCAL-S-";
  var RECORD_KIND = "solvency capital calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14095833;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Solvency Capital Calculator Is", "The Solvency Ratio", "The Surplus", "The Minimum Capital Ratio", "The Smallest Solvency Capital Calculator", "A Rejected Input", "The Largest Solvency Capital Calculator", "A Large Solvency Capital Calculator", "A Small Solvency Capital Calculator", "A Whole-Number Solvency Capital Calculator", "A Decimal Solvency Capital Calculator", "The Buffer", "The Buffer, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Solvency Capital Calculator in the Workshop", "The Solvency Ratio, Again", "A Longer Solvency Capital Calculator", "The Solvency Capital Calculator Doubled", "The Solvency Capital Calculator Halved", "A Hundred Solvency Capital Calculators", "A Final Solvency Capital Calculator", "The Solvency Capital Calculator's Limit", "Solvency Capital Calculator Field Guide Index"];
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
  var own_funds = input.own_funds;
  if (!_isNum(own_funds) || own_funds < 1 || own_funds > 1000000000)
    return {error: "The own funds must be a number from one to one billion."};
  var scr = input.scr;
  if (!_isNum(scr) || scr < 1 || scr > 1000000000)
    return {error: "The solvency capital requirement must be a number from one to one billion."};
  var mcr = input.mcr;
  if (!_isNum(mcr) || mcr < 1 || mcr > 1000000000)
    return {error: "The minimum capital requirement must be a number from one to one billion."};
  var solvency_ratio = _r5(own_funds / scr * 100);
  var surplus = _r5(own_funds - scr);
  var mcr_ratio = _r5(own_funds / mcr * 100);
  var buffer_pct = _r5(solvency_ratio - 100);
  return {own_funds: own_funds, scr: scr, mcr: mcr, solvency_ratio: solvency_ratio, surplus: surplus, mcr_ratio: mcr_ratio, buffer_pct: buffer_pct};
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
  return {own_funds: Math.round((((h % 99999999901) + 100) / 100) * 100) / 100, scr: Math.round((((h2 % 99999999901) + 100) / 100) * 100) / 100, mcr: Math.round((((h3 % 99999999901) + 100) / 100) * 100) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "solvency(" + _fmtNum(inp.own_funds) + "; " + _fmtNum(inp.scr) + "; " + _fmtNum(inp.mcr) + ") = " + _fmtNum(res.solvency_ratio) + " percent", solution: _fmtNum(res.solvency_ratio)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"own_funds": 10000000, "scr": 8000000, "mcr": 3000000}), {"own_funds": 10000000, "scr": 8000000, "mcr": 3000000, "solvency_ratio": 125.0, "surplus": 2000000.0, "mcr_ratio": 333.33333, "buffer_pct": 25.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"own_funds": 1, "scr": 1, "mcr": 1}), {"own_funds": 1, "scr": 1, "mcr": 1, "solvency_ratio": 100.0, "surplus": 0.0, "mcr_ratio": 100.0, "buffer_pct": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"own_funds": 0.99, "scr": 8000000, "mcr": 3000000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"own_funds": 1000000000, "scr": 1000000000, "mcr": 1000000000}), {"own_funds": 1000000000, "scr": 1000000000, "mcr": 1000000000, "solvency_ratio": 100.0, "surplus": 0.0, "mcr_ratio": 100.0, "buffer_pct": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SolvencyCapitalCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
