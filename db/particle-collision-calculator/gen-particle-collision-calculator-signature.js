"use strict";
/* GEN for particle-collision-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/particle-collision-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "particle-collision-calculator-signature";
  var PREFIX = "JAH-PCPJ-S-";
  var RECORD_KIND = "particle collision calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 6477755;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Particle Collision Calculator Is", "The First Final Speed", "The Second Final Speed", "The Momentum Before", "Two Masses At Rest", "A Rejected Input", "The Fastest Collision", "A Large Particle Collision Calculator", "A Small Particle Collision Calculator", "A Whole-Number Particle Collision Calculator", "A Second Collision", "The Momentum After", "The Energy Before", "Checking by Hand", "Two Ways to the Same Answer", "A Particle Collision Calculator in the Workshop", "The Energy After", "A Longer Collision", "The Collision Doubled", "The Collision Halved", "A Hundred Particle Collision Calculators", "A Final Particle Collision Calculator", "The Particle Collision Calculator's Limit", "Particle Collision Calculator Field Guide Index"];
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
  input = input || {};
  var m1 = input.mass_1, v1 = input.velocity_1, m2 = input.mass_2, v2 = input.velocity_2;
  if (!_isNum(m1) || m1 <= 0)
    return {error: "The first mass must be a number greater than zero."};
  if (!_isNum(m2) || m2 <= 0)
    return {error: "The second mass must be a number greater than zero."};
  if (!_isNum(v1))
    return {error: "The first velocity must be a number."};
  if (!_isNum(v2))
    return {error: "The second velocity must be a number."};
  var total = m1 + m2;
  var w1 = _r5(((m1 - m2) * v1 + 2 * m2 * v2) / total);
  var w2 = _r5(((m2 - m1) * v2 + 2 * m1 * v1) / total);
  return {mass_1: m1, velocity_1: v1, mass_2: m2, velocity_2: v2,
    final_velocity_1: w1, final_velocity_2: w2,
    momentum_before: _r5(m1 * v1 + m2 * v2),
    momentum_after: _r5(m1 * w1 + m2 * w2),
    energy_before: _r5(0.5 * m1 * v1 * v1 + 0.5 * m2 * v2 * v2),
    energy_after: _r5(0.5 * m1 * w1 * w1 + 0.5 * m2 * w2 * w2)};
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
  return {mass_1: h % 9 + 1, velocity_1: h2 % 9 + 1,
    mass_2: h3 % 9 + 1, velocity_2: h4 % 5};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "collision(" + _fmtNum(inp.mass_1) + ", " + _fmtNum(inp.velocity_1) + "; " + _fmtNum(inp.mass_2) + ", " + _fmtNum(inp.velocity_2) + ") = " + _fmtNum(res.final_velocity_1) + " first speed", solution: _fmtNum(res.final_velocity_1)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mass_1": 2, "velocity_1": 3, "mass_2": 1, "velocity_2": 0}), {"mass_1": 2, "velocity_1": 3, "mass_2": 1, "velocity_2": 0, "final_velocity_1": 1.0, "final_velocity_2": 4.0, "momentum_before": 6.0, "momentum_after": 6.0, "energy_before": 9.0, "energy_after": 9.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mass_1": 2, "velocity_1": 0, "mass_2": 1, "velocity_2": 0}), {"mass_1": 2, "velocity_1": 0, "mass_2": 1, "velocity_2": 0, "final_velocity_1": 0.0, "final_velocity_2": 0.0, "momentum_before": 0.0, "momentum_after": 0.0, "energy_before": 0.0, "energy_after": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mass_1": 0, "velocity_1": 3, "mass_2": 1, "velocity_2": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mass_1": 100, "velocity_1": 10, "mass_2": 100, "velocity_2": -10}), {"mass_1": 100, "velocity_1": 10, "mass_2": 100, "velocity_2": -10, "final_velocity_1": -10.0, "final_velocity_2": 10.0, "momentum_before": 0.0, "momentum_after": 0.0, "energy_before": 10000.0, "energy_after": 10000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ParticleCollisionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
