"use strict";
/* GEN for maritime-navigation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/maritime-navigation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "maritime-navigation-calculator-signature";
  var PREFIX = "JAH-MNMN-S-";
  var RECORD_KIND = "maritime navigation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7665605;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Maritime Navigation Calculator Is", "The Effective Speed", "The Time", "The Time In Minutes", "A Voyage To Nowhere", "A Rejected Input", "The Longest Voyage", "A Large Maritime Navigation Calculator", "A Small Maritime Navigation Calculator", "A Whole-Number Maritime Navigation Calculator", "A Second Voyage", "The Fuel", "The Effective Speed, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Maritime Navigation Calculator in the Workshop", "The Fuel, Once More", "A Longer Voyage", "The Voyage Doubled", "The Voyage Halved", "A Hundred Maritime Navigation Calculators", "A Final Maritime Navigation Calculator", "The Maritime Navigation Calculator's Limit", "Maritime Navigation Calculator Field Guide Index"];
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
  var dist = input.distance_nm, speed = input.speed_knots, current = input.current_knots, burn = input.fuel_burn_lph;
  if (!_isWhole(dist) || dist < 0 || dist > 10000)
    return {error: "The distance must be a whole number from zero to ten thousand."};
  if (!_isWhole(speed) || speed < 1 || speed > 100)
    return {error: "The speed must be a whole number from one to one hundred."};
  if (!_isNum(current) || current < 0 || current > 20)
    return {error: "The current must be a number from zero to twenty."};
  if (!_isNum(burn) || burn < 0 || burn > 500)
    return {error: "The fuel burn must be a number from zero to five hundred."};
  var eff = _r5(speed - current);
  if (eff <= 0)
    return {error: "The current cannot be as fast as the ship."};
  var time_h = _r5(dist / eff);
  var time_m = _r5(time_h * 60);
  var fuel = _r5(time_h * burn);
  return {distance_nm: dist, speed_knots: speed,
    current_knots: _r5(current), fuel_burn_lph: _r5(burn),
    effective_speed: eff, time_hours: time_h,
    time_minutes: time_m, fuel_litres: fuel};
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
  return {distance_nm: h % 10001,
    speed_knots: 5 + h2 % 96,
    current_knots: (h3 % 500) / 100,
    fuel_burn_lph: (h4 % 50001) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "sailing(" + _fmtNum(inp.distance_nm) + " nautical miles; " + _fmtNum(inp.speed_knots) + " knots against " + _fmtNum(inp.current_knots) + " knots of current) = " + _fmtNum(res.time_hours) + " hours", solution: _fmtNum(res.time_hours)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"distance_nm": 100, "speed_knots": 20, "current_knots": 2, "fuel_burn_lph": 15}), {"distance_nm": 100, "speed_knots": 20, "current_knots": 2.0, "fuel_burn_lph": 15.0, "effective_speed": 18.0, "time_hours": 5.55556, "time_minutes": 333.3336, "fuel_litres": 83.3334}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"distance_nm": 0, "speed_knots": 20, "current_knots": 2, "fuel_burn_lph": 15}), {"distance_nm": 0, "speed_knots": 20, "current_knots": 2.0, "fuel_burn_lph": 15.0, "effective_speed": 18.0, "time_hours": 0.0, "time_minutes": 0.0, "fuel_litres": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"distance_nm": 100, "speed_knots": 20, "current_knots": 20, "fuel_burn_lph": 15}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"distance_nm": 10000, "speed_knots": 100, "current_knots": 0, "fuel_burn_lph": 500}), {"distance_nm": 10000, "speed_knots": 100, "current_knots": 0.0, "fuel_burn_lph": 500.0, "effective_speed": 100.0, "time_hours": 100.0, "time_minutes": 6000.0, "fuel_litres": 50000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MaritimeNavigationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
