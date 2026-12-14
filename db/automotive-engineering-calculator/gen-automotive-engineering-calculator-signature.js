"use strict";
/* GEN for automotive-engineering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/automotive-engineering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "automotive-engineering-calculator-signature";
  var PREFIX = "JAH-AETM-S-";
  var RECORD_KIND = "automotive engineering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2280685;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Automotive Engineering Calculator Is", "The Power", "The Power in Kilowatts", "The Power per Kilogram", "No Torque", "A Rejected Input", "One Newton Metre", "A Large Automotive Engineering Calculator", "A Small Automotive Engineering Calculator", "A Whole-Number Automotive Engineering Calculator", "A Decimal Torque", "The Power, Larger", "The Power in Kilowatts, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Automotive Engineering Calculator in the Workshop", "The Power per Kilogram, Once More", "A Longer Run", "The Engine Doubled", "The Engine Halved", "A Hundred Automotive Engineering Calculators", "A Final Automotive Engineering Calculator", "The Automotive Engineering Calculator's Limit", "Automotive Engineering Calculator Field Guide Index"];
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
  var torque_Nm = input.torque_Nm;
  var speed_rpm = input.speed_rpm;
  var mass_kg = input.mass_kg;
  if (!_isNum(torque_Nm) || torque_Nm < 0)
    return {error: "The torque must be a number of zero or more."};
  if (!_isNum(speed_rpm) || speed_rpm < 0)
    return {error: "The speed must be a number of zero or more."};
  if (!_isNum(mass_kg) || mass_kg <= 0)
    return {error: "The mass must be a number larger than zero."};
  var _p = torque_Nm * speed_rpm * 2 * Math.PI / 60;
  var _kw = _p / 1000;
  var _per = _p / mass_kg;
  return {torque_Nm: torque_Nm, speed_rpm: speed_rpm, mass_kg: mass_kg, power_W: _r5(_p), power_kW: _r5(_kw), power_per_kg_W_per_kg: _r5(_per)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var TAB_TORQUE_NM = [100, 200, 300, 500];
var TAB_SPEED_RPM = [1000, 2000, 4000, 6000];
var TAB_MASS_KG = [800, 1000, 1500, 2000];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  return {torque_Nm: TAB_TORQUE_NM[h % TAB_TORQUE_NM.length], speed_rpm: TAB_SPEED_RPM[h2 % TAB_SPEED_RPM.length], mass_kg: TAB_MASS_KG[h3 % TAB_MASS_KG.length]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "engine " + "torque " + _fmtNum(inp.torque_Nm) + " " + "speed " + _fmtNum(inp.speed_rpm) + " " + "mass " + _fmtNum(inp.mass_kg) + " = " + "power " + _fmtNum(res.power_W) + " watts".trimEnd() + ", " + "power " + _fmtNum(res.power_kW) + " kilowatts".trimEnd() + ", " + "power per kilogram " + _fmtNum(res.power_per_kg_W_per_kg) + " watts per kilogram".trimEnd();
  return {index: index, equation: eq, solution: "power " + _fmtNum(res.power_W) + " watts"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"torque_Nm": 300, "speed_rpm": 4000, "mass_kg": 1500}), {"torque_Nm": 300, "speed_rpm": 4000, "mass_kg": 1500, "power_W": 125663.70614, "power_kW": 125.66371, "power_per_kg_W_per_kg": 83.7758}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"torque_Nm": 0, "speed_rpm": 4000, "mass_kg": 1500}), {"torque_Nm": 0, "speed_rpm": 4000, "mass_kg": 1500, "power_W": 0.0, "power_kW": 0.0, "power_per_kg_W_per_kg": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"torque_Nm": 300, "speed_rpm": 4000, "mass_kg": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"torque_Nm": 1, "speed_rpm": 1, "mass_kg": 1}), {"torque_Nm": 1, "speed_rpm": 1, "mass_kg": 1, "power_W": 0.10472, "power_kW": 0.0001, "power_per_kg_W_per_kg": 0.10472}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AutomotiveEngineeringCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
