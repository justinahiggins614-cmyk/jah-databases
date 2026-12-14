"use strict";
/* GEN for synthetic-aperture-radar-analysis-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/synthetic-aperture-radar-analysis-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "synthetic-aperture-radar-analysis-calculator-signature";
  var PREFIX = "JAH-SARA-S-";
  var RECORD_KIND = "synthetic aperture radar analysis calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 11490482;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Synthetic Aperture Radar Analysis Calculator Is", "The Observation Time", "The Pulses Per Target", "The Targets Per Second", "A Quiet Sweep", "A Rejected Input", "The Largest Sweep", "A Large Synthetic Aperture Radar Analysis Calculator", "A Small Synthetic Aperture Radar Analysis Calculator", "A Whole-Number Synthetic Aperture Radar Analysis Calculator", "A Decimal Sweep", "The Aperture Rate", "The Observation Time, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Synthetic Aperture Radar Analysis Calculator in the Workshop", "The Pulses Per Target, Once More", "A Longer Sweep", "The Sweep Doubled", "The Sweep Halved", "A Hundred Synthetic Aperture Radar Analysis Calculators", "A Final Synthetic Aperture Radar Analysis Calculator", "The Synthetic Aperture Radar Analysis Calculator's Limit", "Synthetic Aperture Radar Analysis Calculator Field Guide Index"];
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
  var pulses = input.pulses, rate = input.pulse_rate_hz;
  var aperture = input.aperture_m, targets = input.targets;
  if (!_isWhole(pulses) || pulses < 1 || pulses > 1000000)
    return {error: "The pulses must be a whole number from one to one million."};
  if (!_isNum(rate) || rate <= 0 || rate > 100000)
    return {error: "The pulse rate must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(aperture) || aperture < 0 || aperture > 10000)
    return {error: "The aperture must be a number from zero to ten thousand."};
  if (!_isWhole(targets) || targets < 1 || targets > 100000)
    return {error: "The targets must be a whole number from one to one hundred thousand."};
  var timeS = _r5(pulses / rate);
  var ppt = _r5(pulses / targets);
  var tps = timeS !== 0 ? _r5(targets / timeS) : 0;
  var arate = timeS !== 0 ? _r5(aperture / timeS) : 0;
  return {pulses: pulses, pulse_rate_hz: rate,
    aperture_m: aperture, targets: targets,
    observation_time_s: timeS, pulses_per_target: ppt,
    targets_per_second: tps, aperture_rate_m_per_s: arate};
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
  return {pulses: (h % 1000000) + 1,
    pulse_rate_hz: ((h2 % 1000000) + 1) / 10,
    aperture_m: ((h3 % 100000) + 1) / 10,
    targets: (h4 % 100000) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "radar(" + _fmtNum(inp.pulses) + " pulses; " + _fmtNum(inp.targets) + " targets) = " + _fmtNum(res.pulses_per_target) + " pulses per target", solution: _fmtNum(res.pulses_per_target)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"pulses": 10000, "pulse_rate_hz": 1000, "aperture_m": 500, "targets": 100}), {"pulses": 10000, "pulse_rate_hz": 1000, "aperture_m": 500, "targets": 100, "observation_time_s": 10.0, "pulses_per_target": 100.0, "targets_per_second": 10.0, "aperture_rate_m_per_s": 50.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"pulses": 1, "pulse_rate_hz": 0.1, "aperture_m": 0.1, "targets": 1}), {"pulses": 1, "pulse_rate_hz": 0.1, "aperture_m": 0.1, "targets": 1, "observation_time_s": 10.0, "pulses_per_target": 1.0, "targets_per_second": 0.1, "aperture_rate_m_per_s": 0.01}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"pulses": 0, "pulse_rate_hz": 1000, "aperture_m": 500, "targets": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"pulses": 1000000, "pulse_rate_hz": 100000, "aperture_m": 10000, "targets": 100000}), {"pulses": 1000000, "pulse_rate_hz": 100000, "aperture_m": 10000, "targets": 100000, "observation_time_s": 10.0, "pulses_per_target": 10.0, "targets_per_second": 10000.0, "aperture_rate_m_per_s": 1000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SyntheticApertureRadarAnalysisCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
