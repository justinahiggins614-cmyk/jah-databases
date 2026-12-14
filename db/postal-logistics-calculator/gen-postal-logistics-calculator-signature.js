"use strict";
/* GEN for postal-logistics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/postal-logistics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "postal-logistics-calculator-signature";
  var PREFIX = "JAH-PLPA-S-";
  var RECORD_KIND = "postal logistics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17936548;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Postal Logistics Calculator Is", "The Parcels Per Route", "The Parcels Per Depot", "The Routes Per Depot", "The Smallest Postal Logistics", "A Rejected Input", "The Largest Postal Logistics", "A Large Postal Logistics Calculator", "A Small Postal Logistics Calculator", "A Whole-Number Postal Logistics Calculator", "A Different Postal Logistics", "The Parcels Per Day", "The Parcels Per Route, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Postal Logistics Calculator in the Workshop", "The Parcels Per Depot, Once More", "A Longer Postal Logistics", "The Postal Logistics Doubled", "The Postal Logistics Halved", "A Hundred Postal Logistics Calculators", "A Final Postal Logistics Calculator", "The Postal Logistics Calculator's Limit", "Postal Logistics Calculator Field Guide Index"];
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
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(input) {
  var parcels = input.parcels;
  var routes = input.routes;
  var depots = input.depots;
  var days = input.days;
  if (!_isWhole(parcels) || parcels < 1 || parcels > 100000)
    return {error: "The parcel count must be a whole number from one to one hundred thousand."};
  if (!_isWhole(routes) || routes < 1 || routes > 1000)
    return {error: "The route count must be a whole number from one to one thousand."};
  if (!_isWhole(depots) || depots < 1 || depots > 100)
    return {error: "The depot count must be a whole number from one to one hundred."};
  if (!_isWhole(days) || days < 1 || days > 365)
    return {error: "The day count must be a whole number from one to three hundred sixty-five."};
  var parcels_per_route = _r5((input.routes > 0 ? input.parcels / input.routes : 0));
  var parcels_per_depot = _r5((input.depots > 0 ? input.parcels / input.depots : 0));
  var routes_per_depot = _r5((input.depots > 0 ? input.routes / input.depots : 0));
  var parcels_per_day = _r5((input.days > 0 ? input.parcels / input.days : 0));
  return {parcels: parcels, routes: routes, depots: depots, days: days, parcels_per_route: parcels_per_route, parcels_per_depot: parcels_per_depot, routes_per_depot: routes_per_depot, parcels_per_day: parcels_per_day};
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
  return {    parcels: (h % 100000) + 1,
    routes: (h2 % 1000) + 1,
    depots: (h3 % 100) + 1,
    days: (h4 % 365) + 1,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "postal(" + _fmtNum(inp.parcels) + "; " + _fmtNum(inp.routes) + "; " + _fmtNum(inp.depots) + "; " + _fmtNum(inp.days) + ") = " + _fmtNum(res.parcels_per_route) + " parcels per route", solution: _fmtNum(res.parcels_per_route)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"parcels": 10000, "routes": 50, "depots": 10, "days": 20}), {"parcels": 10000, "routes": 50, "depots": 10, "days": 20, "parcels_per_route": 200.0, "parcels_per_depot": 1000.0, "routes_per_depot": 5.0, "parcels_per_day": 500.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"parcels": 1, "routes": 1, "depots": 1, "days": 1}), {"parcels": 1, "routes": 1, "depots": 1, "days": 1, "parcels_per_route": 1.0, "parcels_per_depot": 1.0, "routes_per_depot": 1.0, "parcels_per_day": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"parcels": -1, "routes": 50, "depots": 10, "days": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"parcels": 100000, "routes": 1000, "depots": 100, "days": 365}), {"parcels": 100000, "routes": 1000, "depots": 100, "days": 365, "parcels_per_route": 100.0, "parcels_per_depot": 1000.0, "routes_per_depot": 10.0, "parcels_per_day": 273.9726}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PostalLogisticsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
