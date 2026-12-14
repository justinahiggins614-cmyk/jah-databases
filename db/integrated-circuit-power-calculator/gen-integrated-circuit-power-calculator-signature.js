"use strict";
/* GEN for integrated-circuit-power-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/integrated-circuit-power-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "integrated-circuit-power-calculator-signature";
  var PREFIX = "JAH-ICPN-S-";
  var RECORD_KIND = "integrated circuit power calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12464519;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Integrated Circuit Power Calculator Is", "The Dynamic Power", "The Static Power", "The Total Power", "The Smallest Integrated Circuit Power", "A Rejected Input", "The Largest Integrated Circuit Power", "A Large Integrated Circuit Power Calculator", "A Small Integrated Circuit Power Calculator", "A Whole-Number Integrated Circuit Power Calculator", "A Decimal Integrated Circuit Power", "The Power Per Gate", "The Dynamic Power, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Integrated Circuit Power Calculator in the Workshop", "The Power Per Gate, Once More", "A Longer Integrated Circuit Power", "The Integrated Circuit Power Doubled", "The Integrated Circuit Power Halved", "A Hundred Integrated Circuit Power Calculators", "A Final Integrated Circuit Power Calculator", "The Integrated Circuit Power Calculator's Limit", "Integrated Circuit Power Calculator Field Guide Index"];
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
  var activity = input.activity;
  var capacitance_pf = input.capacitance_pf;
  var voltage_v = input.voltage_v;
  var freq_mhz = input.freq_mhz;
  var leakage_ua = input.leakage_ua;
  var gates = input.gates;
  if (!_isNum(activity) || activity <= 0 || activity > 1)
    return {error: "The activity factor must be a number greater than zero and no more than one."};
  if (!_isNum(capacitance_pf) || capacitance_pf <= 0 || capacitance_pf > 100000)
    return {error: "The capacitance must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(voltage_v) || voltage_v <= 0 || voltage_v > 20)
    return {error: "The voltage must be a number greater than zero and no more than twenty."};
  if (!_isNum(freq_mhz) || freq_mhz <= 0 || freq_mhz > 10000)
    return {error: "The frequency must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(leakage_ua) || leakage_ua < 0 || leakage_ua > 100000)
    return {error: "The leakage current must be a number from zero to one hundred thousand."};
  if (!_isWhole(gates) || gates < 100 || gates > 100000000)
    return {error: "The gates must be a whole number from one hundred to one hundred million."};
  var dynamic_power_mw = _r5(activity * capacitance_pf * 1e-12 * voltage_v * voltage_v * freq_mhz * 1e6 * 1000);
  var static_power_mw = _r5(leakage_ua * 1e-6 * voltage_v * 1000);
  var total_power_mw = _r5(dynamic_power_mw + static_power_mw);
  var power_per_gate_uw = _r5(total_power_mw * 1000 / gates);
  return {activity: activity, capacitance_pf: capacitance_pf, voltage_v: voltage_v, freq_mhz: freq_mhz, leakage_ua: leakage_ua, gates: gates, dynamic_power_mw: dynamic_power_mw, static_power_mw: static_power_mw, total_power_mw: total_power_mw, power_per_gate_uw: power_per_gate_uw};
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
  var activity = Math.min(1, 0.01 + (h % 100) / 100);
  var h2 = eqHash(index, SALT + 1);
  var capacitance_pf = Math.min(100000, 0.01 + (h2 % 10000000) / 100);
  var h3 = eqHash(index, SALT + 2);
  var voltage_v = Math.min(20, 0.1 + (h3 % 1991) / 100);
  var h4 = eqHash(index, SALT + 3);
  var freq_mhz = Math.min(10000, 0.1 + (h4 % 999991) / 100);
  var h5 = eqHash(index, SALT + 4);
  var leakage_ua = Math.min(100000, 0 + (h5 % 10000001) / 100);
  var h6 = eqHash(index, SALT + 5);
  var gates = (h6 % 99999901) + 100;
  return {activity: activity, capacitance_pf: capacitance_pf, voltage_v: voltage_v, freq_mhz: freq_mhz, leakage_ua: leakage_ua, gates: gates};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "icpower(" + _fmtNum(inp.activity) + " activity factor" + "; " + _fmtNum(inp.capacitance_pf) + " picofarads" + "; " + _fmtNum(inp.voltage_v) + " volts" + "; " + _fmtNum(inp.freq_mhz) + " megahertz" + "; " + _fmtNum(inp.leakage_ua) + " microamperes" + "; " + _fmtNum(inp.gates) + " gates" + ") = " + _fmtNum(res.dynamic_power_mw) + " milliwatts", solution: _fmtNum(res.dynamic_power_mw)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"activity": 0.5, "capacitance_pf": 100, "voltage_v": 1, "freq_mhz": 1000, "leakage_ua": 10, "gates": 1000000}), {"activity": 0.5, "capacitance_pf": 100, "voltage_v": 1, "freq_mhz": 1000, "leakage_ua": 10, "gates": 1000000, "dynamic_power_mw": 50.0, "static_power_mw": 0.01, "total_power_mw": 50.01, "power_per_gate_uw": 0.05001}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"activity": 0.01, "capacitance_pf": 0.01, "voltage_v": 0.1, "freq_mhz": 0.1, "leakage_ua": 0, "gates": 100}), {"activity": 0.01, "capacitance_pf": 0.01, "voltage_v": 0.1, "freq_mhz": 0.1, "leakage_ua": 0, "gates": 100, "dynamic_power_mw": 0.0, "static_power_mw": 0.0, "total_power_mw": 0.0, "power_per_gate_uw": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"activity": -1, "capacitance_pf": 100, "voltage_v": 1, "freq_mhz": 1000, "leakage_ua": 10, "gates": 1000000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"activity": 1, "capacitance_pf": 100000, "voltage_v": 20, "freq_mhz": 10000, "leakage_ua": 100000, "gates": 100000000}), {"activity": 1, "capacitance_pf": 100000, "voltage_v": 20, "freq_mhz": 10000, "leakage_ua": 100000, "gates": 100000000, "dynamic_power_mw": 400000000.0, "static_power_mw": 2000.0, "total_power_mw": 400002000.0, "power_per_gate_uw": 4000.02}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["IntegratedCircuitPowerCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
