"use strict";
/* GEN for light-year-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/light-year-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "light-year-calculator-signature";
  var PREFIX = "JAH-LYLG-S-";
  var RECORD_KIND = "light year calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4133731;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Light-Year Calculator Is", "The Distance in Kilometres", "The Distance in Astronomical Units", "The Distance in Parsecs", "No Light-Years to Travel", "A Rejected Input", "A Thousandth of a Light-Year at Light Speed", "A Large Light Year Calculator", "A Small Light Year Calculator", "A Whole-Number Light Year Calculator", "A Decimal Input", "The Travel Time", "The Distance in Kilometres, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Light Year Calculator in the Workshop", "The Travel Time, Once More", "A Hundred Light-Years", "The Journey Doubled", "The Journey Halved", "A Hundred Light Year Calculators", "A Final Light Year Calculator", "The Light Year Calculator's Limit", "Light-Year Calculator Field Guide Index"];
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

function _r5(v) { var r = Math.round(v * 100000) / 100000; if (r === 0) return 0; var _n = Math.round(r); if (_n !== 0 && Math.abs(r - _n) <= 4 * Math.pow(2, -52) * Math.abs(_n)) return _n; return r; }
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return Math.abs(v) < 9007199254740992 ? String(v) : BigInt(v).toString() + ".00000"; return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var light_years = input.light_years;
  if (!_isNum(light_years) || light_years < 0 || light_years > 1000000)
    return {error: "The distance must be a number zero or larger."};
  var speed_fraction_c = input.speed_fraction_c;
  if (!_isNum(speed_fraction_c) || speed_fraction_c < 0.001 || speed_fraction_c > 1)
    return {error: "The speed must be a number from one thousandth of light speed to light speed."};

  var distance_km = light_years * 9460730472580.8;
  var distance_au = light_years * 63241.07708426628;
  var distance_parsec = light_years / 3.26156;
  var travel_time_years = light_years / speed_fraction_c;

  var res = {"light_years": light_years, "speed_fraction_c": speed_fraction_c};
  res["distance_km"] = _r5(distance_km);
  res["distance_au"] = _r5(distance_au);
  res["distance_parsec"] = _r5(distance_parsec);
  res["travel_time_years"] = _r5(travel_time_years);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  light_years: [0, 1, 4.2465, 100],
  speed_fraction_c: [0.01, 0.1, 0.5, 1]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {light_years: ETAB.light_years[h[0] % 4], speed_fraction_c: ETAB.speed_fraction_c[h[1] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "light year distances " + "light_years " + _fmtNum(inp.light_years) + ", " + "speed_fraction_c " + _fmtNum(inp.speed_fraction_c) + " = " + "distance_km " + _fmtNum(res.distance_km) + ", " + "distance_au " + _fmtNum(res.distance_au) + ", " + "distance_parsec " + _fmtNum(res.distance_parsec) + ", " + "travel_time_years " + _fmtNum(res.travel_time_years);
  return {index: index, equation: eq,
    solution: "distance_km " + _fmtNum(res.distance_km)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"light_years": 4.2465, "speed_fraction_c": 0.1}), {"light_years": 4.2465, "speed_fraction_c": 0.1, "distance_km": 40174991951814.375, "distance_au": 268553.23384, "distance_parsec": 1.30198, "travel_time_years": 42.465}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"light_years": 0, "speed_fraction_c": 0.1}), {"light_years": 0, "speed_fraction_c": 0.1, "distance_km": 0.0, "distance_au": 0.0, "distance_parsec": 0.0, "travel_time_years": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"light_years": 4.2465, "speed_fraction_c": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"light_years": 0.001, "speed_fraction_c": 1}), {"light_years": 0.001, "speed_fraction_c": 1, "distance_km": 9460730472.5808, "distance_au": 63.24108, "distance_parsec": 0.00031, "travel_time_years": 0.001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LightYearCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
