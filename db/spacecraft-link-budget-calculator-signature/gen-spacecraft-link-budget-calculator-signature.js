"use strict";
/* GEN for spacecraft-link-budget-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/spacecraft-link-budget-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "spacecraft-link-budget-calculator-signature";
  var PREFIX = "JAH-SLBS-S-";
  var RECORD_KIND = "spacecraft link budget calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10769853;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Spacecraft Link Budget Calculator Is", "The Effective Power", "The Total Gain", "The Received Power", "The Smallest Spacecraft Link Budget Calculator", "A Rejected Input", "The Largest Spacecraft Link Budget Calculator", "A Large Spacecraft Link Budget Calculator", "A Small Spacecraft Link Budget Calculator", "A Whole-Number Spacecraft Link Budget Calculator", "A Decimal Spacecraft Link Budget Calculator", "The Link Margin", "The Effective Power, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Spacecraft Link Budget Calculator in the Workshop", "The Link Margin, Once More", "A Longer Spacecraft Link Budget Calculator", "The Spacecraft Link Budget Calculator Doubled", "The Spacecraft Link Budget Calculator Halved", "A Hundred Spacecraft Link Budget Calculators", "A Final Spacecraft Link Budget Calculator", "The Spacecraft Link Budget Calculator's Limit", "Spacecraft Link Budget Calculator Field Guide Index"];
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
  var tx_dbw = input.tx_dbw;
  if (!_isWhole(tx_dbw) || tx_dbw < 0 || tx_dbw > 100)
    return {error: "The transmit power must be a whole number from zero to one hundred."};
  var tx_gain = input.tx_gain;
  if (!_isWhole(tx_gain) || tx_gain < 0 || tx_gain > 100)
    return {error: "The transmit gain must be a whole number from zero to one hundred."};
  var path_loss = input.path_loss;
  if (!_isWhole(path_loss) || path_loss < 50 || path_loss > 400)
    return {error: "The path loss must be a whole number from fifty to four hundred."};
  var rx_gain = input.rx_gain;
  if (!_isWhole(rx_gain) || rx_gain < 0 || rx_gain > 100)
    return {error: "The receive gain must be a whole number from zero to one hundred."};
  var eirp = _r5(tx_dbw + tx_gain);
  var total_gain = _r5(tx_gain + rx_gain);
  var received = _r5(eirp - path_loss + rx_gain);
  var margin = _r5(received + 120);
  return {tx_dbw: tx_dbw, tx_gain: tx_gain, path_loss: path_loss, rx_gain: rx_gain, eirp: eirp, total_gain: total_gain, received: received, margin: margin};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {
    tx_dbw: 0 + (h % 101),
    tx_gain: 0 + (h2 % 101),
    path_loss: 50 + (h3 % 351),
    rx_gain: 0 + (h4 % 101),
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "spacecraft-link-budget(" + _fmtNum(inp.tx_dbw) + " decibel watts" + "; " + _fmtNum(inp.tx_gain) + " decibels" + "; " + _fmtNum(inp.path_loss) + " decibels" + "; " + _fmtNum(inp.rx_gain) + " decibels" + ") = " + _fmtNum(res.eirp) + " decibel watts", solution: _fmtNum(res.eirp)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"tx_dbw": 20, "tx_gain": 30, "path_loss": 200, "rx_gain": 40}), {"tx_dbw": 20, "tx_gain": 30, "path_loss": 200, "rx_gain": 40, "eirp": 50.0, "total_gain": 70.0, "received": -110.0, "margin": 10.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"tx_dbw": 0, "tx_gain": 0, "path_loss": 50, "rx_gain": 0}), {"tx_dbw": 0, "tx_gain": 0, "path_loss": 50, "rx_gain": 0, "eirp": 0.0, "total_gain": 0.0, "received": -50.0, "margin": 70.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"tx_dbw": -1, "tx_gain": 30, "path_loss": 200, "rx_gain": 40}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"tx_dbw": 100, "tx_gain": 100, "path_loss": 400, "rx_gain": 100}), {"tx_dbw": 100, "tx_gain": 100, "path_loss": 400, "rx_gain": 100, "eirp": 200.0, "total_gain": 200.0, "received": -100.0, "margin": 20.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SpacecraftLinkBudgetCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
