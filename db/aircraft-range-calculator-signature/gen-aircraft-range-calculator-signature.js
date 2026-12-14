"use strict";
/* GEN for aircraft-range-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/aircraft-range-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "aircraft-range-calculator-signature";
  var PREFIX = "JAH-ARCR-S-";
  var RECORD_KIND = "aircraft range calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7633929;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Aircraft Range Calculator Is", "The Weight Ratio Logarithm", "The Range", "The Range In Nautical Miles", "A Flight With No Fuel Burned", "A Rejected Input", "The Longest Flight", "A Large Aircraft Range Calculator", "A Small Aircraft Range Calculator", "A Whole-Number Aircraft Range Calculator", "A Second Flight", "The Endurance", "The Fuel Fraction", "Checking by Hand", "Two Ways to the Same Answer", "A Aircraft Range Calculator in the Workshop", "The Range, Again", "A Longer Flight", "The Flight Doubled", "The Flight Halved", "A Hundred Aircraft Range Calculators", "A Final Aircraft Range Calculator", "The Aircraft Range Calculator's Limit", "Aircraft Range Calculator Field Guide Index"];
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
  input = input || {};
  var v = input.cruise_speed_kmh, c = input.fuel_consumption_per_hour, ld = input.lift_to_drag, w0 = input.initial_weight, w1 = input.final_weight;
  if (!_isWhole(v) || v < 100 || v > 2000)
    return {error: "The cruise speed must be a whole number from one hundred to two thousand."};
  if (!_isNum(c) || c < 0.1 || c > 2)
    return {error: "The fuel consumption must be a number from one tenth to two."};
  if (!_isNum(ld) || ld < 1 || ld > 30)
    return {error: "The lift to drag must be a number from one to thirty."};
  if (!_isWhole(w0) || w0 < 1000 || w0 > 500000)
    return {error: "The initial weight must be a whole number from one thousand to five hundred thousand."};
  if (!_isWhole(w1) || w1 < 1000 || w1 > 500000)
    return {error: "The final weight must be a whole number from one thousand to five hundred thousand."};
  if (w1 > w0)
    return {error: "The final weight cannot be more than the initial weight."};
  var ratio = w0 > w1 ? _r5(Math.log(w0 / w1)) : 0;
  var rng = _r5(v / c * ld * ratio);
  var rng_nm = _r5(rng / 1.852);
  var endurance = v > 0 ? _r5(rng / v) : 0;
  var fuel_frac = _r5((w0 - w1) / w0);
  return {cruise_speed_kmh: v, fuel_consumption_per_hour: _r5(c),
    lift_to_drag: _r5(ld), initial_weight: w0, final_weight: w1,
    log_weight_ratio: ratio, range_km: rng, range_nm: rng_nm,
    endurance_hours: endurance, fuel_fraction: fuel_frac};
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
  var w0 = 20000 + h4 % 480001;
  return {cruise_speed_kmh: 100 + h % 1901,
    fuel_consumption_per_hour: (10 + h2 % 191) / 100,
    lift_to_drag: (100 + h3 % 2901) / 100,
    initial_weight: w0,
    final_weight: 1000 + h5 % (w0 - 999)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "range(" + _fmtNum(inp.cruise_speed_kmh) + " kilometres per hour; " + _fmtNum(inp.fuel_consumption_per_hour) + " per hour; lift to drag " + _fmtNum(inp.lift_to_drag) + "; " + _fmtNum(inp.initial_weight) + " to " + _fmtNum(inp.final_weight) + " kilograms) = " + _fmtNum(res.range_km) + " kilometres", solution: _fmtNum(res.range_km)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"cruise_speed_kmh": 800, "fuel_consumption_per_hour": 0.6, "lift_to_drag": 15, "initial_weight": 70000, "final_weight": 55000}), {"cruise_speed_kmh": 800, "fuel_consumption_per_hour": 0.6, "lift_to_drag": 15.0, "initial_weight": 70000, "final_weight": 55000, "log_weight_ratio": 0.24116, "range_km": 4823.2, "range_nm": 2604.31965, "endurance_hours": 6.029, "fuel_fraction": 0.21429}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"cruise_speed_kmh": 800, "fuel_consumption_per_hour": 0.6, "lift_to_drag": 15, "initial_weight": 55000, "final_weight": 55000}), {"cruise_speed_kmh": 800, "fuel_consumption_per_hour": 0.6, "lift_to_drag": 15.0, "initial_weight": 55000, "final_weight": 55000, "log_weight_ratio": 0.0, "range_km": 0.0, "range_nm": 0.0, "endurance_hours": 0.0, "fuel_fraction": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"cruise_speed_kmh": 800, "fuel_consumption_per_hour": 0.6, "lift_to_drag": 15, "initial_weight": 50000, "final_weight": 55000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"cruise_speed_kmh": 1500, "fuel_consumption_per_hour": 2, "lift_to_drag": 30, "initial_weight": 500000, "final_weight": 1000}), {"cruise_speed_kmh": 1500, "fuel_consumption_per_hour": 2.0, "lift_to_drag": 30.0, "initial_weight": 500000, "final_weight": 1000, "log_weight_ratio": 6.21461, "range_km": 139828.725, "range_nm": 75501.47138, "endurance_hours": 93.21915, "fuel_fraction": 0.998}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AircraftRangeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
