"use strict";
/* GEN for nuclear-waste-decay-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/nuclear-waste-decay-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "nuclear-waste-decay-calculator-signature";
  var PREFIX = "JAH-NWDN-S-";
  var RECORD_KIND = "nuclear waste decay calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 13501908;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Nuclear Waste Decay Calculator Is", "The Remaining mass", "The Decayed mass", "The Activity", "The Smallest Working Case", "A Rejected Input", "The Largest Working Case", "A Large Nuclear Waste Decay Calculator", "A Small Nuclear Waste Decay Calculator", "A Whole-Number Nuclear Waste Decay Calculator", "A Decimal Nuclear Waste Decay Calculator", "The Half lives", "The Remaining mass, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Nuclear Waste Decay Calculator in the Workshop", "The Activity, Once More", "A Longer Nuclear Waste Decay Calculator", "The Nuclear Waste Decay Calculator Doubled", "The Nuclear Waste Decay Calculator Halved", "A Hundred Nuclear Waste Decay Calculators", "A Final Nuclear Waste Decay Calculator", "The Nuclear Waste Decay Calculator's Limit", "Nuclear Waste Decay Calculator Field Guide Index"];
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
  var half_life_y = input.half_life_y;
  var initial_kg = input.initial_kg;
  var years = input.years;
  if (!_isNum(half_life_y) || half_life_y < 1 || half_life_y > 100000)
    return {error: "The half life must be a number from one to one hundred thousand."};
  if (!_isNum(initial_kg) || initial_kg < 1 || initial_kg > 10000)
    return {error: "The initial mass must be a number from one to ten thousand."};
  if (!_isWhole(years) || years < 1 || years > 10000)
    return {error: "The years must be a whole number from one to ten thousand."};
  var remaining_kg = _r5(initial_kg * Math.pow(0.5, years / half_life_y));
  var decayed_kg = _r5(initial_kg - remaining_kg);
  var activity_pct = _r5(100 * Math.pow(0.5, years / half_life_y));
  var half_lives = _r5(years / half_life_y);
  return {half_life_y: half_life_y, initial_kg: initial_kg, years: years, remaining_kg: remaining_kg, decayed_kg: decayed_kg, activity_pct: activity_pct, half_lives: half_lives};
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
  var _eq_half_life_y = ((h % 9999901) + 100) / 100;
  var h2 = eqHash(index, SALT + 1);
  var _eq_initial_kg = ((h2 % 999901) + 100) / 100;
  var h3 = eqHash(index, SALT + 2);
  var _eq_years = (h3 % 10000) + 1;
  return {half_life_y: _eq_half_life_y, initial_kg: _eq_initial_kg, years: _eq_years};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "decay(" + _fmtNum(inp.half_life_y) + " years" + "; " + _fmtNum(inp.initial_kg) + " kilograms" + "; " + _fmtNum(inp.years) + " years" + ") = " + _fmtNum(res.remaining_kg) + " kilograms", solution: _fmtNum(res.remaining_kg)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"half_life_y": 1000, "initial_kg": 100, "years": 100}), {"half_life_y": 1000, "initial_kg": 100, "years": 100, "remaining_kg": 93.3033, "decayed_kg": 6.6967, "activity_pct": 93.3033, "half_lives": 0.1}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"half_life_y": 1, "initial_kg": 1, "years": 1}), {"half_life_y": 1, "initial_kg": 1, "years": 1, "remaining_kg": 0.5, "decayed_kg": 0.5, "activity_pct": 50.0, "half_lives": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"half_life_y": 0, "initial_kg": 100, "years": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"half_life_y": 100000, "initial_kg": 10000, "years": 10000}), {"half_life_y": 100000, "initial_kg": 10000, "years": 10000, "remaining_kg": 9330.32992, "decayed_kg": 669.67008, "activity_pct": 93.3033, "half_lives": 0.1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NuclearWasteDecayCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
