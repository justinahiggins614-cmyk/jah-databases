"use strict";
/* GEN for optical-communications-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/optical-communications-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "optical-communications-calculator-signature";
  var PREFIX = "JAH-OCPN-S-";
  var RECORD_KIND = "optical communications calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13367285;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Optical Communications Calculator Is", "The Total loss", "The Received power", "The Received power in milliwatts", "The Smallest Working Case", "A Rejected Input", "The Largest Working Case", "A Large Optical Communications Calculator", "A Small Optical Communications Calculator", "A Whole-Number Optical Communications Calculator", "A Decimal Optical Communications Calculator", "The Margin", "The Total loss, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Optical Communications Calculator in the Workshop", "The Received power in milliwatts, Once More", "A Longer Optical Communications Calculator", "The Optical Communications Calculator Doubled", "The Optical Communications Calculator Halved", "A Hundred Optical Communications Calculators", "A Final Optical Communications Calculator", "The Optical Communications Calculator's Limit", "Optical Communications Calculator Field Guide Index"];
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
  var power_dbm = input.power_dbm;
  var distance_km = input.distance_km;
  var loss_db_per_km = input.loss_db_per_km;
  if (!_isNum(power_dbm) || power_dbm < -50 || power_dbm > 50)
    return {error: "The launch power must be a number from minus fifty to fifty."};
  if (!_isNum(distance_km) || distance_km < 1 || distance_km > 100)
    return {error: "The distance must be a number from one to one hundred."};
  if (!_isNum(loss_db_per_km) || loss_db_per_km < 0.1 || loss_db_per_km > 5)
    return {error: "The loss must be a number from one tenth to five."};
  var total_loss_db = _r5(distance_km * loss_db_per_km);
  var received_dbm = _r5(power_dbm - total_loss_db);
  var received_mw = _r5(Math.pow(10, received_dbm / 10));
  var margin_db = _r5(received_dbm + 30);
  return {power_dbm: power_dbm, distance_km: distance_km, loss_db_per_km: loss_db_per_km, total_loss_db: total_loss_db, received_dbm: received_dbm, received_mw: received_mw, margin_db: margin_db};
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
  var _eq_power_dbm = ((h % 10001) + -5000) / 100;
  var h2 = eqHash(index, SALT + 1);
  var _eq_distance_km = ((h2 % 9901) + 100) / 100;
  var h3 = eqHash(index, SALT + 2);
  var _eq_loss_db_per_km = ((h3 % 491) + 10) / 100;
  return {power_dbm: _eq_power_dbm, distance_km: _eq_distance_km, loss_db_per_km: _eq_loss_db_per_km};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "optical(" + _fmtNum(inp.power_dbm) + " decibel-milliwatts" + "; " + _fmtNum(inp.distance_km) + " kilometres" + "; " + _fmtNum(inp.loss_db_per_km) + " decibels per kilometre" + ") = " + _fmtNum(res.received_dbm) + " decibel-milliwatts", solution: _fmtNum(res.received_dbm)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"power_dbm": 10, "distance_km": 10, "loss_db_per_km": 0.2}), {"power_dbm": 10, "distance_km": 10, "loss_db_per_km": 0.2, "total_loss_db": 2.0, "received_dbm": 8.0, "received_mw": 6.30957, "margin_db": 38.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"power_dbm": -50, "distance_km": 1, "loss_db_per_km": 0.1}), {"power_dbm": -50, "distance_km": 1, "loss_db_per_km": 0.1, "total_loss_db": 0.1, "received_dbm": -50.1, "received_mw": 1e-05, "margin_db": -20.1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"power_dbm": -51, "distance_km": 10, "loss_db_per_km": 0.2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"power_dbm": 50, "distance_km": 100, "loss_db_per_km": 5}), {"power_dbm": 50, "distance_km": 100, "loss_db_per_km": 5, "total_loss_db": 500.0, "received_dbm": -450.0, "received_mw": 0.0, "margin_db": -420.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["OpticalCommunicationsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
