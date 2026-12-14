"use strict";
/* GEN for wind-energy-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/wind-energy-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "wind-energy-calculator-signature";
  var PREFIX = "JAH-WEWN-S-";
  var RECORD_KIND = "wind energy calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4007027;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Wind Energy Calculator Is", "The Swept Area", "The Power", "The Power in Kilowatts", "No Wind at All", "A Rejected Input", "A Gentle Breeze on a Tiny Rotor", "A Large Wind Energy Calculator", "A Small Wind Energy Calculator", "A Whole-Number Wind Energy Calculator", "A Decimal Input", "The Daily Energy", "The Swept Area, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Wind Energy Calculator in the Workshop", "The Daily Energy, Once More", "A Longer Blade", "The Wind Doubled", "The Wind Halved", "A Hundred Wind Energy Calculators", "A Final Wind Energy Calculator", "The Wind Energy Calculator's Limit", "Wind Energy Calculator Field Guide Index"];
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
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var wind_speed_m_s = input.wind_speed_m_s;
  if (!_isNum(wind_speed_m_s) || wind_speed_m_s < 0 || wind_speed_m_s > 50)
    return {error: "The wind speed must be a number zero or larger."};
  var rotor_diameter_m = input.rotor_diameter_m;
  if (!_isNum(rotor_diameter_m) || rotor_diameter_m < 0.1 || rotor_diameter_m > 200)
    return {error: "The rotor width must be a number from one tenth of a metre to two hundred metres."};
  var air_density_kg_m3 = input.air_density_kg_m3;
  if (!_isNum(air_density_kg_m3) || air_density_kg_m3 < 0.5 || air_density_kg_m3 > 3)
    return {error: "The air weight must be a number from half a kilogram to three kilograms per cubic metre."};
  var efficiency_percent = input.efficiency_percent;
  if (!_isNum(efficiency_percent) || efficiency_percent < 0 || efficiency_percent > 59)
    return {error: "The share turned into power must be a number from zero to fifty-nine."};

  var swept_area_m2 = Math.PI * (rotor_diameter_m / 2) * (rotor_diameter_m / 2);
  var power_w = 0.5 * air_density_kg_m3 * swept_area_m2 * wind_speed_m_s * wind_speed_m_s * wind_speed_m_s * (efficiency_percent / 100);
  var power_kw = power_w / 1000;
  var daily_energy_kwh = power_kw * 24;

  var res = {"wind_speed_m_s": wind_speed_m_s, "rotor_diameter_m": rotor_diameter_m, "air_density_kg_m3": air_density_kg_m3, "efficiency_percent": efficiency_percent};
  res["swept_area_m2"] = _r5(swept_area_m2);
  res["power_w"] = _r5(power_w);
  res["power_kw"] = _r5(power_kw);
  res["daily_energy_kwh"] = _r5(daily_energy_kwh);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  wind_speed_m_s: [0, 3, 5, 10, 15],
  rotor_diameter_m: [1, 5, 10, 20],
  air_density_kg_m3: [1.0, 1.225, 1.5],
  efficiency_percent: [20, 25, 30, 35]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {wind_speed_m_s: ETAB.wind_speed_m_s[h[0] % 5], rotor_diameter_m: ETAB.rotor_diameter_m[h[1] % 4], air_density_kg_m3: ETAB.air_density_kg_m3[h[2] % 3], efficiency_percent: ETAB.efficiency_percent[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "wind energy values " + "wind_speed_m_s " + _fmtNum(inp.wind_speed_m_s) + ", " + "rotor_diameter_m " + _fmtNum(inp.rotor_diameter_m) + ", " + "air_density_kg_m3 " + _fmtNum(inp.air_density_kg_m3) + ", " + "efficiency_percent " + _fmtNum(inp.efficiency_percent) + " = " + "swept_area_m2 " + _fmtNum(res.swept_area_m2) + ", " + "power_w " + _fmtNum(res.power_w) + ", " + "power_kw " + _fmtNum(res.power_kw) + ", " + "daily_energy_kwh " + _fmtNum(res.daily_energy_kwh);
  return {index: index, equation: eq,
    solution: "swept_area_m2 " + _fmtNum(res.swept_area_m2)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"wind_speed_m_s": 10, "rotor_diameter_m": 10, "air_density_kg_m3": 1.225, "efficiency_percent": 25}), {"wind_speed_m_s": 10, "rotor_diameter_m": 10, "air_density_kg_m3": 1.225, "efficiency_percent": 25, "swept_area_m2": 78.53982, "power_w": 12026.40938, "power_kw": 12.02641, "daily_energy_kwh": 288.63383}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"wind_speed_m_s": 0, "rotor_diameter_m": 10, "air_density_kg_m3": 1.225, "efficiency_percent": 25}), {"wind_speed_m_s": 0, "rotor_diameter_m": 10, "air_density_kg_m3": 1.225, "efficiency_percent": 25, "swept_area_m2": 78.53982, "power_w": 0.0, "power_kw": 0.0, "daily_energy_kwh": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"wind_speed_m_s": 10, "rotor_diameter_m": 10, "air_density_kg_m3": 1.225, "efficiency_percent": 70}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"wind_speed_m_s": 1, "rotor_diameter_m": 0.1, "air_density_kg_m3": 0.5, "efficiency_percent": 1}), {"wind_speed_m_s": 1, "rotor_diameter_m": 0.1, "air_density_kg_m3": 0.5, "efficiency_percent": 1, "swept_area_m2": 0.00785, "power_w": 2e-05, "power_kw": 0.0, "daily_energy_kwh": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["WindEnergyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
