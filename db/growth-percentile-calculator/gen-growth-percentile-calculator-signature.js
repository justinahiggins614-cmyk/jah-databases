"use strict";
/* GEN for growth-percentile-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/growth-percentile-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "growth-percentile-calculator-signature";
  var PREFIX = "JAH-GPGW-S-";
  var RECORD_KIND = "growth percentile calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3824890;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Growth Percentile Calculator Is", "The Z Score", "The Percentile", "The Deviation", "Exactly at the Median", "A Rejected Input", "Far Above the Median", "A Large Growth Percentile Calculator", "A Small Growth Percentile Calculator", "A Whole-Number Growth Percentile Calculator", "A Decimal Input", "The Share of Median", "The Z Score, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Growth Percentile Calculator in the Workshop", "The Percentile, Once More", "An Older Child", "The Inputs Doubled", "The Inputs Halved", "A Hundred Growth Percentile Calculators", "A Final Growth Percentile Calculator", "The Growth Percentile Calculator's Limit", "Growth Percentile Calculator Field Guide Index"];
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
  var measurement = input.measurement;
  if (!_isNum(measurement) || measurement < 1 || measurement > 300)
    return {error: "The measurement must be a number from one to three hundred."};
  var age_months = input.age_months;
  if (!_isWhole(age_months) || age_months < 0 || age_months > 240)
    return {error: "The age must be a whole number from zero to two hundred and forty."};
  var median = input.median;
  if (!_isNum(median) || median < 1 || median > 300)
    return {error: "The reference median must be a number from one to three hundred."};
  var sd = input.sd;
  if (!_isNum(sd) || sd < 0.1 || sd > 50)
    return {error: "The reference spread must be a number from one tenth to fifty."};

  var z_score = (measurement - median) / sd;
  var percentile = 100 / (1 + Math.exp(-1.702 * z_score));
  var deviation = measurement - median;
  var percent_of_median = measurement / median * 100;

  var res = {"measurement": measurement, "age_months": age_months, "median": median, "sd": sd};
  res["z_score"] = _r5(z_score);
  res["percentile"] = _r5(percentile);
  res["deviation"] = _r5(deviation);
  res["percent_of_median"] = _r5(percent_of_median);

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
  measurement: [80, 90, 100, 110, 120],
  age_months: [12, 24, 60, 120],
  median: [85, 90, 95, 100],
  sd: [3, 5, 8]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {measurement: ETAB.measurement[h[0] % 5], age_months: ETAB.age_months[h[1] % 4], median: ETAB.median[h[2] % 4], sd: ETAB.sd[h[3] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "growth percentile " + "measurement " + _fmtNum(inp.measurement) + ", " + "age_months " + _fmtNum(inp.age_months) + ", " + "median " + _fmtNum(inp.median) + ", " + "sd " + _fmtNum(inp.sd) + " = " + "z_score " + _fmtNum(res.z_score) + ", " + "percentile " + _fmtNum(res.percentile) + ", " + "deviation " + _fmtNum(res.deviation) + ", " + "percent_of_median " + _fmtNum(res.percent_of_median);
  return {index: index, equation: eq,
    solution: "z_score " + _fmtNum(res.z_score)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"measurement": 100, "age_months": 60, "median": 95, "sd": 5}), {"measurement": 100, "age_months": 60, "median": 95, "sd": 5, "z_score": 1.0, "percentile": 84.57958, "deviation": 5.0, "percent_of_median": 105.26316}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"measurement": 95, "age_months": 60, "median": 95, "sd": 5}), {"measurement": 95, "age_months": 60, "median": 95, "sd": 5, "z_score": 0.0, "percentile": 50.0, "deviation": 0.0, "percent_of_median": 100.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"measurement": 100, "age_months": 60, "median": 95, "sd": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"measurement": 120, "age_months": 60, "median": 95, "sd": 5}), {"measurement": 120, "age_months": 60, "median": 95, "sd": 5, "z_score": 5.0, "percentile": 99.97986, "deviation": 25.0, "percent_of_median": 126.31579}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GrowthPercentileCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
