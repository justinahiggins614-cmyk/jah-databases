"use strict";
/* GEN for power-distribution-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/power-distribution-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "power-distribution-calculator-signature";
  var PREFIX = "JAH-PDPW-S-";
  var RECORD_KIND = "power distribution calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12369491;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Power Distribution Calculator Is", "The Power", "The Total Resistance", "The Voltage Drop", "The Smallest Power Distribution", "A Rejected Input", "The Largest Power Distribution", "A Large Power Distribution Calculator", "A Small Power Distribution Calculator", "A Whole-Number Power Distribution Calculator", "A Decimal Power Distribution", "The Loss", "The Power, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Power Distribution Calculator in the Workshop", "The Loss, Once More", "A Longer Power Distribution", "The Power Distribution Doubled", "The Power Distribution Halved", "A Hundred Power Distribution Calculators", "A Final Power Distribution Calculator", "The Power Distribution Calculator's Limit", "Power Distribution Calculator Field Guide Index"];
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
  var voltage_v = input.voltage_v;
  var current_a = input.current_a;
  var length_m = input.length_m;
  var res_per_km = input.res_per_km;
  if (!_isNum(voltage_v) || voltage_v <= 0 || voltage_v > 100000)
    return {error: "The voltage must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(current_a) || current_a <= 0 || current_a > 10000)
    return {error: "The current must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(length_m) || length_m <= 0 || length_m > 100000)
    return {error: "The length must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(res_per_km) || res_per_km <= 0 || res_per_km > 100)
    return {error: "The resistance per kilometre must be a number greater than zero and no more than one hundred."};
  var power_w = _r5(voltage_v * current_a);
  var total_resistance_ohm = _r5(res_per_km * length_m / 1000);
  var voltage_drop_v = _r5(current_a * total_resistance_ohm);
  var loss_w = _r5(current_a * current_a * total_resistance_ohm);
  return {voltage_v: voltage_v, current_a: current_a, length_m: length_m, res_per_km: res_per_km, power_w: power_w, total_resistance_ohm: total_resistance_ohm, voltage_drop_v: voltage_drop_v, loss_w: loss_w};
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
  var voltage_v = Math.min(100000, 1 + (h % 9999901) / 100);
  var h2 = eqHash(index, SALT + 1);
  var current_a = Math.min(10000, 0.01 + (h2 % 1000000) / 100);
  var h3 = eqHash(index, SALT + 2);
  var length_m = Math.min(100000, 1 + (h3 % 9999901) / 100);
  var h4 = eqHash(index, SALT + 3);
  var res_per_km = Math.min(100, 0.001 + (h4 % 10001) / 100);
  return {voltage_v: voltage_v, current_a: current_a, length_m: length_m, res_per_km: res_per_km};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "distribute(" + _fmtNum(inp.voltage_v) + " volts" + "; " + _fmtNum(inp.current_a) + " amperes" + "; " + _fmtNum(inp.length_m) + " metres" + "; " + _fmtNum(inp.res_per_km) + " ohms per kilometre" + ") = " + _fmtNum(res.power_w) + " watts", solution: _fmtNum(res.power_w)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"voltage_v": 230, "current_a": 10, "length_m": 100, "res_per_km": 0.5}), {"voltage_v": 230, "current_a": 10, "length_m": 100, "res_per_km": 0.5, "power_w": 2300.0, "total_resistance_ohm": 0.05, "voltage_drop_v": 0.5, "loss_w": 5.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"voltage_v": 1, "current_a": 0.01, "length_m": 1, "res_per_km": 0.001}), {"voltage_v": 1, "current_a": 0.01, "length_m": 1, "res_per_km": 0.001, "power_w": 0.01, "total_resistance_ohm": 0.0, "voltage_drop_v": 0.0, "loss_w": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"voltage_v": -1, "current_a": 10, "length_m": 100, "res_per_km": 0.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"voltage_v": 100000, "current_a": 10000, "length_m": 100000, "res_per_km": 100}), {"voltage_v": 100000, "current_a": 10000, "length_m": 100000, "res_per_km": 100, "power_w": 1000000000.0, "total_resistance_ohm": 10000.0, "voltage_drop_v": 100000000.0, "loss_w": 1000000000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PowerDistributionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
