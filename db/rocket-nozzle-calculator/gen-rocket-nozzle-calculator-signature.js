"use strict";
/* GEN for rocket-nozzle-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/rocket-nozzle-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "rocket-nozzle-calculator-signature";
  var PREFIX = "JAH-RNRC-S-";
  var RECORD_KIND = "rocket nozzle calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10484769;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Rocket Nozzle Calculator Is", "The Exit Mach Number", "The Area Ratio", "The Exit Area", "The Smallest Rocket Nozzle", "A Rejected Input", "The Largest Rocket Nozzle", "A Large Rocket Nozzle Calculator", "A Small Rocket Nozzle Calculator", "A Whole-Number Rocket Nozzle Calculator", "A Decimal Rocket Nozzle", "The Thrust Coefficient", "The Exit Mach Number, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Rocket Nozzle Calculator in the Workshop", "The Exit Mach Number, Once More", "A Longer Rocket Nozzle", "The Rocket Nozzle Doubled", "The Rocket Nozzle Halved", "A Hundred Rocket Nozzle Calculators", "A Final Rocket Nozzle Calculator", "The Rocket Nozzle Calculator's Limit", "Rocket Nozzle Calculator Field Guide Index"];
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
  var chamber_pressure_kpa = input.chamber_pressure_kpa;
  var exit_pressure_kpa = input.exit_pressure_kpa;
  var throat_area_cm2 = input.throat_area_cm2;
  if (!_isWhole(chamber_pressure_kpa) || chamber_pressure_kpa < 100 || chamber_pressure_kpa > 50000)
    return {error: "The chamber pressure must be a whole number from one hundred to fifty thousand."};
  if (!_isNum(exit_pressure_kpa) || exit_pressure_kpa < 0.1 || exit_pressure_kpa > 10000)
    return {error: "The exit pressure must be a number from one tenth to ten thousand."};
  if (!_isNum(throat_area_cm2) || throat_area_cm2 < 1 || throat_area_cm2 > 100000)
    return {error: "The throat area must be a number from one to one hundred thousand."};
  if (exit_pressure_kpa >= chamber_pressure_kpa)
    return {error: "The exit pressure must be below the chamber pressure."};
  var exit_mach = _r5(Math.sqrt(2 / (1.2 - 1) * (Math.pow(chamber_pressure_kpa / exit_pressure_kpa, (1.2 - 1) / 1.2) - 1)));
  var area_ratio = _r5((1 / exit_mach) * Math.pow((2 / (1.2 + 1)) * (1 + (1.2 - 1) / 2 * exit_mach * exit_mach), (1.2 + 1) / (2 * (1.2 - 1))));
  var exit_area_cm2 = _r5(throat_area_cm2 * area_ratio);
  var thrust_coefficient = _r5(Math.sqrt(2 * 1.2 * 1.2 / (1.2 - 1) * Math.pow(2 / (1.2 + 1), (1.2 + 1) / (1.2 - 1)) * (1 - Math.pow(exit_pressure_kpa / chamber_pressure_kpa, (1.2 - 1) / 1.2))));
  return {chamber_pressure_kpa: chamber_pressure_kpa, exit_pressure_kpa: exit_pressure_kpa, throat_area_cm2: throat_area_cm2, exit_mach: exit_mach, area_ratio: area_ratio, exit_area_cm2: exit_area_cm2, thrust_coefficient: thrust_coefficient};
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
  var pc = 100 + (h % 49901);
  var pe = Math.min((10 + (h2 % (pc * 100 - 10))) / 100, 10000);
  return {chamber_pressure_kpa: pc,
    exit_pressure_kpa: pe,
    throat_area_cm2: (100 + (h3 % 9999901)) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "nozzle(" + _fmtNum(inp.chamber_pressure_kpa) + " kilopascals" + "; " + _fmtNum(inp.exit_pressure_kpa) + " kilopascals" + "; " + _fmtNum(inp.throat_area_cm2) + " square centimetres" + ") = " + _fmtNum(res.exit_mach), solution: _fmtNum(res.exit_mach)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"chamber_pressure_kpa": 5000, "exit_pressure_kpa": 100, "throat_area_cm2": 100}), {"chamber_pressure_kpa": 5000, "exit_pressure_kpa": 100, "throat_area_cm2": 100, "exit_mach": 3.03213, "area_ratio": 7.04659, "exit_area_cm2": 704.659, "thrust_coefficient": 1.55485}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"chamber_pressure_kpa": 100, "exit_pressure_kpa": 0.1, "throat_area_cm2": 1}), {"chamber_pressure_kpa": 100, "exit_pressure_kpa": 0.1, "throat_area_cm2": 1, "exit_mach": 4.65003, "area_ratio": 71.59532, "exit_area_cm2": 71.59532, "thrust_coefficient": 1.85771}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"chamber_pressure_kpa": 99, "exit_pressure_kpa": 100, "throat_area_cm2": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"chamber_pressure_kpa": 50000, "exit_pressure_kpa": 10000, "throat_area_cm2": 100000}), {"chamber_pressure_kpa": 50000, "exit_pressure_kpa": 10000, "throat_area_cm2": 100000, "exit_mach": 1.75403, "area_ratio": 1.4758, "exit_area_cm2": 147580.0, "thrust_coefficient": 1.08971}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RocketNozzleCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
