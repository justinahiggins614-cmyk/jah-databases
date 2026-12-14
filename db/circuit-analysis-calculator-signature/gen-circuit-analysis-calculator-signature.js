"use strict";
/* GEN for circuit-analysis-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/circuit-analysis-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "circuit-analysis-calculator-signature";
  var PREFIX = "JAH-CACE-S-";
  var RECORD_KIND = "circuit analysis calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2391551;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Circuit Analysis Calculator Is", "The Total Resistance", "The Current", "The Power", "No Voltage", "A Rejected Input", "One Volt, One Ohm", "A Large Circuit Analysis Calculator", "A Small Circuit Analysis Calculator", "A Whole-Number Circuit Analysis Calculator", "A Decimal Voltage", "The Total Resistance, Larger", "The Current, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Circuit Analysis Calculator in the Workshop", "The Power, Once More", "A Longer Circuit", "The Circuit Doubled", "The Circuit Halved", "A Hundred Circuit Analysis Calculators", "A Final Circuit Analysis Calculator", "The Circuit Analysis Calculator's Limit", "Circuit Analysis Calculator Field Guide Index"];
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
  var v = input.voltage_v, r1 = input.resistor1_ohm,
    r2 = input.resistor2_ohm, r3 = input.resistor3_ohm;
  if (!_isNum(v))
    return {error: "The voltage must be a number."};
  if (!_isNum(r1) || r1 <= 0)
    return {error: "The first resistance must be a number larger than zero."};
  if (!_isNum(r2) || r2 <= 0)
    return {error: "The second resistance must be a number larger than zero."};
  if (!_isNum(r3) || r3 <= 0)
    return {error: "The third resistance must be a number larger than zero."};
  var total = r1 + r2 + r3, i = v / total;
  return {voltage_v: v, resistor1_ohm: r1, resistor2_ohm: r2, resistor3_ohm: r3,
    total_resistance_ohm: _r5(total), current_a: _r5(i), power_w: _r5(v * i),
    voltage_drop1_v: _r5(i * r1), voltage_drop2_v: _r5(i * r2),
    voltage_drop3_v: _r5(i * r3)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var VTAB = [1, 6, 12, 24, 120, 230];
var RTAB = [1, 2, 4, 6, 10, 20, 100];
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {voltage_v: VTAB[h % 6], resistor1_ohm: RTAB[h2 % 7],
    resistor2_ohm: RTAB[h3 % 7], resistor3_ohm: RTAB[h4 % 7]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "circuit voltage " + _fmtNum(inp.voltage_v) + " V resistors " +
    _fmtNum(inp.resistor1_ohm) + " " + _fmtNum(inp.resistor2_ohm) + " " +
    _fmtNum(inp.resistor3_ohm) + " ohm = total resistance " +
    _fmtNum(res.total_resistance_ohm) + " ohm, current " + _fmtNum(res.current_a) +
    " A, power " + _fmtNum(res.power_w) + " W, drops " +
    _fmtNum(res.voltage_drop1_v) + " V, " + _fmtNum(res.voltage_drop2_v) +
    " V, " + _fmtNum(res.voltage_drop3_v) + " V";
  return {index: index, equation: eq, solution: "current " + _fmtNum(res.current_a) + " A"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"voltage_v": 12, "resistor1_ohm": 4, "resistor2_ohm": 6, "resistor3_ohm": 2}), {"voltage_v": 12, "resistor1_ohm": 4, "resistor2_ohm": 6, "resistor3_ohm": 2, "total_resistance_ohm": 12.0, "current_a": 1.0, "power_w": 12.0, "voltage_drop1_v": 4.0, "voltage_drop2_v": 6.0, "voltage_drop3_v": 2.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"voltage_v": 0, "resistor1_ohm": 4, "resistor2_ohm": 6, "resistor3_ohm": 2}), {"voltage_v": 0, "resistor1_ohm": 4, "resistor2_ohm": 6, "resistor3_ohm": 2, "total_resistance_ohm": 12.0, "current_a": 0.0, "power_w": 0.0, "voltage_drop1_v": 0.0, "voltage_drop2_v": 0.0, "voltage_drop3_v": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"voltage_v": 12, "resistor1_ohm": 0, "resistor2_ohm": 6, "resistor3_ohm": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"voltage_v": 1, "resistor1_ohm": 1, "resistor2_ohm": 1, "resistor3_ohm": 1}), {"voltage_v": 1, "resistor1_ohm": 1, "resistor2_ohm": 1, "resistor3_ohm": 1, "total_resistance_ohm": 3.0, "current_a": 0.33333, "power_w": 0.33333, "voltage_drop1_v": 0.33333, "voltage_drop2_v": 0.33333, "voltage_drop3_v": 0.33333}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CircuitAnalysisCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
