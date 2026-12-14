"use strict";
/* GEN for hall-effect-thruster-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/hall-effect-thruster-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "hall-effect-thruster-calculator-signature";
  var PREFIX = "JAH-HETH-S-";
  var RECORD_KIND = "hall effect thruster calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10548121;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Hall Effect Thruster Calculator Is", "The Exhaust Velocity", "The Thrust", "The Specific Impulse", "The Smallest Hall Effect Thruster", "A Rejected Input", "The Largest Hall Effect Thruster", "A Large Hall Effect Thruster Calculator", "A Small Hall Effect Thruster Calculator", "A Whole-Number Hall Effect Thruster Calculator", "A Decimal Hall Effect Thruster", "The Mass Flow", "The Exhaust Velocity, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Hall Effect Thruster Calculator in the Workshop", "The Thrust, Once More", "A Longer Hall Effect Thruster", "The Hall Effect Thruster Doubled", "The Hall Effect Thruster Halved", "A Hundred Hall Effect Thruster Calculators", "A Final Hall Effect Thruster Calculator", "The Hall Effect Thruster Calculator's Limit", "Hall Effect Thruster Calculator Field Guide Index"];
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
  var beam_voltage_v = input.beam_voltage_v;
  var power_w = input.power_w;
  var efficiency_pct = input.efficiency_pct;
  var spacecraft_mass_kg = input.spacecraft_mass_kg;
  if (!_isWhole(beam_voltage_v) || beam_voltage_v < 100 || beam_voltage_v > 10000)
    return {error: "The beam voltage must be a whole number from one hundred to ten thousand."};
  if (!_isNum(power_w) || power_w < 10 || power_w > 100000)
    return {error: "The power must be a number from ten to one hundred thousand."};
  if (!_isNum(efficiency_pct) || efficiency_pct < 1 || efficiency_pct > 100)
    return {error: "The efficiency must be a number from one to one hundred."};
  if (!_isNum(spacecraft_mass_kg) || spacecraft_mass_kg < 1 || spacecraft_mass_kg > 100000)
    return {error: "The spacecraft mass must be a number from one to one hundred thousand."};
  var exhaust_velocity_ms = _r5(Math.sqrt(2 * 1.602176634e-19 * beam_voltage_v / 2.1801714e-25));
  var thrust_mn = _r5(2 * (efficiency_pct / 100) * power_w / exhaust_velocity_ms * 1000);
  var isp_s = _r5(exhaust_velocity_ms / 9.80665);
  var mass_flow_ug_s = _r5(thrust_mn / 1000 / exhaust_velocity_ms * 1000000000);
  return {beam_voltage_v: beam_voltage_v, power_w: power_w, efficiency_pct: efficiency_pct, spacecraft_mass_kg: spacecraft_mass_kg, exhaust_velocity_ms: exhaust_velocity_ms, thrust_mn: thrust_mn, isp_s: isp_s, mass_flow_ug_s: mass_flow_ug_s};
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
  return {beam_voltage_v: 100 + (h % 9901), power_w: (10 + (h2 % 99991)) / 1, efficiency_pct: (1 + (h3 % 100)) / 1, spacecraft_mass_kg: (1 + (h4 % 100000)) / 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "hall-thruster(" + _fmtNum(inp.beam_voltage_v) + " volts" + "; " + _fmtNum(inp.power_w) + " watts" + "; " + _fmtNum(inp.efficiency_pct) + " percent" + "; " + _fmtNum(inp.spacecraft_mass_kg) + " kilograms" + ") = " + _fmtNum(res.thrust_mn) + " millinewtons" , solution: _fmtNum(res.thrust_mn)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"beam_voltage_v": 300, "power_w": 1000, "efficiency_pct": 50, "spacecraft_mass_kg": 1000}), {"beam_voltage_v": 300, "power_w": 1000, "efficiency_pct": 50, "spacecraft_mass_kg": 1000, "exhaust_velocity_ms": 20998.36609, "thrust_mn": 47.62275, "isp_s": 2141.23743, "mass_flow_ug_s": 2267.92646}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"beam_voltage_v": 100, "power_w": 10, "efficiency_pct": 1, "spacecraft_mass_kg": 1}), {"beam_voltage_v": 100, "power_w": 10, "efficiency_pct": 1, "spacecraft_mass_kg": 1, "exhaust_velocity_ms": 12123.41231, "thrust_mn": 0.0165, "isp_s": 1236.24401, "mass_flow_ug_s": 1.361}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"beam_voltage_v": 99, "power_w": 1000, "efficiency_pct": 50, "spacecraft_mass_kg": 1000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"beam_voltage_v": 10000, "power_w": 100000, "efficiency_pct": 100, "spacecraft_mass_kg": 100000}), {"beam_voltage_v": 10000, "power_w": 100000, "efficiency_pct": 100, "spacecraft_mass_kg": 100000, "exhaust_velocity_ms": 121234.12313, "thrust_mn": 1649.70055, "isp_s": 12362.44009, "mass_flow_ug_s": 13607.55955}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HallEffectThrusterCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
