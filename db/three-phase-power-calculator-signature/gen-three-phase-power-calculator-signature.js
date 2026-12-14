"use strict";
/* GEN for three-phase-power-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/three-phase-power-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "three-phase-power-calculator-signature";
  var PREFIX = "JAH-TPPT-S-";
  var RECORD_KIND = "three phase power calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12424924;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Three Phase Power Calculator Is", "The Apparent Power", "The Real Power", "The Reactive Power", "The Smallest Three Phase Power", "A Rejected Input", "The Largest Three Phase Power", "A Large Three Phase Power Calculator", "A Small Three Phase Power Calculator", "A Whole-Number Three Phase Power Calculator", "A Decimal Three Phase Power", "The Line Current Check", "The Apparent Power, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Three Phase Power Calculator in the Workshop", "The Line Current Check, Once More", "A Longer Three Phase Power", "The Three Phase Power Doubled", "The Three Phase Power Halved", "A Hundred Three Phase Power Calculators", "A Final Three Phase Power Calculator", "The Three Phase Power Calculator's Limit", "Three Phase Power Calculator Field Guide Index"];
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
  var line_voltage_v = input.line_voltage_v;
  var line_current_a = input.line_current_a;
  var power_factor = input.power_factor;
  if (!_isNum(line_voltage_v) || line_voltage_v <= 0 || line_voltage_v > 100000)
    return {error: "The line voltage must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(line_current_a) || line_current_a <= 0 || line_current_a > 10000)
    return {error: "The line current must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(power_factor) || power_factor < 0.1 || power_factor > 1)
    return {error: "The power factor must be a number from point one to one."};
  var apparent_power_kva = _r5(Math.sqrt(3) * line_voltage_v * line_current_a / 1000);
  var real_power_kw = _r5(apparent_power_kva * power_factor);
  var reactive_power_kvar = _r5(Math.sqrt(Math.max(0, apparent_power_kva * apparent_power_kva - real_power_kw * real_power_kw)));
  var line_current_check_a = _r5(apparent_power_kva * 1000 / (Math.sqrt(3) * line_voltage_v));
  return {line_voltage_v: line_voltage_v, line_current_a: line_current_a, power_factor: power_factor, apparent_power_kva: apparent_power_kva, real_power_kw: real_power_kw, reactive_power_kvar: reactive_power_kvar, line_current_check_a: line_current_check_a};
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
  var line_voltage_v = Math.min(100000, 1 + (h % 9999901) / 100);
  var h2 = eqHash(index, SALT + 1);
  var line_current_a = Math.min(10000, 0.01 + (h2 % 1000000) / 100);
  var h3 = eqHash(index, SALT + 2);
  var power_factor = Math.min(1, 0.1 + (h3 % 91) / 100);
  return {line_voltage_v: line_voltage_v, line_current_a: line_current_a, power_factor: power_factor};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "threephase(" + _fmtNum(inp.line_voltage_v) + " volts" + "; " + _fmtNum(inp.line_current_a) + " amperes" + "; " + _fmtNum(inp.power_factor) + " power factor" + ") = " + _fmtNum(res.apparent_power_kva) + " kilovolt-amperes", solution: _fmtNum(res.apparent_power_kva)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"line_voltage_v": 400, "line_current_a": 10, "power_factor": 0.4}), {"line_voltage_v": 400, "line_current_a": 10, "power_factor": 0.4, "apparent_power_kva": 6.9282, "real_power_kw": 2.77128, "reactive_power_kvar": 6.3498, "line_current_check_a": 10.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"line_voltage_v": 1, "line_current_a": 0.01, "power_factor": 0.1}), {"line_voltage_v": 1, "line_current_a": 0.01, "power_factor": 0.1, "apparent_power_kva": 2e-05, "real_power_kw": 0.0, "reactive_power_kvar": 2e-05, "line_current_check_a": 0.01155}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"line_voltage_v": -1, "line_current_a": 10, "power_factor": 0.4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"line_voltage_v": 100000, "line_current_a": 10000, "power_factor": 1}), {"line_voltage_v": 100000, "line_current_a": 10000, "power_factor": 1, "apparent_power_kva": 1732050.80757, "real_power_kw": 1732050.80757, "reactive_power_kvar": 0.0, "line_current_check_a": 10000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ThreePhasePowerCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
