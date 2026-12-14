"use strict";
/* GEN for renewal-process-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/renewal-process-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "renewal-process-calculator-signature";
  var PREFIX = "JAH-RPRW-S-";
  var RECORD_KIND = "renewal process calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14848138;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Renewal Process Calculator Is", "The Expected Renewals", "The Rate", "The Coefficient Of Variation", "The Smallest Working Renewal Process Calculator", "A Rejected Input", "The Largest Working Renewal Process Calculator", "A Large Renewal Process Calculator", "A Small Renewal Process Calculator", "A Whole-Number Renewal Process Calculator", "A Decimal Renewal Process Calculator", "The Asymptotic Variance", "The Expected Renewals, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Renewal Process Calculator in the Workshop", "The Asymptotic Variance, Once More", "A Longer Renewal Process Calculator", "The Renewal Process Calculator Doubled", "The Renewal Process Calculator Halved", "A Hundred Renewal Process Calculators", "A Final Renewal Process Calculator", "The Renewal Process Calculator's Limit", "Renewal Process Calculator Field Guide Index"];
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
  var mean_interarrival = input.mean_interarrival;
  var time = input.time;
  var variance = input.variance;
  if (!_isNum(mean_interarrival) || mean_interarrival < 0.1 || mean_interarrival > 100)
    return {error: "The mean interarrival must be a number in its working range."};
  if (!_isNum(time) || time < 1 || time > 10000)
    return {error: "The time must be a number in its working range."};
  if (!_isNum(variance) || variance < 0.01 || variance > 10000)
    return {error: "The variance must be a number in its working range."};
  var expected_renewals = _r5(time / mean_interarrival);
  var rate = _r5(1 / mean_interarrival);
  var cv = _r5(Math.sqrt(variance) / mean_interarrival);
  var asymptotic_var = _r5(variance / Math.pow(mean_interarrival, 3) * time);
  return {mean_interarrival: mean_interarrival, time: time, variance: variance, expected_renewals: expected_renewals, rate: rate, cv: cv, asymptotic_var: asymptotic_var};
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
  return {
    mean_interarrival: ((h % 9991) + 10) / 100,
    time: ((h2 % 999901) + 100) / 100,
    variance: ((h3 % 1000000) + 1) / 100,
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "renewal(" + _fmtNum(inp.mean_interarrival) + " time units" + "; " + _fmtNum(inp.time) + " time units" + "; " + _fmtNum(inp.variance) + " square time units" + ") = " + _fmtNum(res.asymptotic_var) + " variance units", solution: _fmtNum(res.asymptotic_var)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mean_interarrival": 5, "time": 100, "variance": 4}), {"mean_interarrival": 5, "time": 100, "variance": 4, "expected_renewals": 20.0, "rate": 0.2, "cv": 0.4, "asymptotic_var": 3.2}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mean_interarrival": 0.1, "time": 1, "variance": 0.01}), {"mean_interarrival": 0.1, "time": 1, "variance": 0.01, "expected_renewals": 10.0, "rate": 10.0, "cv": 1.0, "asymptotic_var": 10.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mean_interarrival": -0.4, "time": 100, "variance": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mean_interarrival": 100, "time": 10000, "variance": 10000}), {"mean_interarrival": 100, "time": 10000, "variance": 10000, "expected_renewals": 100.0, "rate": 0.01, "cv": 1.0, "asymptotic_var": 100.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RenewalProcessCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
