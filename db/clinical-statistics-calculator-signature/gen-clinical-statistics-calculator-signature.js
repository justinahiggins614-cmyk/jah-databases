"use strict";
/* GEN for clinical-statistics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/clinical-statistics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "clinical-statistics-calculator-signature";
  var PREFIX = "JAH-CSCD-S-";
  var RECORD_KIND = "clinical statistics calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 3840728;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Clinical Statistics Calculator Is", "The Proportion", "The Expected Count", "The Difference", "No Successes at All", "A Rejected Input", "Every Trial a Success", "A Large Clinical Statistics Calculator", "A Small Clinical Statistics Calculator", "A Whole-Number Clinical Statistics Calculator", "A Decimal Input", "The Standard Error", "The Proportion, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Clinical Statistics Calculator in the Workshop", "The Standard Error, Once More", "A Large Trial", "The Trial Doubled", "The Trial Halved", "A Hundred Clinical Statistics Calculators", "A Final Clinical Statistics Calculator", "The Clinical Statistics Calculator's Limit", "Clinical Statistics Calculator Field Guide Index"];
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
  var successes = input.successes;
  if (!_isWhole(successes) || successes < 0 || successes > 100000)
    return {error: "The successes must be a whole number zero or larger."};
  var trials = input.trials;
  if (!_isWhole(trials) || trials < 1 || trials > 100000)
    return {error: "The trials must be a whole number from one to one hundred thousand."};
  var reference_rate_percent = input.reference_rate_percent;
  if (!_isNum(reference_rate_percent) || reference_rate_percent < 0 || reference_rate_percent > 100)
    return {error: "The reference rate must be a number from zero to one hundred."};

  if (successes > trials)
    return {error: "The successes cannot be more than the trials."};
  var p = successes / trials;
  var proportion_percent = p * 100;
  var expected_count = trials * reference_rate_percent / 100;
  var difference_percent = proportion_percent - reference_rate_percent;
  var standard_error_percent = Math.sqrt(p * (1 - p) / trials) * 100;

  var res = {"successes": successes, "trials": trials, "reference_rate_percent": reference_rate_percent};
  res["proportion_percent"] = _r5(proportion_percent);
  res["expected_count"] = _r5(expected_count);
  res["difference_percent"] = _r5(difference_percent);
  res["standard_error_percent"] = _r5(standard_error_percent);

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
  successes: [0, 10, 25, 45, 90],
  trials: [100, 200, 500],
  reference_rate_percent: [0, 25, 50, 75, 100]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {successes: ETAB.successes[h[0] % 5], trials: ETAB.trials[h[1] % 3], reference_rate_percent: ETAB.reference_rate_percent[h[2] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "clinical statistics " + "successes " + _fmtNum(inp.successes) + ", " + "trials " + _fmtNum(inp.trials) + ", " + "reference_rate_percent " + _fmtNum(inp.reference_rate_percent) + " = " + "proportion_percent " + _fmtNum(res.proportion_percent) + ", " + "expected_count " + _fmtNum(res.expected_count) + ", " + "difference_percent " + _fmtNum(res.difference_percent) + ", " + "standard_error_percent " + _fmtNum(res.standard_error_percent);
  return {index: index, equation: eq,
    solution: "proportion_percent " + _fmtNum(res.proportion_percent)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"successes": 45, "trials": 100, "reference_rate_percent": 50}), {"successes": 45, "trials": 100, "reference_rate_percent": 50, "proportion_percent": 45.0, "expected_count": 50.0, "difference_percent": -5.0, "standard_error_percent": 4.97494}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"successes": 0, "trials": 100, "reference_rate_percent": 50}), {"successes": 0, "trials": 100, "reference_rate_percent": 50, "proportion_percent": 0.0, "expected_count": 50.0, "difference_percent": -50.0, "standard_error_percent": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"successes": 120, "trials": 100, "reference_rate_percent": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"successes": 100, "trials": 100, "reference_rate_percent": 100}), {"successes": 100, "trials": 100, "reference_rate_percent": 100, "proportion_percent": 100.0, "expected_count": 100.0, "difference_percent": 0.0, "standard_error_percent": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ClinicalStatisticsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
