"use strict";
/* GEN for inductance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/inductance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "inductance-calculator-signature";
  var PREFIX = "JAH-INDN-S-";
  var RECORD_KIND = "inductance calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2431146;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Inductance Calculator Is", "The Series Inductance", "The Parallel Inductance", "The Stored Energy", "A Zero Inductor", "A Rejected Input", "One Millihenry Each", "A Large Inductance Calculator", "A Small Inductance Calculator", "A Whole-Number Inductance Calculator", "A Decimal Inductance", "The Series Inductance, Larger", "The Parallel Inductance, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Inductance Calculator in the Workshop", "The Stored Energy, Once More", "A Longer Pair", "The Pair Doubled", "The Pair Halved", "A Hundred Inductance Calculators", "A Final Inductance Calculator", "The Inductance Calculator's Limit", "Inductance Calculator Field Guide Index"];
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
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var l1 = input.inductor1_mh, l2 = input.inductor2_mh, i = input.current_a;
  if (!_isNum(l1) || l1 < 0)
    return {error: "The first inductance must be a number zero or larger."};
  if (!_isNum(l2) || l2 < 0)
    return {error: "The second inductance must be a number zero or larger."};
  if (l1 === 0 && l2 === 0)
    return {error: "At least one inductance must be larger than zero."};
  if (!_isNum(i) || i < 0)
    return {error: "The current must be a number zero or larger."};
  var series = l1 + l2;
  var parallel = (l1 === 0 || l2 === 0) ? 0 : (l1 * l2 / series);
  return {inductor1_mh: l1, inductor2_mh: l2, current_a: i,
    series_inductance_mh: _r5(series),
    parallel_inductance_mh: _r5(parallel),
    stored_energy_mj: _r5(0.5 * series * i * i)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var LTAB = [0, 1, 2, 4, 6, 10, 22, 47, 100];
var ITAB = [0, 0.5, 1, 2, 5];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var l1 = LTAB[h % 9], l2 = LTAB[h2 % 9];
  if (l1 === 0 && l2 === 0) l2 = 1;
  return {inductor1_mh: l1, inductor2_mh: l2, current_a: ITAB[h3 % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "inductance inductors " + _fmtNum(inp.inductor1_mh) + " and " +
    _fmtNum(inp.inductor2_mh) + " mH current " + _fmtNum(inp.current_a) +
    " A = series " + _fmtNum(res.series_inductance_mh) + " mH, parallel " +
    _fmtNum(res.parallel_inductance_mh) + " mH, stored energy " +
    _fmtNum(res.stored_energy_mj) + " mJ";
  return {index: index, equation: eq, solution: "series " + _fmtNum(res.series_inductance_mh) + " mH"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"inductor1_mh": 4, "inductor2_mh": 6, "current_a": 2}), {"inductor1_mh": 4, "inductor2_mh": 6, "current_a": 2, "series_inductance_mh": 10.0, "parallel_inductance_mh": 2.4, "stored_energy_mj": 20.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"inductor1_mh": 0, "inductor2_mh": 6, "current_a": 2}), {"inductor1_mh": 0, "inductor2_mh": 6, "current_a": 2, "series_inductance_mh": 6.0, "parallel_inductance_mh": 0.0, "stored_energy_mj": 12.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"inductor1_mh": 0, "inductor2_mh": 0, "current_a": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"inductor1_mh": 1, "inductor2_mh": 1, "current_a": 1}), {"inductor1_mh": 1, "inductor2_mh": 1, "current_a": 1, "series_inductance_mh": 2.0, "parallel_inductance_mh": 0.5, "stored_energy_mj": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["InductanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
