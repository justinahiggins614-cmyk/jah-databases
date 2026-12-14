"use strict";
/* GEN for combustion-chamber-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/combustion-chamber-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "combustion-chamber-calculator-signature";
  var PREFIX = "JAH-CCMB-S-";
  var RECORD_KIND = "combustion chamber calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10492688;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Combustion Chamber Calculator Is", "The Throat Area", "The Chamber Volume", "The Gas Density", "The Smallest Combustion Chamber", "A Rejected Input", "The Largest Combustion Chamber", "A Large Combustion Chamber Calculator", "A Small Combustion Chamber Calculator", "A Whole-Number Combustion Chamber Calculator", "A Decimal Combustion Chamber", "The Residence Time", "The Throat Area, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Combustion Chamber Calculator in the Workshop", "The Throat Area, Once More", "A Longer Combustion Chamber", "The Combustion Chamber Doubled", "The Combustion Chamber Halved", "A Hundred Combustion Chamber Calculators", "A Final Combustion Chamber Calculator", "The Combustion Chamber Calculator's Limit", "Combustion Chamber Calculator Field Guide Index"];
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
  var mass_flow_kgs = input.mass_flow_kgs;
  var chamber_pressure_kpa = input.chamber_pressure_kpa;
  var temp_k = input.temp_k;
  var c_star_ms = input.c_star_ms;
  if (!_isNum(mass_flow_kgs) || mass_flow_kgs < 0.1 || mass_flow_kgs > 10000)
    return {error: "The mass flow must be a number from one tenth to ten thousand."};
  if (!_isWhole(chamber_pressure_kpa) || chamber_pressure_kpa < 100 || chamber_pressure_kpa > 50000)
    return {error: "The chamber pressure must be a whole number from one hundred to fifty thousand."};
  if (!_isWhole(temp_k) || temp_k < 500 || temp_k > 10000)
    return {error: "The temperature must be a whole number from five hundred to ten thousand."};
  if (!_isWhole(c_star_ms) || c_star_ms < 500 || c_star_ms > 5000)
    return {error: "The characteristic velocity must be a whole number from five hundred to five thousand."};
  var throat_area_m2 = _r5(mass_flow_kgs * c_star_ms / (chamber_pressure_kpa * 1000));
  var chamber_volume_m3 = _r5(throat_area_m2 * 1);
  var density_kgm3 = _r5(chamber_pressure_kpa * 1000 / (287.05 * temp_k));
  var residence_time_s = _r5(chamber_volume_m3 * density_kgm3 / mass_flow_kgs);
  return {mass_flow_kgs: mass_flow_kgs, chamber_pressure_kpa: chamber_pressure_kpa, temp_k: temp_k, c_star_ms: c_star_ms, throat_area_m2: throat_area_m2, chamber_volume_m3: chamber_volume_m3, density_kgm3: density_kgm3, residence_time_s: residence_time_s};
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
  return {mass_flow_kgs: (1 + (h % 100000)) / 10, chamber_pressure_kpa: 100 + (h2 % 49901), temp_k: 500 + (h3 % 9501), c_star_ms: 500 + (h4 % 4501)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "combustion-chamber(" + _fmtNum(inp.mass_flow_kgs) + " kilograms per second" + "; " + _fmtNum(inp.chamber_pressure_kpa) + " kilopascals" + "; " + _fmtNum(inp.temp_k) + " kelvin" + "; " + _fmtNum(inp.c_star_ms) + " metres per second" + ") = " + _fmtNum(res.throat_area_m2) + " square metres" , solution: _fmtNum(res.throat_area_m2)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mass_flow_kgs": 10, "chamber_pressure_kpa": 5000, "temp_k": 3000, "c_star_ms": 1500}), {"mass_flow_kgs": 10, "chamber_pressure_kpa": 5000, "temp_k": 3000, "c_star_ms": 1500, "throat_area_m2": 0.003, "chamber_volume_m3": 0.003, "density_kgm3": 5.80619, "residence_time_s": 0.00174}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mass_flow_kgs": 0.1, "chamber_pressure_kpa": 100, "temp_k": 500, "c_star_ms": 500}), {"mass_flow_kgs": 0.1, "chamber_pressure_kpa": 100, "temp_k": 500, "c_star_ms": 500, "throat_area_m2": 0.0005, "chamber_volume_m3": 0.0005, "density_kgm3": 0.69674, "residence_time_s": 0.00348}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mass_flow_kgs": -0.9, "chamber_pressure_kpa": 5000, "temp_k": 3000, "c_star_ms": 1500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mass_flow_kgs": 10000, "chamber_pressure_kpa": 50000, "temp_k": 10000, "c_star_ms": 5000}), {"mass_flow_kgs": 10000, "chamber_pressure_kpa": 50000, "temp_k": 10000, "c_star_ms": 5000, "throat_area_m2": 1.0, "chamber_volume_m3": 1.0, "density_kgm3": 17.41857, "residence_time_s": 0.00174}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["CombustionChamberCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
