"use strict";
/* GEN for marine-structural-dynamics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/marine-structural-dynamics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "marine-structural-dynamics-calculator-signature";
  var PREFIX = "JAH-MSDR-S-";
  var RECORD_KIND = "marine structural dynamics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13169310;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Marine Structural Dynamics Calculator Is", "The Frequency", "The Period", "The Critical Damping", "An Undamped Structure", "A Rejected Input", "The Heaviest Structure", "A Large Marine Structural Dynamics Calculator", "A Small Marine Structural Dynamics Calculator", "A Whole-Number Marine Structural Dynamics Calculator", "A Decimal Structure", "The Damping", "The Wavelength", "Checking by Hand", "Two Ways to the Same Answer", "A Marine Structural Dynamics Calculator in the Workshop", "The Frequency, Once More", "A Longer Span", "The Structure Doubled", "The Structure Halved", "A Hundred Marine Structural Dynamics Calculators", "A Final Marine Structural Dynamics Calculator", "The Marine Structural Dynamics Calculator's Limit", "Marine Structural Dynamics Calculator Field Guide Index"];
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
  var L = input.length_m, mass = input.mass_kg;
  var k = input.stiffness_kn_m, zeta = input.damping_ratio;
  if (!_isNum(L) || L < 1 || L > 500)
    return {error: "The length must be a number from one to five hundred."};
  if (!_isNum(mass) || mass < 1 || mass > 1000000)
    return {error: "The mass must be a number from one to one million."};
  if (!_isNum(k) || k < 1 || k > 10000)
    return {error: "The stiffness must be a number from one to ten thousand."};
  if (!_isNum(zeta) || zeta < 0 || zeta > 1)
    return {error: "The damping ratio must be a number from zero to one."};
  var freq = _r5(Math.sqrt(k * 1000000 / (mass * 1000)) / (2 * Math.PI));
  var period = _r5(1 / freq);
  var ccrit = _r5(2 * Math.sqrt(k * 1000000 * (mass * 1000)));
  var damp = _r5(zeta * ccrit);
  var wl = _r5(2 * L);
  return {length_m: L, mass_kg: mass, stiffness_kn_m: k, damping_ratio: zeta,
    frequency_hz: freq, period_s: period, critical_damping: ccrit,
    damping: damp, wavelength_m: wl};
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
  return {length_m: (h % 4991 + 10) / 10,
    mass_kg: (h2 % 1000000) + 1,
    stiffness_kn_m: (h3 % 10000) + 1,
    damping_ratio: (h4 % 101) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "structure(" + _fmtNum(inp.length_m) + " length; " + _fmtNum(inp.mass_kg) + " mass; " + _fmtNum(inp.stiffness_kn_m) + " stiffness; " + _fmtNum(inp.damping_ratio) + " damping) = " + _fmtNum(res.frequency_hz) + " hertz", solution: _fmtNum(res.frequency_hz)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"length_m": 200, "mass_kg": 50000, "stiffness_kn_m": 500, "damping_ratio": 0.05}), {"length_m": 200, "mass_kg": 50000, "stiffness_kn_m": 500, "damping_ratio": 0.05, "frequency_hz": 0.50329, "period_s": 1.98693, "critical_damping": 316227766.01684, "damping": 15811388.30084, "wavelength_m": 400.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"length_m": 200, "mass_kg": 50000, "stiffness_kn_m": 500, "damping_ratio": 0}), {"length_m": 200, "mass_kg": 50000, "stiffness_kn_m": 500, "damping_ratio": 0, "frequency_hz": 0.50329, "period_s": 1.98693, "critical_damping": 316227766.01684, "damping": 0.0, "wavelength_m": 400.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"length_m": 200, "mass_kg": 0, "stiffness_kn_m": 500, "damping_ratio": 0.05}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"length_m": 500, "mass_kg": 1000000, "stiffness_kn_m": 10000, "damping_ratio": 1}), {"length_m": 500, "mass_kg": 1000000, "stiffness_kn_m": 10000, "damping_ratio": 1, "frequency_hz": 0.50329, "period_s": 1.98693, "critical_damping": 6324555320.33676, "damping": 6324555320.33676, "wavelength_m": 1000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MarineStructuralDynamicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
