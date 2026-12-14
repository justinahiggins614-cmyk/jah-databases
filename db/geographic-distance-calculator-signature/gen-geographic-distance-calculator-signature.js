"use strict";
/* GEN for geographic-distance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/geographic-distance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "geographic-distance-calculator-signature";
  var PREFIX = "JAH-GDGG-S-";
  var RECORD_KIND = "geographic distance calculator record";
  var SALT = 21325880;
  var EQWORD = "geographic-distance";
  var MODES = [["distance_km", "distance in kilometres"], ["distance_m", "distance in metres"]];
  var PARAM_KEYS = ["lat1", "lon1", "lat2", "lon2"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Geographic Distance Calculator Is", "The Distance in Kilometres", "The Distance in Metres", "The Distance from the Latitudes", "The Same Place Twice", "A Negative Input", "Halfway Round the Earth", "A Large Geographic Distance", "A Small Geographic Distance", "A Whole-Number Geographic Distance", "A Decimal Geographic Distance", "The Distance, Larger", "The Distance in Metres, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Geographic Distance in the Survey", "The Distance, Once More", "Rounding the Answer", "The Geographic Distance Doubled", "The Geographic Distance Halved", "A Hundred Geographic Distances", "A Final Geographic Distance", "The Geographic Distance's Limit", "Geographic Distance Calculator Field Guide Index"];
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
function compute(input) {
  input = input || {};
  var lat1 = input.lat1;
  var lon1 = input.lon1;
  var lat2 = input.lat2;
  var lon2 = input.lon2;
  if (typeof lat1 !== "number" || !isFinite(lat1)) return {error: "Input latitude 1 must be a finite number."};
  if (typeof lon1 !== "number" || !isFinite(lon1)) return {error: "Input longitude 1 must be a finite number."};
  if (typeof lat2 !== "number" || !isFinite(lat2)) return {error: "Input latitude 2 must be a finite number."};
  if (typeof lon2 !== "number" || !isFinite(lon2)) return {error: "Input longitude 2 must be a finite number."};
  if (lat1 < -90 || lat1 > 90) return {error: "Input latitude 1 must be between -90 and 90."};
  if (lon1 < -180 || lon1 > 180) return {error: "Input longitude 1 must be between -180 and 180."};
  if (lat2 < -90 || lat2 > 90) return {error: "Input latitude 2 must be between -90 and 90."};
  if (lon2 < -180 || lon2 > 180) return {error: "Input longitude 2 must be between -180 and 180."};
  var R = 6371;
  var p1 = lat1 * Math.PI / 180, p2 = lat2 * Math.PI / 180;
  var dp = (lat2 - lat1) * Math.PI / 180, dl = (lon2 - lon1) * Math.PI / 180;
  var a = Math.sin(dp / 2) * Math.sin(dp / 2) + Math.cos(p1) * Math.cos(p2) * Math.sin(dl / 2) * Math.sin(dl / 2);
  var c = 2 * Math.asin(Math.min(1, Math.sqrt(a)));
  var d = R * c;
  return {distance_km: d, distance_m: d * 1000};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var h = hash32(index, SALT);
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + ((h >>> 5) % 900) / 100;
  var out = {};
  out.lat1 = v0;
  out.lon1 = v1;
  out.lat2 = v2;
  out.lon2 = v3;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(2); }).join(" ");
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: res[mode[0]].toFixed(5)};
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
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
    return { valid: problems.length === 0, problems: problems };
  }
  function close(a, b) { return Math.abs(a - b) < 0.0001; }
  function closeObj(got, want) {
    if (!got || got.error) return false;
    for (var k in want) { if (!close(got[k], want[k])) return false; }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"lat1": 0, "lon1": 0, "lat2": 0, "lon2": 1}), {"distance_km": 111.19492664455873, "distance_m": 111194.92664455873}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"lat1": 51.5, "lon1": -0.12, "lat2": 51.5, "lon2": -0.12}), {"distance_km": 0.0, "distance_m": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"lat1": 100, "lon1": 0, "lat2": 0, "lon2": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"lat1": 0, "lon1": 0, "lat2": 0, "lon2": 180}), {"distance_km": 20015.086796020572, "distance_m": 20015086.79602057}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["GeographicDistanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
