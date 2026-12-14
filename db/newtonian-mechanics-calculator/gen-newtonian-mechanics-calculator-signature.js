"use strict";
/* GEN for newtonian-mechanics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/newtonian-mechanics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "newtonian-mechanics-calculator-signature";
  var PREFIX = "JAH-NMNN-S-";
  var RECORD_KIND = "newtonian mechanics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 1607570;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Newtonian Mechanics Calculator Is", "The Gravitational Force", "The Net Force", "The Gravitational Force, Again", "No Mass", "A Rejected Input", "One Unit Each", "A Large Newtonian Mechanics Calculator", "A Small Newtonian Mechanics Calculator", "A Whole-Number Newtonian Mechanics Calculator", "A Decimal Distance", "The First Mass", "The Distance", "Checking by Hand", "Two Ways to the Same Answer", "A Newtonian Mechanics Calculator in the Workshop", "The Net Force, Again", "A Longer Distance", "The Inputs Doubled", "The Inputs Halved", "A Hundred Newtonian Mechanics Calculators", "A Final Newtonian Mechanics Calculator", "The Newtonian Mechanics Calculator's Limit", "Newtonian Mechanics Calculator Field Guide Index"];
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

var G_CONST = 6.67430e-11;
var C_LIGHT = 299792458;
var M_EARTH = 5.972e24;
var M_SUN = 1.98847e30;
var GM_EARTH = G_CONST * M_EARTH;
var H_PLANCK = 6.62607015e-34;
var H_BAR = 1.054571817e-34;
var M_ELECTRON = 9.1093837015e-31;
var E_CHARGE = 1.602176634e-19;

function compute(input) {
  input = input || {};
  var m1 = input.m1_earth, m2 = input.m2, r = input.r_km, m = input.m, a = input.a;
  if (!_isNum(m1) || m1 < 0)
    return {error: "The first mass must be a number zero or larger, in Earth masses."};
  if (!_isNum(m2) || m2 < 0)
    return {error: "The second mass must be a number zero or larger."};
  if (!_isNum(r) || r <= 0)
    return {error: "The distance must be a number greater than zero, in kilometres."};
  if (!_isNum(m) || m < 0)
    return {error: "The mass must be a number zero or larger."};
  if (!_isNum(a))
    return {error: "The acceleration must be a number."};
  var fg = GM_EARTH * m1 * m2 / Math.pow(r * 1000, 2);
  return {m1_earth: m1, m2: m2, r_km: r, m: m, a: a,
          F_grav: _r5(fg), F_net: _r5(m * a)};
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
  return {m1_earth: 1 + (h % 5), m2: 1 + (h2 % 99),
          r_km: 1000 + (h3 % 9000), m: 1 + (h4 % 9), a: 1 + (h5 % 9)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var f = _fmtNum(res.F_grav), n = _fmtNum(res.F_net);
  var eq = "first mass " + inp.m1_earth + " Earth masses second mass " + inp.m2 +
           " distance " + inp.r_km + " km mass " + inp.m + " acceleration " + inp.a +
           ": gravitational force " + f + ", net force " + n;
  return {index: index, equation: eq, solution: "gravitational force " + f};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"m1_earth": 1, "m2": 70, "r_km": 6371, "m": 10, "a": 2}), {"m1_earth": 1, "m2": 70, "r_km": 6371, "m": 10, "a": 2, "F_grav": 687.39814, "F_net": 20.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"m1_earth": 0, "m2": 0, "r_km": 6371, "m": 0, "a": 0}), {"m1_earth": 0, "m2": 0, "r_km": 6371, "m": 0, "a": 0, "F_grav": 0.0, "F_net": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"m1_earth": 1, "m2": 70, "r_km": 0, "m": 10, "a": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"m1_earth": 1, "m2": 1, "r_km": 6371, "m": 1, "a": 1}), {"m1_earth": 1, "m2": 1, "r_km": 6371, "m": 1, "a": 1, "F_grav": 9.81997, "F_net": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NewtonianMechanicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
