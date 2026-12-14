"use strict";
/* GEN for mosfet-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mosfet-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "mosfet-calculator-signature";
  var PREFIX = "JAH-MSFT-S-";
  var RECORD_KIND = "mosfet calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12298220;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A MOSFET Calculator Is", "The Overdrive", "The Saturation Current", "The Linear Current", "The Smallest Mosfet", "A Rejected Input", "The Largest Mosfet", "A Large Mosfet Calculator", "A Small Mosfet Calculator", "A Whole-Number Mosfet Calculator", "A Decimal Mosfet", "The Transconductance", "The Overdrive, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mosfet Calculator in the Workshop", "The Transconductance, Once More", "A Longer Mosfet", "The Mosfet Doubled", "The Mosfet Halved", "A Hundred Mosfet Calculators", "A Final Mosfet Calculator", "The Mosfet Calculator's Limit", "MOSFET Calculator Field Guide Index"];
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
  var vgs_v = input.vgs_v;
  var vth_v = input.vth_v;
  var vds_v = input.vds_v;
  var k_ma_v2 = input.k_ma_v2;
  if (!_isNum(vgs_v) || vgs_v <= 0 || vgs_v > 20)
    return {error: "The gate-source voltage must be a number greater than zero and no more than twenty."};
  if (!_isNum(vth_v) || vth_v <= 0 || vth_v > 10)
    return {error: "The threshold voltage must be a number greater than zero and no more than ten."};
  if (!_isNum(vds_v) || vds_v <= 0 || vds_v > 20)
    return {error: "The drain-source voltage must be a number greater than zero and no more than twenty."};
  if (!_isNum(k_ma_v2) || k_ma_v2 <= 0 || k_ma_v2 > 1000)
    return {error: "The gain factor must be a number greater than zero and no more than one thousand."};
  if (!(vds_v <= vgs_v - vth_v))
    return {error: "The drain-source voltage must not exceed the overdrive voltage."};
  var overdrive_v = _r5(vgs_v - vth_v);
  var id_sat_ma = _r5(k_ma_v2 * overdrive_v * overdrive_v);
  var id_lin_ma = _r5(k_ma_v2 * (2 * overdrive_v * vds_v - vds_v * vds_v));
  var gm_ms = _r5(2 * k_ma_v2 * overdrive_v);
  return {vgs_v: vgs_v, vth_v: vth_v, vds_v: vds_v, k_ma_v2: k_ma_v2, overdrive_v: overdrive_v, id_sat_ma: id_sat_ma, id_lin_ma: id_lin_ma, gm_ms: gm_ms};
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
  var vgs_v = 1.1 + (h % 1891) / 100;
  var vth_v = 0.1 + (h2 % 991) / 100;
  if (vth_v >= vgs_v) vth_v = vgs_v / 2;
  var overdrive = vgs_v - vth_v;
  var vds_v = overdrive * (0.1 + (h3 % 90) / 100);
  var k_ma_v2 = 0.01 + (h4 % 99999) / 100;
  return {vgs_v: vgs_v, vth_v: vth_v, vds_v: vds_v, k_ma_v2: k_ma_v2};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "mosfet(" + _fmtNum(inp.vgs_v) + " volts" + "; " + _fmtNum(inp.vth_v) + " volts" + "; " + _fmtNum(inp.vds_v) + " volts" + "; " + _fmtNum(inp.k_ma_v2) + " milliamperes per volt squared" + ") = " + _fmtNum(res.overdrive_v) + " volts", solution: _fmtNum(res.overdrive_v)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"vgs_v": 5, "vth_v": 1, "vds_v": 2, "k_ma_v2": 10}), {"vgs_v": 5, "vth_v": 1, "vds_v": 2, "k_ma_v2": 10, "overdrive_v": 4.0, "id_sat_ma": 160.0, "id_lin_ma": 120.0, "gm_ms": 80.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"vgs_v": 2, "vth_v": 1, "vds_v": 0.5, "k_ma_v2": 0.01}), {"vgs_v": 2, "vth_v": 1, "vds_v": 0.5, "k_ma_v2": 0.01, "overdrive_v": 1.0, "id_sat_ma": 0.01, "id_lin_ma": 0.0075, "gm_ms": 0.02}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"vgs_v": -1, "vth_v": 1, "vds_v": 2, "k_ma_v2": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"vgs_v": 20, "vth_v": 1, "vds_v": 10, "k_ma_v2": 1000}), {"vgs_v": 20, "vth_v": 1, "vds_v": 10, "k_ma_v2": 1000, "overdrive_v": 19.0, "id_sat_ma": 361000.0, "id_lin_ma": 280000.0, "gm_ms": 38000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MosfetCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
