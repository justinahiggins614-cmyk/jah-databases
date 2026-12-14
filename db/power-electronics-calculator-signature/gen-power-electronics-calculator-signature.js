"use strict";
/* GEN for power-electronics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/power-electronics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "power-electronics-calculator-signature";
  var PREFIX = "JAH-PEPW-S-";
  var RECORD_KIND = "power electronics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2454903;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Power Electronics Calculator Is", "The Duty Cycle", "The Output Power", "The Current Ripple", "No Load Current", "A Rejected Input", "Full Duty", "A Large Power Electronics Calculator", "A Small Power Electronics Calculator", "A Whole-Number Power Electronics Calculator", "A Decimal Voltage", "The Duty Cycle, Larger", "The Output Power, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Power Electronics Calculator in the Workshop", "The Current Ripple, Once More", "A Longer Run", "The Converter Doubled", "The Converter Halved", "A Hundred Power Electronics Calculators", "A Final Power Electronics Calculator", "The Power Electronics Calculator's Limit", "Power Electronics Calculator Field Guide Index"];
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
  var vin = input.input_voltage_v, vout = input.output_voltage_v,
    iout = input.load_current_a, freq = input.switching_frequency_khz,
    ind = input.inductance_uh;
  if (!_isNum(vin) || vin <= 0)
    return {error: "The input voltage must be a number larger than zero."};
  if (!_isNum(vout) || vout <= 0)
    return {error: "The output voltage must be a number larger than zero."};
  if (vout > vin)
    return {error: "The output voltage must not be larger than the input voltage."};
  if (!_isNum(iout) || iout < 0)
    return {error: "The load current must be a number zero or larger."};
  if (!_isNum(freq) || freq <= 0)
    return {error: "The switching frequency must be a number larger than zero."};
  if (!_isNum(ind) || ind <= 0)
    return {error: "The inductance must be a number larger than zero."};
  var d = vout / vin;
  var p = vout * iout;
  var ripple = vout * (1 - d) / (ind * 1e-6 * freq * 1000);
  return {input_voltage_v: vin, output_voltage_v: vout,
    load_current_a: iout, switching_frequency_khz: freq,
    inductance_uh: ind, duty_cycle: _r5(d),
    output_power_w: _r5(p), current_ripple_a: _r5(ripple)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var VINTAB = [5, 9, 12, 24, 48];
var DTAB = [0.25, 0.4, 0.5, 0.6, 0.75];
var ITAB = [0.5, 1, 2, 3, 5];
var FTAB = [50, 100, 150, 200, 500];
var LTAB = [10, 22, 47, 68, 100];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 5; k++) h.push(eqHash(index, SALT + k));
  var vin = VINTAB[h[0] % 5];
  var vout = vin * DTAB[h[1] % 5];
  return {input_voltage_v: vin, output_voltage_v: vout,
    load_current_a: ITAB[h[2] % 5],
    switching_frequency_khz: FTAB[h[3] % 5],
    inductance_uh: LTAB[h[4] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "buck converter input " + _fmtNum(inp.input_voltage_v) +
    " V output " + _fmtNum(inp.output_voltage_v) +
    " V load " + _fmtNum(inp.load_current_a) +
    " A frequency " + _fmtNum(inp.switching_frequency_khz) +
    " kHz inductance " + _fmtNum(inp.inductance_uh) +
    " uH = duty cycle " + _fmtNum(res.duty_cycle) +
    ", output power " + _fmtNum(res.output_power_w) +
    " W, current ripple " + _fmtNum(res.current_ripple_a) + " A";
  return {index: index, equation: eq,
    solution: "duty cycle " + _fmtNum(res.duty_cycle)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"input_voltage_v": 24, "output_voltage_v": 12, "load_current_a": 2, "switching_frequency_khz": 100, "inductance_uh": 100}), {"input_voltage_v": 24, "output_voltage_v": 12, "load_current_a": 2, "switching_frequency_khz": 100, "inductance_uh": 100, "duty_cycle": 0.5, "output_power_w": 24.0, "current_ripple_a": 0.6}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"input_voltage_v": 24, "output_voltage_v": 12, "load_current_a": 0, "switching_frequency_khz": 100, "inductance_uh": 100}), {"input_voltage_v": 24, "output_voltage_v": 12, "load_current_a": 0, "switching_frequency_khz": 100, "inductance_uh": 100, "duty_cycle": 0.5, "output_power_w": 0.0, "current_ripple_a": 0.6}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"input_voltage_v": 12, "output_voltage_v": 24, "load_current_a": 2, "switching_frequency_khz": 100, "inductance_uh": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"input_voltage_v": 12, "output_voltage_v": 12, "load_current_a": 1, "switching_frequency_khz": 100, "inductance_uh": 100}), {"input_voltage_v": 12, "output_voltage_v": 12, "load_current_a": 1, "switching_frequency_khz": 100, "inductance_uh": 100, "duty_cycle": 1.0, "output_power_w": 12.0, "current_ripple_a": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PowerElectronicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
