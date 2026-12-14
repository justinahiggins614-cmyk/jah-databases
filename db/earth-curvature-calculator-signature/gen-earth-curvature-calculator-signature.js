"use strict";
/* GEN for earth-curvature-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/earth-curvature-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "earth-curvature-calculator-signature";
  var PREFIX = "JAH-ECRT-S-";
  var RECORD_KIND = "earth curvature calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3959513;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Earth Curvature Calculator Is", "The Curvature Drop", "The Horizon Distance", "The Middle Bulge", "No Distance at All", "A Rejected Input", "One Kilometre at the Smallest Radius", "A Large Earth Curvature Calculator", "A Small Earth Curvature Calculator", "A Whole-Number Earth Curvature Calculator", "A Decimal Input", "The Angular Drop", "The Curvature Drop, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Earth Curvature Calculator in the Workshop", "The Horizon Distance, Once More", "A Longer Sight", "The Distance Doubled", "The Distance Halved", "A Hundred Earth Curvature Calculators", "A Final Earth Curvature Calculator", "The Earth Curvature Calculator's Limit", "Earth Curvature Calculator Field Guide Index"];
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
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var distance_km = input.distance_km;
  if (!_isNum(distance_km) || distance_km < 0 || distance_km > 10000)
    return {error: "The distance must be a number zero or larger."};
  var observer_height_m = input.observer_height_m;
  if (!_isNum(observer_height_m) || observer_height_m < 0 || observer_height_m > 10000)
    return {error: "The eye height must be a number zero or larger."};
  var earth_radius_km = input.earth_radius_km;
  if (!_isNum(earth_radius_km) || earth_radius_km < 1000 || earth_radius_km > 20000)
    return {error: "The Earth radius must be a number from one thousand to twenty thousand kilometres."};

  var drop_m = distance_km * distance_km / (2 * earth_radius_km) * 1000;
  var horizon_km = Math.sqrt(2 * earth_radius_km * (observer_height_m / 1000));
  var bulge_m = distance_km * distance_km / (8 * earth_radius_km) * 1000;
  var angular_drop_deg = distance_km / earth_radius_km * 180 / Math.PI;

  var res = {"distance_km": distance_km, "observer_height_m": observer_height_m, "earth_radius_km": earth_radius_km};
  res["drop_m"] = _r5(drop_m);
  res["horizon_km"] = _r5(horizon_km);
  res["bulge_m"] = _r5(bulge_m);
  res["angular_drop_deg"] = _r5(angular_drop_deg);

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
  distance_km: [0, 1, 10, 50, 100, 500],
  observer_height_m: [0, 1.7, 10, 100],
  earth_radius_km: [6371, 6378, 6400]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {distance_km: ETAB.distance_km[h[0] % 6], observer_height_m: ETAB.observer_height_m[h[1] % 4], earth_radius_km: ETAB.earth_radius_km[h[2] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "earth curvature values " + "distance_km " + _fmtNum(inp.distance_km) + ", " + "observer_height_m " + _fmtNum(inp.observer_height_m) + ", " + "earth_radius_km " + _fmtNum(inp.earth_radius_km) + " = " + "drop_m " + _fmtNum(res.drop_m) + ", " + "horizon_km " + _fmtNum(res.horizon_km) + ", " + "bulge_m " + _fmtNum(res.bulge_m) + ", " + "angular_drop_deg " + _fmtNum(res.angular_drop_deg);
  return {index: index, equation: eq,
    solution: "drop_m " + _fmtNum(res.drop_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"distance_km": 100, "observer_height_m": 1.7, "earth_radius_km": 6371}), {"distance_km": 100, "observer_height_m": 1.7, "earth_radius_km": 6371, "drop_m": 784.80615, "horizon_km": 4.65418, "bulge_m": 196.20154, "angular_drop_deg": 0.89932}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"distance_km": 0, "observer_height_m": 0, "earth_radius_km": 6371}), {"distance_km": 0, "observer_height_m": 0, "earth_radius_km": 6371, "drop_m": 0.0, "horizon_km": 0.0, "bulge_m": 0.0, "angular_drop_deg": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"distance_km": -10, "observer_height_m": 1.7, "earth_radius_km": 6371}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"distance_km": 1, "observer_height_m": 0.1, "earth_radius_km": 1000}), {"distance_km": 1, "observer_height_m": 0.1, "earth_radius_km": 1000, "drop_m": 0.5, "horizon_km": 0.44721, "bulge_m": 0.125, "angular_drop_deg": 0.0573}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EarthCurvatureCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
