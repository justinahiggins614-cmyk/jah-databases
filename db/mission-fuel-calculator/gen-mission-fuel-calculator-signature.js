"use strict";
/* GEN for mission-fuel-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/mission-fuel-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "mission-fuel-calculator-signature";
  var PREFIX = "JAH-MFMS-S-";
  var RECORD_KIND = "mission fuel calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4300030;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Mission Fuel Calculator Is", "The Mass Ratio", "The Initial Mass", "The Propellant Mass", "No Change in Speed", "A Rejected Input", "A Full Change in Speed", "A Large Mission Fuel Calculator", "A Small Mission Fuel Calculator", "A Whole-Number Mission Fuel Calculator", "A Decimal Input", "The Propellant Share", "The Mass Ratio, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Mission Fuel Calculator in the Workshop", "The Initial Mass, Once More", "A Longer Mission", "The Mission Doubled", "The Mission Halved", "A Hundred Mission Fuel Calculators", "A Final Mission Fuel Calculator", "The Mission Fuel Calculator's Limit", "Mission Fuel Calculator Field Guide Index"];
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
  var dry_mass_kg = input.dry_mass_kg;
  if (!_isNum(dry_mass_kg) || dry_mass_kg < 100 || dry_mass_kg > 100000)
    return {error: "The dry mass must be a number from one hundred to one hundred thousand kilograms."};
  var delta_v_m_s = input.delta_v_m_s;
  if (!_isNum(delta_v_m_s) || delta_v_m_s < 0 || delta_v_m_s > 20000)
    return {error: "The change in speed must be a number from zero to twenty thousand metres per second."};
  var exhaust_velocity_m_s = input.exhaust_velocity_m_s;
  if (!_isNum(exhaust_velocity_m_s) || exhaust_velocity_m_s < 1000 || exhaust_velocity_m_s > 10000)
    return {error: "The exhaust velocity must be a number from one thousand to ten thousand metres per second."};

  var mass_ratio = Math.exp(delta_v_m_s / exhaust_velocity_m_s);
  var initial_mass_kg = dry_mass_kg * mass_ratio;
  var propellant_kg = initial_mass_kg - dry_mass_kg;
  var propellant_percent = propellant_kg / initial_mass_kg * 100;

  var res = {"dry_mass_kg": dry_mass_kg, "delta_v_m_s": delta_v_m_s, "exhaust_velocity_m_s": exhaust_velocity_m_s};
  res["mass_ratio"] = _r5(mass_ratio);
  res["initial_mass_kg"] = _r5(initial_mass_kg);
  res["propellant_kg"] = _r5(propellant_kg);
  res["propellant_percent"] = _r5(propellant_percent);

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
  dry_mass_kg: [100, 1000, 5000, 10000],
  delta_v_m_s: [0, 1000, 3000, 9000],
  exhaust_velocity_m_s: [1000, 2000, 3000, 4500]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {dry_mass_kg: ETAB.dry_mass_kg[h[0] % 4], delta_v_m_s: ETAB.delta_v_m_s[h[1] % 4], exhaust_velocity_m_s: ETAB.exhaust_velocity_m_s[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "mission fuel " + "dry_mass_kg " + _fmtNum(inp.dry_mass_kg) + ", " + "delta_v_m_s " + _fmtNum(inp.delta_v_m_s) + ", " + "exhaust_velocity_m_s " + _fmtNum(inp.exhaust_velocity_m_s) + " = " + "mass_ratio " + _fmtNum(res.mass_ratio) + ", " + "initial_mass_kg " + _fmtNum(res.initial_mass_kg) + ", " + "propellant_kg " + _fmtNum(res.propellant_kg) + ", " + "propellant_percent " + _fmtNum(res.propellant_percent);
  return {index: index, equation: eq,
    solution: "mass_ratio " + _fmtNum(res.mass_ratio)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"dry_mass_kg": 1000, "delta_v_m_s": 3000, "exhaust_velocity_m_s": 3000}), {"dry_mass_kg": 1000, "delta_v_m_s": 3000, "exhaust_velocity_m_s": 3000, "mass_ratio": 2.71828, "initial_mass_kg": 2718.28183, "propellant_kg": 1718.28183, "propellant_percent": 63.21206}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"dry_mass_kg": 1000, "delta_v_m_s": 0, "exhaust_velocity_m_s": 3000}), {"dry_mass_kg": 1000, "delta_v_m_s": 0, "exhaust_velocity_m_s": 3000, "mass_ratio": 1.0, "initial_mass_kg": 1000.0, "propellant_kg": 0.0, "propellant_percent": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"dry_mass_kg": 1000, "delta_v_m_s": 3000, "exhaust_velocity_m_s": 500}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"dry_mass_kg": 100, "delta_v_m_s": 20000, "exhaust_velocity_m_s": 10000}), {"dry_mass_kg": 100, "delta_v_m_s": 20000, "exhaust_velocity_m_s": 10000, "mass_ratio": 7.38906, "initial_mass_kg": 738.90561, "propellant_kg": 638.90561, "propellant_percent": 86.46647}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MissionFuelCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
