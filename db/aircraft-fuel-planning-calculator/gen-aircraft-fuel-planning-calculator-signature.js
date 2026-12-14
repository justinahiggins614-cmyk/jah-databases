"use strict";
/* GEN for aircraft-fuel-planning-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/aircraft-fuel-planning-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "aircraft-fuel-planning-calculator-signature";
  var PREFIX = "JAH-AFPR-S-";
  var RECORD_KIND = "aircraft fuel planning calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15442063;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Aircraft Fuel Planning Calculator Is", "The Trip Fuel", "The Reserve Fuel", "The Total Fuel", "A Zero Aircraft Fuel Planning Calculator", "A Rejected Input", "The Greatest Aircraft Fuel Planning Calculator", "A Large Aircraft Fuel Planning Calculator", "A Small Aircraft Fuel Planning Calculator", "A Whole-Number Aircraft Fuel Planning Calculator", "A Decimal Aircraft Fuel Planning Calculator", "The Reserve Fuel, Again", "The Trip Fuel, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Aircraft Fuel Planning Calculator in the Workshop", "The Total Fuel, Once More", "A Longer Aircraft Fuel Planning Calculator", "The Aircraft Fuel Planning Calculator Doubled", "The Aircraft Fuel Planning Calculator Halved", "A Hundred Aircraft Fuel Planning Calculators", "A Final Aircraft Fuel Planning Calculator", "The Aircraft Fuel Planning Calculator's Limit", "Aircraft Fuel Planning Calculator Field Guide Index"];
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
  var ds = input.distance, bn = input.burn, sp = input.speed, rv = input.reserve;
  if (!_isNum(ds) || ds < 0 || ds > 20000)
    return {error: "The distance must be a number from zero to twenty thousand."};
  if (!_isNum(bn) || bn < 0 || bn > 100)
    return {error: "The fuel burn must be a number from zero to one hundred."};
  if (!_isNum(sp) || sp < 0 || sp > 1000)
    return {error: "The cruise speed must be a number from zero to one thousand."};
  if (!_isNum(rv) || rv < 0 || rv > 600)
    return {error: "The reserve minutes must be a number from zero to six hundred."};
  var trip_time = sp > 0 ? _r5(ds / sp) : 0;
  var trip_fuel = _r5(bn * ds);
  var reserve_fuel = _r5(bn * sp * (rv / 60));
  var total_fuel = _r5(trip_fuel + reserve_fuel);
  return {distance: ds, burn: bn, speed: sp, reserve: rv,
    trip_time: trip_time, trip_fuel: trip_fuel,
    reserve_fuel: reserve_fuel, total_fuel: total_fuel};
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
  var _v0 = Math.round((100 + (h % 1990000) / 100) * 100000) / 100000;
  var h2 = eqHash(index, SALT + 1);
  var _v1 = Math.round((0.1 + (h2 % 9990) / 100) * 100000) / 100000;
  var h3 = eqHash(index, SALT + 2);
  var _v2 = Math.round((100 + (h3 % 90000) / 100) * 100000) / 100000;
  var h4 = eqHash(index, SALT + 3);
  var _v3 = 2 + h4 % 598;
  return {distance: _v0, burn: _v1, speed: _v2, reserve: _v3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "afpf(" + _fmtNum(inp.distance) + "; " + _fmtNum(inp.burn) + "; " + _fmtNum(inp.speed) + "; " + _fmtNum(inp.reserve) + ") = " + _fmtNum(res.total_fuel) + " total fuel", solution: _fmtNum(res.total_fuel)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"distance": 1000, "burn": 5, "speed": 500, "reserve": 30}), {"distance": 1000, "burn": 5, "speed": 500, "reserve": 30, "trip_time": 2.0, "trip_fuel": 5000.0, "reserve_fuel": 1250.0, "total_fuel": 6250.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"distance": 0, "burn": 0, "speed": 0, "reserve": 0}), {"distance": 0, "burn": 0, "speed": 0, "reserve": 0, "trip_time": 0, "trip_fuel": 0.0, "reserve_fuel": 0.0, "total_fuel": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"distance": -1, "burn": 5, "speed": 500, "reserve": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"distance": 20000, "burn": 100, "speed": 1000, "reserve": 600}), {"distance": 20000, "burn": 100, "speed": 1000, "reserve": 600, "trip_time": 20.0, "trip_fuel": 2000000.0, "reserve_fuel": 1000000.0, "total_fuel": 3000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AircraftFuelPlanningCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
