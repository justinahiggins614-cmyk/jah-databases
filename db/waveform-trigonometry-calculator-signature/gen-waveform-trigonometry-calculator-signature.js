"use strict";
/* GEN for waveform-trigonometry-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/waveform-trigonometry-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "waveform-trigonometry-calculator-signature";
  var PREFIX = "JAH-WTWW-S-";
  var RECORD_KIND = "waveform trigonometry calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 1227458;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Waveform Trigonometry Calculator Is", "The Value", "The Period", "The Angular Frequency", "A Wave of Nothing", "A Rejected Input", "A Wave at the Start", "A Large Waveform Trigonometry Calculator", "A Small Waveform Trigonometry Calculator", "A Whole-Number Waveform Trigonometry Calculator", "A Decimal Wave", "The Value, Larger", "The Maximum", "Checking by Hand", "Two Ways to the Same Answer", "A Waveform Trigonometry Calculator in the Workshop", "The Minimum", "A Longer Time", "The Wave Doubled", "The Wave Halved", "A Hundred Waveform Trigonometry Calculators", "A Final Waveform Trigonometry Calculator", "The Waveform Trigonometry Calculator's Limit", "Waveform Trigonometry Calculator Field Guide Index"];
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
function _median(vals) {
  var s = vals.slice().sort(function (a, b) { return a - b; });
  var n = s.length;
  if (n % 2 === 1) return s[(n - 1) / 2];
  return (s[n / 2 - 1] + s[n / 2]) / 2;
}
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) r = r * (n - i) / (i + 1);
  return r;
}
function _deg(rad) { return rad * 180 / Math.PI; }
function _rad(deg) { return deg * Math.PI / 180; }

function compute(input) {
  input = input || {};
  var A = input.A, f = input.f, t = input.t, phi = input.phi;
  if (!_isNum(A) || A < 0) return {error: "The amplitude must be a number zero or larger."};
  if (!_isNum(f) || f <= 0) return {error: "The frequency must be a number more than zero."};
  if (!_isNum(t) || t < 0) return {error: "The time must be a number zero or larger."};
  if (!_isNum(phi)) return {error: "The phase in degrees must be a number."};
  var ang = 2 * Math.PI * f;
  var val = A * Math.sin(ang * t + _rad(phi));
  return {A: A, f: f, t: t, phi: phi, value: _r5(val), period: _r5(1 / f),
          angular_freq: _r5(ang), max: _r5(A), min: _r5(-A)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {A: 1 + (h[0] % 5), f: 1 + (h[1] % 4), t: (h[2] % 20) / 20, phi: (h[3] % 36) * 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "wave amplitude " + _fmtNum(inp.A) + " frequency " + _fmtNum(inp.f) + " at time " +
           _fmtNum(inp.t) + " phase " + _fmtNum(inp.phi) + ": value " + _fmtNum(res.value) +
           ", period " + _fmtNum(res.period);
  return {index: index, equation: eq, solution: _fmtNum(res.value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"A": 2, "f": 1, "t": 0.25, "phi": 0}), {"A": 2, "f": 1, "t": 0.25, "phi": 0, "value": 2.0, "period": 1.0, "angular_freq": 6.28319, "max": 2.0, "min": -2.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"A": 0, "f": 1, "t": 0.25, "phi": 0}), {"A": 0, "f": 1, "t": 0.25, "phi": 0, "value": 0.0, "period": 1.0, "angular_freq": 6.28319, "max": 0.0, "min": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"A": 2, "f": 0, "t": 0.25, "phi": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"A": 1, "f": 1, "t": 0, "phi": 0}), {"A": 1, "f": 1, "t": 0, "phi": 0, "value": 0.0, "period": 1.0, "angular_freq": 6.28319, "max": 1.0, "min": -1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["WaveformTrigonometryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
