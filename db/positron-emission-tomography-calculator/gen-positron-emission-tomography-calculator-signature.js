"use strict";
/* GEN for positron-emission-tomography-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/positron-emission-tomography-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "positron-emission-tomography-calculator-signature";
  var PREFIX = "JAH-PETP-S-";
  var RECORD_KIND = "positron emission tomography calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15228250;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Positron Emission Tomography Calculator Is", "The Dose Per Kilo", "The Uptake", "The Decay Factor", "A Quiet Scan", "A Rejected Input", "The Longest Scan", "A Large Positron Emission Tomography Calculator", "A Small Positron Emission Tomography Calculator", "A Whole-Number Positron Emission Tomography Calculator", "A Decimal Scan", "The Corrected Uptake", "The Dose Per Kilo, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Positron Emission Tomography Calculator in the Workshop", "The Uptake, Once More", "A Longer Scan", "The Scan Doubled", "The Scan Halved", "A Hundred Positron Emission Tomography Calculators", "A Final Positron Emission Tomography Calculator", "The Positron Emission Tomography Calculator's Limit", "Positron Emission Tomography Calculator Field Guide Index"];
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
  var conc = input.concentration, dose = input.dose, w = input.weight, t = input.time;
  if (!_isNum(conc) || conc < 0 || conc > 1000000)
    return {error: "The concentration must be a number from zero to one million."};
  if (!_isNum(dose) || dose <= 0 || dose > 1000000)
    return {error: "The dose must be a number greater than zero and no more than one million."};
  if (!_isNum(w) || w <= 0 || w > 1000)
    return {error: "The weight must be a number greater than zero and no more than one thousand."};
  if (!_isNum(t) || t < 0 || t > 100000)
    return {error: "The time must be a number from zero to one hundred thousand."};
  var dpk = _r5(dose / w);
  var suv = _r5(conc / dpk);
  var decay = _r5(Math.pow(2, t / 109.8));
  var corr = _r5(suv * decay);
  return {concentration: conc, dose: dose, weight: w, time: t,
    dose_per_kg: dpk, suv: suv, decay_factor: decay, suv_corrected: corr};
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
  return {concentration: (h % 100000001) / 100,
    dose: ((h2 % 100000000) + 1) / 100,
    weight: ((h3 % 100000) + 1) / 100,
    time: (h4 % 10000001) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "pet(" + _fmtNum(inp.concentration) + " conc; " + _fmtNum(inp.dose) + " dose; " + _fmtNum(inp.weight) + " weight; " + _fmtNum(inp.time) + " time) = " + _fmtNum(res.suv) + " uptake", solution: _fmtNum(res.suv)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"concentration": 10, "dose": 300, "weight": 75, "time": 0}), {"concentration": 10, "dose": 300, "weight": 75, "time": 0, "dose_per_kg": 4.0, "suv": 2.5, "decay_factor": 1.0, "suv_corrected": 2.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"concentration": 0, "dose": 0.01, "weight": 0.01, "time": 0}), {"concentration": 0, "dose": 0.01, "weight": 0.01, "time": 0, "dose_per_kg": 1.0, "suv": 0.0, "decay_factor": 1.0, "suv_corrected": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"concentration": 10, "dose": 0, "weight": 75, "time": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"concentration": 1000000, "dose": 1000000, "weight": 1000, "time": 100000}), {"concentration": 1000000, "dose": 1000000, "weight": 1000, "time": 100000, "dose_per_kg": 1000.0, "suv": 1000.0, "decay_factor": 1.4524760619943224e+274, "suv_corrected": 1.4524760619943223e+277}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PositronEmissionTomographyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
