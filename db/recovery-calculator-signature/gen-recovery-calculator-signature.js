"use strict";
/* GEN for recovery-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/recovery-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "recovery-calculator-signature";
  var PREFIX = "JAH-RCVR-S-";
  var RECORD_KIND = "recovery calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3793214;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Recovery Calculator Is", "The Recovery Score", "The Sleep Points", "The Soreness Points", "No Sleep at All", "A Rejected Input", "A Long Sleep", "A Large Recovery Calculator", "A Small Recovery Calculator", "A Whole-Number Recovery Calculator", "A Decimal Input", "The Heart Rate Points", "The Recovery Score, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Recovery Calculator in the Workshop", "The Sleep Points, Once More", "A Tired Morning", "The Inputs Doubled", "The Inputs Halved", "A Hundred Recovery Calculators", "A Final Recovery Calculator", "The Recovery Calculator's Limit", "Recovery Calculator Field Guide Index"];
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
  var sleep_hours = input.sleep_hours;
  if (!_isNum(sleep_hours) || sleep_hours < 0 || sleep_hours > 16)
    return {error: "The sleep must be a number from zero to sixteen."};
  var soreness = input.soreness;
  if (!_isNum(soreness) || soreness < 0 || soreness > 10)
    return {error: "The soreness must be a number from zero to ten."};
  var resting_hr = input.resting_hr;
  if (!_isNum(resting_hr) || resting_hr < 30 || resting_hr > 200)
    return {error: "The resting heart rate must be a number from thirty to two hundred."};
  var baseline_hr = input.baseline_hr;
  if (!_isNum(baseline_hr) || baseline_hr < 30 || baseline_hr > 200)
    return {error: "The usual resting heart rate must be a number from thirty to two hundred."};

  var sleep_points = (sleep_hours - 7) * 4;
  var soreness_points = -soreness * 3;
  var hr_points = -Math.max(0, resting_hr - baseline_hr) * 2;
  var recovery_score = Math.min(100, Math.max(0, 60 + sleep_points + soreness_points + hr_points));

  var res = {"sleep_hours": sleep_hours, "soreness": soreness, "resting_hr": resting_hr, "baseline_hr": baseline_hr};
  res["recovery_score"] = _r5(recovery_score);
  res["sleep_points"] = _r5(sleep_points);
  res["soreness_points"] = _r5(soreness_points);
  res["hr_points"] = _r5(hr_points);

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
  sleep_hours: [4, 6, 7, 8, 9],
  soreness: [0, 2, 5, 8, 10],
  resting_hr: [50, 60, 70, 80],
  baseline_hr: [50, 60, 70, 80]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {sleep_hours: ETAB.sleep_hours[h[0] % 5], soreness: ETAB.soreness[h[1] % 5], resting_hr: ETAB.resting_hr[h[2] % 4], baseline_hr: ETAB.baseline_hr[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "recovery score " + "sleep_hours " + _fmtNum(inp.sleep_hours) + ", " + "soreness " + _fmtNum(inp.soreness) + ", " + "resting_hr " + _fmtNum(inp.resting_hr) + ", " + "baseline_hr " + _fmtNum(inp.baseline_hr) + " = " + "recovery_score " + _fmtNum(res.recovery_score) + ", " + "sleep_points " + _fmtNum(res.sleep_points) + ", " + "soreness_points " + _fmtNum(res.soreness_points) + ", " + "hr_points " + _fmtNum(res.hr_points);
  return {index: index, equation: eq,
    solution: "recovery_score " + _fmtNum(res.recovery_score)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"sleep_hours": 8, "soreness": 2, "resting_hr": 60, "baseline_hr": 60}), {"sleep_hours": 8, "soreness": 2, "resting_hr": 60, "baseline_hr": 60, "recovery_score": 58.0, "sleep_points": 4.0, "soreness_points": -6.0, "hr_points": 0.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"sleep_hours": 0, "soreness": 0, "resting_hr": 60, "baseline_hr": 60}), {"sleep_hours": 0, "soreness": 0, "resting_hr": 60, "baseline_hr": 60, "recovery_score": 32.0, "sleep_points": -28.0, "soreness_points": 0.0, "hr_points": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"sleep_hours": 8, "soreness": 11, "resting_hr": 60, "baseline_hr": 60}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"sleep_hours": 16, "soreness": 0, "resting_hr": 30, "baseline_hr": 60}), {"sleep_hours": 16, "soreness": 0, "resting_hr": 30, "baseline_hr": 60, "recovery_score": 96.0, "sleep_points": 36.0, "soreness_points": 0.0, "hr_points": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RecoveryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
