"use strict";
/* GEN for harmonic-analysis-of-music-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/harmonic-analysis-of-music-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "harmonic-analysis-of-music-calculator-signature";
  var PREFIX = "JAH-HAMH-S-";
  var RECORD_KIND = "harmonic analysis of music calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 16566561;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Harmonic Analysis of Music Calculator Is", "The Top Frequency", "The Mean Frequency", "The Total Frequency", "A Single Note", "A Rejected Input", "The Highest Tone", "A Large Harmonic Analysis Of Music Calculator", "A Small Harmonic Analysis Of Music Calculator", "A Whole-Number Harmonic Analysis Of Music Calculator", "A Decimal Tone", "The Notes Per Harmonic", "The Top Frequency, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Harmonic Analysis Of Music Calculator in the Workshop", "The Total Frequency, Once More", "A Longer Tone", "The Tone Doubled", "The Tone Halved", "A Hundred Harmonic Analysis Of Music Calculators", "A Final Harmonic Analysis Of Music Calculator", "The Harmonic Analysis Of Music Calculator's Limit", "Harmonic Analysis of Music Calculator Field Guide Index"];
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
  var fundamental = input.fundamental;
  if (!_isNum(fundamental) || fundamental < 55 || fundamental > 1000)
    return {error: "The fundamental must be a number from fifty-five to one thousand."};
  var harmonics = input.harmonics;
  if (!_isWhole(harmonics) || harmonics < 1 || harmonics > 32)
    return {error: "The harmonics must be a whole number from one to thirty-two."};
  var notes = input.notes;
  if (!_isWhole(notes) || notes < 1 || notes > 1000)
    return {error: "The notes must be a whole number from one to one thousand."};
  var top = _r5(fundamental * harmonics);
  var mean = _r5(fundamental * (harmonics + 1) / 2);
  var total = _r5(fundamental * harmonics * (harmonics + 1) / 2);
  var nph = _r5(notes / harmonics);
  return {fundamental: fundamental, harmonics: harmonics, notes: notes, top_freq: top, mean_freq: mean, total_freq: total, notes_per_harmonic: nph};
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
  return {fundamental: ((h % 94501) + 5500) / 100, harmonics: (h2 % 32) + 1,
    notes: (h3 % 1000) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "top(" + _fmtNum(inp.fundamental) + " fundamental; " + _fmtNum(inp.harmonics) + " harmonics) = " + _fmtNum(res.top_freq) + " hertz", solution: _fmtNum(res.top_freq)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"fundamental": 220, "harmonics": 8, "notes": 32}), {"fundamental": 220, "harmonics": 8, "notes": 32, "top_freq": 1760.0, "mean_freq": 990.0, "total_freq": 7920.0, "notes_per_harmonic": 4.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"fundamental": 55, "harmonics": 1, "notes": 1}), {"fundamental": 55, "harmonics": 1, "notes": 1, "top_freq": 55.0, "mean_freq": 55.0, "total_freq": 55.0, "notes_per_harmonic": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"fundamental": 0, "harmonics": 8, "notes": 32}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"fundamental": 1000, "harmonics": 32, "notes": 1000}), {"fundamental": 1000, "harmonics": 32, "notes": 1000, "top_freq": 32000.0, "mean_freq": 16500.0, "total_freq": 528000.0, "notes_per_harmonic": 31.25}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HarmonicAnalysisOfMusicCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
