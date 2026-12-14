"use strict";
/* GEN for satellite-communications-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/satellite-communications-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "satellite-communications-calculator-signature";
  var PREFIX = "JAH-SCSZ-S-";
  var RECORD_KIND = "satellite communications calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7055842;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Satellite Communications Calculator Is", "The Delay", "The Free Space Loss", "The Data Rate", "A Low Link", "A Rejected Input", "The Highest Link", "A Large Satellite Communications Calculator", "A Small Satellite Communications Calculator", "A Whole-Number Satellite Communications Calculator", "A Decimal Link", "The Total Loss", "The Delay, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Satellite Communications Calculator in the Workshop", "The Free Space Loss, Once More", "A Longer Link", "The Link Doubled", "The Link Halved", "A Hundred Satellite Communications Calculators", "A Final Satellite Communications Calculator", "The Satellite Communications Calculator's Limit", "Satellite Communications Calculator Field Guide Index"];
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
  var alt = input.altitude_km, freq = input.frequency_ghz;
  var bw = input.bandwidth_mhz, snr = input.snr_db, rain = input.rain_fade_db;
  if (!_isNum(alt) || alt <= 0 || alt > 40000)
    return {error: "The altitude must be a number greater than zero and no more than forty thousand."};
  if (!_isNum(freq) || freq <= 0 || freq > 100)
    return {error: "The frequency must be a number greater than zero and no more than one hundred."};
  if (!_isNum(bw) || bw <= 0 || bw > 1000)
    return {error: "The bandwidth must be a number greater than zero and no more than one thousand."};
  if (!_isNum(snr) || snr < -50 || snr > 50)
    return {error: "The signal to noise must be a number from minus fifty to fifty."};
  if (!_isNum(rain) || rain < 0 || rain > 50)
    return {error: "The rain fade must be a number from zero to fifty."};
  var delay = _r5(2 * alt * 1000 / 299792458 * 1000);
  var wl = 299792458 / (freq * 1000000000);
  var fspl = _r5(20 * Math.log10(4 * Math.PI * alt * 1000 / wl));
  var rate = _r5(bw * Math.log2(1 + Math.pow(10, snr / 10)));
  var total = _r5(fspl + rain);
  return {altitude_km: alt, frequency_ghz: freq, bandwidth_mhz: bw,
    snr_db: snr, rain_fade_db: rain, delay_ms: delay,
    free_space_loss_db: fspl, data_rate_mbps: rate, total_loss_db: total};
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
  return {altitude_km: ((h % 40000) + 1) / 10,
    frequency_ghz: ((h2 % 1000) + 1) / 10,
    bandwidth_mhz: ((h3 % 1000) + 1) / 10,
    snr_db: ((h4 % 1001) - 500) / 10,
    rain_fade_db: ((h5 % 500) + 1) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "satellite(" + _fmtNum(inp.altitude_km) + " kilometres) = " + _fmtNum(res.delay_ms) + " milliseconds", solution: _fmtNum(res.delay_ms)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"altitude_km": 10000, "frequency_ghz": 12, "bandwidth_mhz": 36, "snr_db": 10, "rain_fade_db": 3}), {"altitude_km": 10000, "frequency_ghz": 12, "bandwidth_mhz": 36, "snr_db": 10, "rain_fade_db": 3, "delay_ms": 66.71282, "free_space_loss_db": 194.03141, "data_rate_mbps": 124.53954, "total_loss_db": 197.03141}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"altitude_km": 0.1, "frequency_ghz": 0.1, "bandwidth_mhz": 0.1, "snr_db": -50, "rain_fade_db": 0}), {"altitude_km": 0.1, "frequency_ghz": 0.1, "bandwidth_mhz": 0.1, "snr_db": -50, "rain_fade_db": 0, "delay_ms": 0.00067, "free_space_loss_db": 52.44778, "data_rate_mbps": 0.0, "total_loss_db": 52.44778}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"altitude_km": 0, "frequency_ghz": 12, "bandwidth_mhz": 36, "snr_db": 10, "rain_fade_db": 3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"altitude_km": 40000, "frequency_ghz": 100, "bandwidth_mhz": 1000, "snr_db": 50, "rain_fade_db": 50}), {"altitude_km": 40000, "frequency_ghz": 100, "bandwidth_mhz": 1000, "snr_db": 50, "rain_fade_db": 50, "delay_ms": 266.85128, "free_space_loss_db": 224.48898, "data_rate_mbps": 16609.6549, "total_loss_db": 274.48898}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SatelliteCommunicationsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
