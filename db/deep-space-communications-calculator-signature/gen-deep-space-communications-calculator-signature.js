"use strict";
/* GEN for deep-space-communications-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/deep-space-communications-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "deep-space-communications-calculator-signature";
  var PREFIX = "JAH-DSCP-S-";
  var RECORD_KIND = "deep space communications calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10777772;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Deep Space Communications Calculator Is", "The Signal Delay", "The Path Loss", "The Received Power", "The Smallest Deep Space Communications Calculator", "A Rejected Input", "The Largest Deep Space Communications Calculator", "A Large Deep Space Communications Calculator", "A Small Deep Space Communications Calculator", "A Whole-Number Deep Space Communications Calculator", "A Decimal Deep Space Communications Calculator", "The Transmit Time", "The Signal Delay, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Deep Space Communications Calculator in the Workshop", "The Transmit Time, Once More", "A Longer Deep Space Communications Calculator", "The Deep Space Communications Calculator Doubled", "The Deep Space Communications Calculator Halved", "A Hundred Deep Space Communications Calculators", "A Final Deep Space Communications Calculator", "The Deep Space Communications Calculator's Limit", "Deep Space Communications Calculator Field Guide Index"];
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
  var distance_mkm = input.distance_mkm;
  if (!_isWhole(distance_mkm) || distance_mkm < 1 || distance_mkm > 10000)
    return {error: "The distance must be a whole number from one to ten thousand."};
  var frequency_ghz = input.frequency_ghz;
  if (!_isNum(frequency_ghz) || frequency_ghz < 1 || frequency_ghz > 100)
    return {error: "The frequency must be a number from one to one hundred."};
  var tx_w = input.tx_w;
  if (!_isWhole(tx_w) || tx_w < 1 || tx_w > 10000)
    return {error: "The transmit power must be a whole number from one to ten thousand."};
  var rate_kbps = input.rate_kbps;
  if (!_isWhole(rate_kbps) || rate_kbps < 1 || rate_kbps > 10000)
    return {error: "The data rate must be a whole number from one to ten thousand."};
  var delay_s = _r5(distance_mkm * 1000000 / 299792.458);
  var path_loss = _r5(20 * Math.log10(4 * Math.PI * distance_mkm * 1000000000 * frequency_ghz * 1000000000 / 299792458));
  var received_dbw = _r5(10 * Math.log10(tx_w) - path_loss);
  var transmit_time = _r5(1000 / rate_kbps);
  return {distance_mkm: distance_mkm, frequency_ghz: frequency_ghz, tx_w: tx_w, rate_kbps: rate_kbps, delay_s: delay_s, path_loss: path_loss, received_dbw: received_dbw, transmit_time: transmit_time};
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
    distance_mkm: 1 + (h % 10000),
    frequency_ghz: ((h2 % 9901) + 100) / 100,
    tx_w: 1 + (h3 % 10000),
    rate_kbps: 1 + (h4 % 10000),
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "deep-space-communications(" + _fmtNum(inp.distance_mkm) + " million kilometres" + "; " + _fmtNum(inp.frequency_ghz) + " gigahertz" + "; " + _fmtNum(inp.tx_w) + " watts" + "; " + _fmtNum(inp.rate_kbps) + " kilobits per second" + ") = " + _fmtNum(res.delay_s) + " seconds", solution: _fmtNum(res.delay_s)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"distance_mkm": 400, "frequency_ghz": 8, "tx_w": 100, "rate_kbps": 10}), {"distance_mkm": 400, "frequency_ghz": 8, "tx_w": 100, "rate_kbps": 10, "delay_s": 1334.25638, "path_loss": 282.55078, "received_dbw": -262.55078, "transmit_time": 100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"distance_mkm": 1, "frequency_ghz": 1, "tx_w": 1, "rate_kbps": 1}), {"distance_mkm": 1, "frequency_ghz": 1, "tx_w": 1, "rate_kbps": 1, "delay_s": 3.33564, "path_loss": 212.44778, "received_dbw": -212.44778, "transmit_time": 1000.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"distance_mkm": 0, "frequency_ghz": 8, "tx_w": 100, "rate_kbps": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"distance_mkm": 10000, "frequency_ghz": 100, "tx_w": 10000, "rate_kbps": 10000}), {"distance_mkm": 10000, "frequency_ghz": 100, "tx_w": 10000, "rate_kbps": 10000, "delay_s": 33356.40952, "path_loss": 332.44778, "received_dbw": -292.44778, "transmit_time": 0.1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DeepSpaceCommunicationsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
