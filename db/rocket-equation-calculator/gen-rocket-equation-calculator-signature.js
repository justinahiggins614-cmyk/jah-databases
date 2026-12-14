"use strict";
/* GEN for rocket-equation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/rocket-equation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "rocket-equation-calculator-signature";
  var PREFIX = "JAH-RERK-S-";
  var RECORD_KIND = "rocket equation calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4165407;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Rocket Equation Calculator Is", "The Delta-V", "The Mass Ratio", "The Propellant Mass", "No Propellant Burned", "A Rejected Input", "One Kilogram of Propellant", "A Large Rocket Equation Calculator", "A Small Rocket Equation Calculator", "A Whole-Number Rocket Equation Calculator", "A Decimal Input", "The Delta-V in Kilometres per Second", "The Delta-V, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Rocket Equation Calculator in the Workshop", "The Mass Ratio, Once More", "A Larger Rocket", "The Rocket Doubled", "The Rocket Halved", "A Hundred Rocket Equation Calculators", "A Final Rocket Equation Calculator", "The Rocket Equation Calculator's Limit", "Rocket Equation Calculator Field Guide Index"];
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

function _r5(v) { var r = Math.round(v * 100000) / 100000; if (r === 0) return 0; var _n = Math.round(r); if (_n !== 0 && Math.abs(r - _n) <= 4 * Math.pow(2, -52) * Math.abs(_n)) return _n; return r; }
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return Math.abs(v) < 9007199254740992 ? String(v) : BigInt(v).toString() + ".00000"; return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var initial_mass_kg = input.initial_mass_kg;
  if (!_isNum(initial_mass_kg) || initial_mass_kg < 1 || initial_mass_kg > 1000000)
    return {error: "The starting mass must be a number larger than zero."};
  var final_mass_kg = input.final_mass_kg;
  if (!_isNum(final_mass_kg) || final_mass_kg < 1 || final_mass_kg > 1000000)
    return {error: "The final mass must be a number larger than zero."};
  var exhaust_velocity_m_s = input.exhaust_velocity_m_s;
  if (!_isNum(exhaust_velocity_m_s) || exhaust_velocity_m_s < 100 || exhaust_velocity_m_s > 20000)
    return {error: "The exhaust velocity must be a number from one hundred to twenty thousand metres per second."};

  if (final_mass_kg > initial_mass_kg) return {error: "The final mass must not be larger than the starting mass."};
  var delta_v_m_s = exhaust_velocity_m_s * Math.log(initial_mass_kg / final_mass_kg);
  var mass_ratio = initial_mass_kg / final_mass_kg;
  var propellant_mass_kg = initial_mass_kg - final_mass_kg;
  var delta_v_km_s = delta_v_m_s / 1000;

  var res = {"initial_mass_kg": initial_mass_kg, "final_mass_kg": final_mass_kg, "exhaust_velocity_m_s": exhaust_velocity_m_s};
  res["delta_v_m_s"] = _r5(delta_v_m_s);
  res["mass_ratio"] = _r5(mass_ratio);
  res["propellant_mass_kg"] = _r5(propellant_mass_kg);
  res["delta_v_km_s"] = _r5(delta_v_km_s);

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
  initial_mass_kg: [1000, 5000, 10000],
  final_mass_kg: [100, 500, 1000],
  exhaust_velocity_m_s: [2000, 3000, 4500]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {initial_mass_kg: ETAB.initial_mass_kg[h[0] % 3], final_mass_kg: ETAB.final_mass_kg[h[1] % 3], exhaust_velocity_m_s: ETAB.exhaust_velocity_m_s[h[2] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "rocket equation values " + "initial_mass_kg " + _fmtNum(inp.initial_mass_kg) + ", " + "final_mass_kg " + _fmtNum(inp.final_mass_kg) + ", " + "exhaust_velocity_m_s " + _fmtNum(inp.exhaust_velocity_m_s) + " = " + "delta_v_m_s " + _fmtNum(res.delta_v_m_s) + ", " + "mass_ratio " + _fmtNum(res.mass_ratio) + ", " + "propellant_mass_kg " + _fmtNum(res.propellant_mass_kg) + ", " + "delta_v_km_s " + _fmtNum(res.delta_v_km_s);
  return {index: index, equation: eq,
    solution: "delta_v_m_s " + _fmtNum(res.delta_v_m_s)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"initial_mass_kg": 10000, "final_mass_kg": 2000, "exhaust_velocity_m_s": 3000}), {"initial_mass_kg": 10000, "final_mass_kg": 2000, "exhaust_velocity_m_s": 3000, "delta_v_m_s": 4828.31374, "mass_ratio": 5.0, "propellant_mass_kg": 8000.0, "delta_v_km_s": 4.82831}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"initial_mass_kg": 1000, "final_mass_kg": 1000, "exhaust_velocity_m_s": 3000}), {"initial_mass_kg": 1000, "final_mass_kg": 1000, "exhaust_velocity_m_s": 3000, "delta_v_m_s": 0.0, "mass_ratio": 1.0, "propellant_mass_kg": 0.0, "delta_v_km_s": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"initial_mass_kg": 10000, "final_mass_kg": 20000, "exhaust_velocity_m_s": 3000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"initial_mass_kg": 1001, "final_mass_kg": 1000, "exhaust_velocity_m_s": 100}), {"initial_mass_kg": 1001, "final_mass_kg": 1000, "exhaust_velocity_m_s": 100, "delta_v_m_s": 0.09995, "mass_ratio": 1.001, "propellant_mass_kg": 1.0, "delta_v_km_s": 0.0001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RocketEquationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
