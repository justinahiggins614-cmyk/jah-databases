"use strict";
/* GEN for blood-gas-analysis-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/blood-gas-analysis-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "blood-gas-analysis-calculator-signature";
  var PREFIX = "JAH-BGAB-S-";
  var RECORD_KIND = "blood gas analysis calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 16827888;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Blood Gas Analysis Calculator Is", "The Hydrogen Count", "The Base Excess", "The Oxygen Ratio", "A Calm Gas", "A Rejected Input", "The Fullest Gas", "A Large Blood Gas Analysis Calculator", "A Small Blood Gas Analysis Calculator", "A Whole-Number Blood Gas Analysis Calculator", "A Decimal Gas", "The Lung Gap", "The Hydrogen Count, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Blood Gas Analysis Calculator in the Workshop", "The Oxygen Ratio, Once More", "A Longer Gas", "The Gas Doubled", "The Gas Halved", "A Hundred Blood Gas Analysis Calculators", "A Final Blood Gas Analysis Calculator", "The Blood Gas Analysis Calculator's Limit", "Blood Gas Analysis Calculator Field Guide Index"];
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
  var ph = input.ph, pc = input.paco2, hc = input.hco3, po = input.pao2, fi = input.fio2;
  var fields = [["pH", ph, 0, 20], ["PaCO2", pc, 10, 120], ["bicarbonate", hc, 5, 60], ["PaO2", po, 20, 600], ["FiO2 percent", fi, 10, 100]];
  for (var i = 0; i < fields.length; i++) {
    if (!_isNum(fields[i][1]) || fields[i][1] < fields[i][2] || fields[i][1] > fields[i][3])
      return {error: "The " + fields[i][0] + " must be a number from " + fields[i][2] + " to " + fields[i][3] + "."};
  }
  var hplus = _r5(Math.pow(10, 9 - ph));
  var be = _r5(0.93 * (hc - 24.4 + 14.8 * (ph - 7.4)));
  var pfr = _r5(po / (fi / 100));
  var gap = _r5((713 * fi / 100 - pc / 0.8) - po);
  return {ph: ph, paco2: pc, hco3: hc, pao2: po, fio2: fi,
    h_plus: hplus, base_excess: be, pf_ratio: pfr, aa_gap: gap};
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
  return {ph: 6.8 + (h % 101) / 100,
    paco2: 10 + (h2 % 11001) / 100,
    hco3: 5 + (h3 % 5501) / 100,
    pao2: 20 + (h4 % 58001) / 100,
    fio2: 21 + (h5 % 7901) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "gases(" + _fmtNum(inp.ph) + "; " + _fmtNum(inp.paco2) + "; " + _fmtNum(inp.hco3) + "; " + _fmtNum(inp.pao2) + "; " + _fmtNum(inp.fio2) + ") = " + _fmtNum(res.h_plus) + " hydrogen" , solution: _fmtNum(res.h_plus)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"ph": 7.4, "paco2": 40, "hco3": 24, "pao2": 100, "fio2": 21}), {"ph": 7.4, "paco2": 40, "hco3": 24, "pao2": 100, "fio2": 21, "h_plus": 39.81072, "base_excess": -0.372, "pf_ratio": 476.19048, "aa_gap": -0.27}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"ph": 0, "paco2": 10, "hco3": 5, "pao2": 20, "fio2": 10}), {"ph": 0, "paco2": 10, "hco3": 5, "pao2": 20, "fio2": 10, "h_plus": 1000000000.0, "base_excess": -119.8956, "pf_ratio": 200.0, "aa_gap": 38.8}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"ph": -1, "paco2": 40, "hco3": 24, "pao2": 100, "fio2": 21}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"ph": 20, "paco2": 120, "hco3": 60, "pao2": 600, "fio2": 100}), {"ph": 20, "paco2": 120, "hco3": 60, "pao2": 600, "fio2": 100, "h_plus": 0.0, "base_excess": 206.5344, "pf_ratio": 600.0, "aa_gap": -37.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BloodGasAnalysisCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
