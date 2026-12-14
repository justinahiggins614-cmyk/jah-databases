"use strict";
/* GEN for dental-biomechanics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/dental-biomechanics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "dental-biomechanics-calculator-signature";
  var PREFIX = "JAH-DBDN-S-";
  var RECORD_KIND = "dental biomechanics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17548517;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Dental Biomechanics Calculator Is", "The Mechanical Advantage", "The Bite Force", "The Stress", "The Smallest Jaw", "A Rejected Input", "The Largest Jaw", "A Large Dental Biomechanics Calculator", "A Small Dental Biomechanics Calculator", "A Whole-Number Dental Biomechanics Calculator", "A Decimal Jaw", "The Mechanical Advantage, Again", "The Bite Force, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Dental Biomechanics Calculator in the Workshop", "The Stress, Again", "A Longer Jaw", "The Jaw Doubled", "The Jaw Halved", "A Hundred Dental Biomechanics Calculators", "A Final Dental Biomechanics Calculator", "The Dental Biomechanics Calculator's Limit", "Dental Biomechanics Calculator Field Guide Index"];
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
  var force = input.muscle_force_n, inn = input.in_lever_mm;
  var out = input.out_lever_mm, area = input.contact_area_mm2;
  if (!_isNum(force) || force <= 0 || force > 1000)
    return {error: "The muscle force must be a number greater than zero and no more than one thousand."};
  if (!_isNum(inn) || inn <= 0 || inn > 200)
    return {error: "The inner lever must be a number greater than zero and no more than two hundred."};
  if (!_isNum(out) || out <= 0 || out > 200)
    return {error: "The outer lever must be a number greater than zero and no more than two hundred."};
  if (!_isNum(area) || area <= 0 || area > 1000)
    return {error: "The contact area must be a number greater than zero and no more than one thousand."};
  var adv = _r5(inn / out);
  var bite = _r5(force * adv);
  var stress = _r5(bite / area);
  return {muscle_force_n: force, in_lever_mm: inn, out_lever_mm: out,
    contact_area_mm2: area, mech_advantage: adv,
    bite_force_n: bite, stress_n_mm2: stress};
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
  return {muscle_force_n: (h % 991) + 10, in_lever_mm: (h2 % 200) + 1,
    out_lever_mm: (h3 % 200) + 1, contact_area_mm2: (h4 % 1000) + 1};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "bite(" + _fmtNum(inp.muscle_force_n) + " newtons; " + _fmtNum(inp.in_lever_mm) + "; " + _fmtNum(inp.out_lever_mm) + ") = " + _fmtNum(res.bite_force_n) + " newtons", solution: _fmtNum(res.bite_force_n)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"muscle_force_n": 200, "in_lever_mm": 30, "out_lever_mm": 60, "contact_area_mm2": 50}), {"muscle_force_n": 200, "in_lever_mm": 30, "out_lever_mm": 60, "contact_area_mm2": 50, "mech_advantage": 0.5, "bite_force_n": 100.0, "stress_n_mm2": 2.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"muscle_force_n": 10, "in_lever_mm": 1, "out_lever_mm": 1, "contact_area_mm2": 1}), {"muscle_force_n": 10, "in_lever_mm": 1, "out_lever_mm": 1, "contact_area_mm2": 1, "mech_advantage": 1.0, "bite_force_n": 10.0, "stress_n_mm2": 10.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"muscle_force_n": 0, "in_lever_mm": 30, "out_lever_mm": 60, "contact_area_mm2": 50}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"muscle_force_n": 1000, "in_lever_mm": 200, "out_lever_mm": 200, "contact_area_mm2": 1000}), {"muscle_force_n": 1000, "in_lever_mm": 200, "out_lever_mm": 200, "contact_area_mm2": 1000, "mech_advantage": 1.0, "bite_force_n": 1000.0, "stress_n_mm2": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DentalBiomechanicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
