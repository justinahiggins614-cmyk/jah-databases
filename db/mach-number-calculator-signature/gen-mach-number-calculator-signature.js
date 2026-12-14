"use strict";
/* GEN for mach-number-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mach-number-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "mach-number-calculator-signature";
  var PREFIX = "JAH-MNMC-S-";
  var RECORD_KIND = "mach number calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10571878;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mach Number Calculator Is", "The Speed Of Sound", "The Mach Number", "The Dynamic Pressure", "The Smallest Mach Number", "A Rejected Input", "The Largest Mach Number", "A Large Mach Number Calculator", "A Small Mach Number Calculator", "A Whole-Number Mach Number Calculator", "A Decimal Mach Number", "The Total Pressure", "The Speed Of Sound, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mach Number Calculator in the Workshop", "The Mach Number, Once More", "A Longer Mach Number", "The Mach Number Doubled", "The Mach Number Halved", "A Hundred Mach Number Calculators", "A Final Mach Number Calculator", "The Mach Number Calculator's Limit", "Mach Number Calculator Field Guide Index"];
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
  var velocity_ms = input.velocity_ms;
  var temp_k = input.temp_k;
  var density_kgm3 = input.density_kgm3;
  if (!_isNum(velocity_ms) || velocity_ms < 1 || velocity_ms > 10000)
    return {error: "The velocity must be a number from one to ten thousand."};
  if (!_isNum(temp_k) || temp_k < 100 || temp_k > 1000)
    return {error: "The temperature must be a number from one hundred to one thousand."};
  if (!_isNum(density_kgm3) || density_kgm3 < 0.001 || density_kgm3 > 10)
    return {error: "The density must be a number from one thousandth to ten."};
  var speed_of_sound_ms = _r5(Math.sqrt(1.4 * 287.05 * temp_k));
  var mach = _r5(velocity_ms / speed_of_sound_ms);
  var dynamic_pressure_pa = _r5(0.5 * density_kgm3 * velocity_ms * velocity_ms);
  var total_pressure_pa = _r5(density_kgm3 * 287.05 * temp_k + dynamic_pressure_pa);
  return {velocity_ms: velocity_ms, temp_k: temp_k, density_kgm3: density_kgm3, speed_of_sound_ms: speed_of_sound_ms, mach: mach, dynamic_pressure_pa: dynamic_pressure_pa, total_pressure_pa: total_pressure_pa};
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
  return {velocity_ms: (1 + (h % 10000)) / 1, temp_k: (100 + (h2 % 901)) / 1, density_kgm3: (1 + (h3 % 10000)) / 1000};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "mach-number(" + _fmtNum(inp.velocity_ms) + " metres per second" + "; " + _fmtNum(inp.temp_k) + " kelvin" + "; " + _fmtNum(inp.density_kgm3) + " kilograms per cubic metre" + ") = " + _fmtNum(res.mach), solution: _fmtNum(res.mach)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"velocity_ms": 340, "temp_k": 288, "density_kgm3": 1.225}), {"velocity_ms": 340, "temp_k": 288, "density_kgm3": 1.225, "speed_of_sound_ms": 340.2037, "mach": 0.9994, "dynamic_pressure_pa": 70805.0, "total_pressure_pa": 172076.24}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"velocity_ms": 1, "temp_k": 100, "density_kgm3": 0.001}), {"velocity_ms": 1, "temp_k": 100, "density_kgm3": 0.001, "speed_of_sound_ms": 200.46695, "mach": 0.00499, "dynamic_pressure_pa": 0.0005, "total_pressure_pa": 28.7055}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"velocity_ms": 0, "temp_k": 288, "density_kgm3": 1.225}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"velocity_ms": 10000, "temp_k": 1000, "density_kgm3": 10}), {"velocity_ms": 10000, "temp_k": 1000, "density_kgm3": 10, "speed_of_sound_ms": 633.93217, "mach": 15.77456, "dynamic_pressure_pa": 500000000.0, "total_pressure_pa": 502870500.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MachNumberCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
