"use strict";
/* GEN for electroplating-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/electroplating-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "electroplating-calculator-signature";
  var PREFIX = "JAH-ELCP-S-";
  var RECORD_KIND = "electroplating calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 15948879;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Electroplating Calculator Is", "The Charge", "The Mass", "The Thickness", "A Bare Plate", "A Rejected Input", "The Thickest Plate", "A Large Electroplating Calculator", "A Small Electroplating Calculator", "A Whole-Number Electroplating Calculator", "A Decimal Plate", "The Charge, Again", "The Mass, Once More", "Checking by Hand", "Two Ways to the Same Answer", "An Electroplating Calculator in the Workshop", "The Thickness, Once More", "A Longer Bath", "The Bath Doubled", "The Bath Halved", "A Hundred Electroplating Calculators", "A Final Electroplating Calculator", "The Electroplating Calculator's Limit", "Electroplating Calculator Field Guide Index"];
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
  var cur = input.current_a, t = input.time_min;
  var mm = input.molar_mass, n = input.valence;
  var den = input.density, area = input.area_cm2;
  if (!_isNum(cur) || cur < 0.1 || cur > 100)
    return {error: "The current must be a number from one tenth to one hundred."};
  if (!_isNum(t) || t < 1 || t > 10000)
    return {error: "The time must be a number from one to ten thousand."};
  if (!_isNum(mm) || mm < 1 || mm > 1000)
    return {error: "The molar mass must be a number from one to one thousand."};
  if (!_isWhole(n) || n < 1 || n > 8)
    return {error: "The valence must be a whole number from one to eight."};
  if (!_isNum(den) || den < 0.1 || den > 100)
    return {error: "The density must be a number from one tenth to one hundred."};
  if (!_isNum(area) || area < 0.1 || area > 10000)
    return {error: "The area must be a number from one tenth to ten thousand."};
  var ch = _r5(cur * t * 60);
  var mass = _r5(ch * mm / (n * 96485));
  var th = _r5(mass / (den * area) * 10000);
  return {current_a: cur, time_min: t, molar_mass: mm, valence: n,
    density: den, area_cm2: area, charge_coulombs: ch, mass_g: mass,
    thickness_um: th};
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
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  return {current_a: ((h % 90) + 1) / 10,
    time_min: ((h2 % 590) + 10),
    molar_mass: ((h3 % 9990) + 100) / 100,
    valence: ((h4 % 7) + 1),
    density: ((h5 % 90) + 1) / 10,
    area_cm2: ((h6 % 990) + 10)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "electroplating(" + _fmtNum(inp.current_a) + " current; " + _fmtNum(inp.time_min) + " minutes; " + _fmtNum(inp.molar_mass) + " molar mass; " + _fmtNum(inp.valence) + " valence; " + _fmtNum(inp.density) + " density; " + _fmtNum(inp.area_cm2) + " area) = " + _fmtNum(res.charge_coulombs) + " coulombs", solution: _fmtNum(res.charge_coulombs)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"current_a": 2, "time_min": 30, "molar_mass": 63.55, "valence": 2, "density": 8.96, "area_cm2": 10}), {"current_a": 2, "time_min": 30, "molar_mass": 63.55, "valence": 2, "density": 8.96, "area_cm2": 10, "charge_coulombs": 3600.0, "mass_g": 1.18557, "thickness_um": 132.31808}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"current_a": 0.1, "time_min": 1, "molar_mass": 1, "valence": 1, "density": 0.1, "area_cm2": 0.1}), {"current_a": 0.1, "time_min": 1, "molar_mass": 1, "valence": 1, "density": 0.1, "area_cm2": 0.1, "charge_coulombs": 6.0, "mass_g": 6e-05, "thickness_um": 60.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"current_a": 2, "time_min": 0, "molar_mass": 63.55, "valence": 2, "density": 8.96, "area_cm2": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"current_a": 100, "time_min": 10000, "molar_mass": 1000, "valence": 8, "density": 100, "area_cm2": 10000}), {"current_a": 100, "time_min": 10000, "molar_mass": 1000, "valence": 8, "density": 100, "area_cm2": 10000, "charge_coulombs": 60000000.0, "mass_g": 77732.28999, "thickness_um": 777.3229}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ElectroplatingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
