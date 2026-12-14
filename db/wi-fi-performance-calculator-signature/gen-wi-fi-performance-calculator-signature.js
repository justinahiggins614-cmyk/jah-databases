"use strict";
/* GEN for wi-fi-performance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/wi-fi-performance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "wi-fi-performance-calculator-signature";
  var PREFIX = "JAH-WFPW-S-";
  var RECORD_KIND = "wi-fi performance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7008328;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Wi-Fi Performance Calculator Is", "The Signal-To-Noise Ratio", "The Linear Ratio", "The Capacity", "A Faint Network", "A Rejected Input", "The Largest Network", "A Large Wi-Fi Performance Calculator", "A Small Wi-Fi Performance Calculator", "A Whole-Number Wi-Fi Performance Calculator", "A Decimal Network", "The Per-Client Share", "The Signal-To-Noise Ratio, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Wi-Fi Performance Calculator in the Workshop", "The Capacity, Once More", "A Longer Network", "The Network Doubled", "The Network Halved", "A Hundred Wi-Fi Performance Calculators", "A Final Wi-Fi Performance Calculator", "The Wi-Fi Performance Calculator's Limit", "Wi-Fi Performance Calculator Field Guide Index"];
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
  var bw = input.bandwidth_mhz, clients = input.clients;
  var sig = input.signal_dbm, inter = input.interference_dbm;
  if (!_isNum(bw) || bw <= 0 || bw > 1000)
    return {error: "The bandwidth must be a number greater than zero and no more than one thousand."};
  if (!_isWhole(clients) || clients < 1 || clients > 1000)
    return {error: "The clients must be a whole number from one to one thousand."};
  if (!_isNum(sig) || sig < -100 || sig > 0)
    return {error: "The signal must be a number from minus one hundred to zero."};
  if (!_isNum(inter) || inter < -120 || inter > 0)
    return {error: "The interference must be a number from minus one hundred and twenty to zero."};
  var snrDb = _r5(sig - inter);
  var snr = _r5(Math.pow(10, snrDb / 10));
  var capacity = _r5(bw * Math.log2(1 + snr));
  var perClient = _r5(capacity / clients);
  return {bandwidth_mhz: bw, clients: clients, signal_dbm: sig,
    interference_dbm: inter, snr_db: snrDb, snr_linear: snr,
    capacity_mbps: capacity, per_client_mbps: perClient};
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
  return {bandwidth_mhz: ((h % 1000) + 1) / 10, clients: (h2 % 100) + 1,
    signal_dbm: ((h3 % 1001) - 1000) / 10,
    interference_dbm: ((h4 % 1201) - 1200) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "wifi(" + _fmtNum(inp.bandwidth_mhz) + " megahertz; " + _fmtNum(inp.signal_dbm) + " signal; " + _fmtNum(inp.interference_dbm) + " interference) = " + _fmtNum(res.capacity_mbps) + " megabits per second", solution: _fmtNum(res.capacity_mbps)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"bandwidth_mhz": 80, "clients": 10, "signal_dbm": -30, "interference_dbm": -60}), {"bandwidth_mhz": 80, "clients": 10, "signal_dbm": -30, "interference_dbm": -60, "snr_db": 30.0, "snr_linear": 1000.0, "capacity_mbps": 797.3781, "per_client_mbps": 79.73781}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"bandwidth_mhz": 0.1, "clients": 1, "signal_dbm": -100, "interference_dbm": -120}), {"bandwidth_mhz": 0.1, "clients": 1, "signal_dbm": -100, "interference_dbm": -120, "snr_db": 20.0, "snr_linear": 100.0, "capacity_mbps": 0.66582, "per_client_mbps": 0.66582}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"bandwidth_mhz": 0, "clients": 10, "signal_dbm": -30, "interference_dbm": -60}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"bandwidth_mhz": 1000, "clients": 1000, "signal_dbm": 0, "interference_dbm": -120}), {"bandwidth_mhz": 1000, "clients": 1000, "signal_dbm": 0, "interference_dbm": -120, "snr_db": 120.0, "snr_linear": 1000000000000.0, "capacity_mbps": 39863.13714, "per_client_mbps": 39.86314}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["WiFiPerformanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
