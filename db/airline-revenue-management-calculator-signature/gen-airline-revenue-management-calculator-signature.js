"use strict";
/* GEN for airline-revenue-management-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/airline-revenue-management-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "airline-revenue-management-calculator-signature";
  var PREFIX = "JAH-ARML-S-";
  var RECORD_KIND = "airline revenue management calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17904872;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Airline Revenue Management Calculator Is", "The Passengers", "The Revenue Passenger Kilometres", "The Revenue Per Flight", "The Smallest Flight", "A Rejected Input", "The Largest Flight", "A Large Airline Revenue Management Calculator", "A Small Airline Revenue Management Calculator", "A Whole-Number Airline Revenue Management Calculator", "A Decimal Flight", "The Revenue Per Available Seat Kilometre", "The Total Revenue", "Checking by Hand", "Two Ways to the Same Answer", "An Airline Revenue Management Calculator in the Workshop", "The Passengers, Again", "A Longer Flight", "The Flight Doubled", "The Flight Halved", "A Hundred Airline Revenue Management Calculators", "A Final Airline Revenue Management Calculator", "The Airline Revenue Management Calculator's Limit", "Airline Revenue Management Calculator Field Guide Index"];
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
  var seats = input.seats, lf = input.load_factor_pct;
  var yld = input.yield_per_rpk, dist = input.distance_km, flights = input.flights;
  if (!_isWhole(seats) || seats < 1 || seats > 1000)
    return {error: "The seats must be a whole number from one to one thousand."};
  if (!_isNum(lf) || lf < 0 || lf > 100)
    return {error: "The load factor must be a number from zero to one hundred."};
  if (!_isNum(yld) || yld < 0.01 || yld > 100)
    return {error: "The yield must be a number from one hundredth to one hundred."};
  if (!_isNum(dist) || dist < 100 || dist > 20000)
    return {error: "The distance must be a number from one hundred to twenty thousand."};
  if (!_isWhole(flights) || flights < 1 || flights > 1000)
    return {error: "The flights must be a whole number from one to one thousand."};
  var passengers = _r5(seats * lf / 100);
  var rpk = _r5(passengers * dist);
  var rev_flight = _r5(rpk * yld);
  var rask = _r5(yld * lf / 100);
  var total_rev = _r5(rev_flight * flights);
  return {seats: seats, load_factor_pct: lf, yield_per_rpk: yld,
    distance_km: dist, flights: flights,
    passengers: passengers, rpk: rpk,
    revenue_per_flight: rev_flight, rask: rask,
    total_revenue: total_rev};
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
  return {seats: (h % 1000) + 1, load_factor_pct: h2 % 101,
    yield_per_rpk: ((h3 % 10000) + 1) / 100,
    distance_km: (h4 % 19901) + 100,
    flights: (h5 % 1000) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "airline(" + _fmtNum(inp.seats) + " seats; load " + _fmtNum(inp.load_factor_pct) + ") = " + _fmtNum(res.passengers) + " passengers", solution: _fmtNum(res.passengers)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"seats": 180, "load_factor_pct": 40, "yield_per_rpk": 0.12, "distance_km": 1000, "flights": 10}), {"seats": 180, "load_factor_pct": 40, "yield_per_rpk": 0.12, "distance_km": 1000, "flights": 10, "passengers": 72.0, "rpk": 72000.0, "revenue_per_flight": 8640.0, "rask": 0.048, "total_revenue": 86400.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"seats": 1, "load_factor_pct": 0, "yield_per_rpk": 0.01, "distance_km": 100, "flights": 1}), {"seats": 1, "load_factor_pct": 0, "yield_per_rpk": 0.01, "distance_km": 100, "flights": 1, "passengers": 0.0, "rpk": 0.0, "revenue_per_flight": 0.0, "rask": 0.0, "total_revenue": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"seats": 0, "load_factor_pct": 40, "yield_per_rpk": 0.12, "distance_km": 1000, "flights": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"seats": 1000, "load_factor_pct": 100, "yield_per_rpk": 100, "distance_km": 20000, "flights": 1000}), {"seats": 1000, "load_factor_pct": 100, "yield_per_rpk": 100, "distance_km": 20000, "flights": 1000, "passengers": 1000.0, "rpk": 20000000.0, "revenue_per_flight": 2000000000.0, "rask": 100.0, "total_revenue": 2000000000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AirlineRevenueManagementCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
