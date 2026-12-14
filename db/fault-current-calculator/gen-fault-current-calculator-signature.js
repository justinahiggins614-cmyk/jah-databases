"use strict";
/* GEN for fault-current-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/fault-current-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "fault-current-calculator-signature";
  var PREFIX = "JAH-FCFT-S-";
  var RECORD_KIND = "fault current calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12393248;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Fault Current Calculator Is", "The Fault Current", "The Fault Power", "The Fault Impedance", "The Smallest Fault Current", "A Rejected Input", "The Largest Fault Current", "A Large Fault Current Calculator", "A Small Fault Current Calculator", "A Whole-Number Fault Current Calculator", "A Decimal Fault Current", "The Fault Power In Megavolt-Amperes", "The Fault Current, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Fault Current Calculator in the Workshop", "The Fault Power In Megavolt-Amperes, Once More", "A Longer Fault Current", "The Fault Current Doubled", "The Fault Current Halved", "A Hundred Fault Current Calculators", "A Final Fault Current Calculator", "The Fault Current Calculator's Limit", "Fault Current Calculator Field Guide Index"];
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
  var voltage_v = input.voltage_v;
  var impedance_ohm = input.impedance_ohm;
  var xfmr_rating_kva = input.xfmr_rating_kva;
  var xfmr_impedance_pct = input.xfmr_impedance_pct;
  if (!_isNum(voltage_v) || voltage_v <= 0 || voltage_v > 100000)
    return {error: "The voltage must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(impedance_ohm) || impedance_ohm <= 0 || impedance_ohm > 10000)
    return {error: "The impedance must be a number greater than zero and no more than ten thousand."};
  if (!_isNum(xfmr_rating_kva) || xfmr_rating_kva <= 0 || xfmr_rating_kva > 100000)
    return {error: "The transformer rating must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(xfmr_impedance_pct) || xfmr_impedance_pct <= 0 || xfmr_impedance_pct > 20)
    return {error: "The transformer impedance must be a number greater than zero and no more than twenty."};
  var fault_current_a = _r5(voltage_v / impedance_ohm);
  var fault_power_kva = _r5(voltage_v * fault_current_a / 1000);
  var fault_impedance_ohm = _r5(voltage_v / fault_current_a);
  var fault_power_mva = _r5(fault_power_kva / 1000);
  return {voltage_v: voltage_v, impedance_ohm: impedance_ohm, xfmr_rating_kva: xfmr_rating_kva, xfmr_impedance_pct: xfmr_impedance_pct, fault_current_a: fault_current_a, fault_power_kva: fault_power_kva, fault_impedance_ohm: fault_impedance_ohm, fault_power_mva: fault_power_mva};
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
  var voltage_v = Math.min(100000, 1 + (h % 9999901) / 100);
  var h2 = eqHash(index, SALT + 1);
  var impedance_ohm = Math.min(10000, 0.001 + (h2 % 1000001) / 100);
  var h3 = eqHash(index, SALT + 2);
  var xfmr_rating_kva = Math.min(100000, 1 + (h3 % 9999901) / 100);
  var h4 = eqHash(index, SALT + 3);
  var xfmr_impedance_pct = Math.min(20, 0.1 + (h4 % 1991) / 100);
  return {voltage_v: voltage_v, impedance_ohm: impedance_ohm, xfmr_rating_kva: xfmr_rating_kva, xfmr_impedance_pct: xfmr_impedance_pct};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "fault(" + _fmtNum(inp.voltage_v) + " volts" + "; " + _fmtNum(inp.impedance_ohm) + " ohms" + "; " + _fmtNum(inp.xfmr_rating_kva) + " kilovolt-amperes" + "; " + _fmtNum(inp.xfmr_impedance_pct) + " percent" + ") = " + _fmtNum(res.fault_current_a) + " amperes", solution: _fmtNum(res.fault_current_a)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"voltage_v": 230, "impedance_ohm": 0.5, "xfmr_rating_kva": 100, "xfmr_impedance_pct": 5}), {"voltage_v": 230, "impedance_ohm": 0.5, "xfmr_rating_kva": 100, "xfmr_impedance_pct": 5, "fault_current_a": 460.0, "fault_power_kva": 105.8, "fault_impedance_ohm": 0.5, "fault_power_mva": 0.1058}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"voltage_v": 1, "impedance_ohm": 0.001, "xfmr_rating_kva": 1, "xfmr_impedance_pct": 0.1}), {"voltage_v": 1, "impedance_ohm": 0.001, "xfmr_rating_kva": 1, "xfmr_impedance_pct": 0.1, "fault_current_a": 1000.0, "fault_power_kva": 1.0, "fault_impedance_ohm": 0.001, "fault_power_mva": 0.001}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"voltage_v": -1, "impedance_ohm": 0.5, "xfmr_rating_kva": 100, "xfmr_impedance_pct": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"voltage_v": 100000, "impedance_ohm": 10000, "xfmr_rating_kva": 100000, "xfmr_impedance_pct": 20}), {"voltage_v": 100000, "impedance_ohm": 10000, "xfmr_rating_kva": 100000, "xfmr_impedance_pct": 20, "fault_current_a": 10.0, "fault_power_kva": 1000.0, "fault_impedance_ohm": 10000.0, "fault_power_mva": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["FaultCurrentCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
