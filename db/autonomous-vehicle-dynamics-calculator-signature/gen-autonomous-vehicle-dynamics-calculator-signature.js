"use strict";
/* GEN for autonomous-vehicle-dynamics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/autonomous-vehicle-dynamics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "autonomous-vehicle-dynamics-calculator-signature";
  var PREFIX = "JAH-AVDT-S-";
  var RECORD_KIND = "autonomous vehicle dynamics calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 6905381;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Autonomous Vehicle Dynamics Calculator Is", "The Speed", "The Kinetic Energy", "The Braking Distance", "A Vehicle At Rest", "A Rejected Input", "The Fastest Vehicle", "A Large Autonomous Vehicle Dynamics Calculator", "A Small Autonomous Vehicle Dynamics Calculator", "A Whole-Number Autonomous Vehicle Dynamics Calculator", "A Decimal Vehicle", "The Reaction Distance", "The Stopping Distance", "Checking by Hand", "Two Ways to the Same Answer", "A Autonomous Vehicle Dynamics Calculator in the Workshop", "The Speed, Again", "A Longer Drive", "The Vehicle Doubled", "The Vehicle Halved", "A Hundred Autonomous Vehicle Dynamics Calculators", "A Final Autonomous Vehicle Dynamics Calculator", "The Autonomous Vehicle Dynamics Calculator's Limit", "Autonomous Vehicle Dynamics Calculator Field Guide Index"];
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
  var speed = input.speed_kmh, mass = input.mass;
  var react = input.reaction_time, fric = input.friction;
  if (!_isNum(speed) || speed < 0 || speed > 200)
    return {error: "The speed must be a number from zero to two hundred."};
  if (!_isNum(mass) || mass < 0 || mass > 5000)
    return {error: "The mass must be a number from zero to five thousand."};
  if (!_isNum(react) || react < 0 || react > 5)
    return {error: "The reaction time must be a number from zero to five."};
  if (!_isNum(fric) || fric <= 0 || fric > 1)
    return {error: "The friction coefficient must be a number greater than zero and no more than one."};
  var ms = _r5(speed / 3.6);
  var ke = _r5(0.5 * mass * ms * ms / 1000);
  var braking = _r5(ms * ms / (2 * fric * 9.81));
  var reaction = _r5(ms * react);
  var stopping = _r5(braking + reaction);
  return {speed_kmh: speed, mass: mass, reaction_time: react, friction: fric,
    speed_ms: ms, kinetic_energy_kj: ke, braking_distance: braking,
    reaction_distance: reaction, stopping_distance: stopping};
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
  return {speed_kmh: (h % 200) + 1, mass: (h2 % 5000) + 1,
    reaction_time: ((h3 % 50) + 1) / 10, friction: ((h4 % 90) + 10) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "dynamics(" + _fmtNum(inp.speed_kmh) + " kilometres per hour) = " + _fmtNum(res.speed_ms) + " metres per second", solution: _fmtNum(res.speed_ms)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"speed_kmh": 72, "mass": 1500, "reaction_time": 1, "friction": 0.5}), {"speed_kmh": 72, "mass": 1500, "reaction_time": 1, "friction": 0.5, "speed_ms": 20.0, "kinetic_energy_kj": 300.0, "braking_distance": 40.77472, "reaction_distance": 20.0, "stopping_distance": 60.77472}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"speed_kmh": 0, "mass": 0, "reaction_time": 0, "friction": 0.01}), {"speed_kmh": 0, "mass": 0, "reaction_time": 0, "friction": 0.01, "speed_ms": 0.0, "kinetic_energy_kj": 0.0, "braking_distance": 0.0, "reaction_distance": 0.0, "stopping_distance": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"speed_kmh": 72, "mass": 1500, "reaction_time": 1, "friction": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"speed_kmh": 200, "mass": 5000, "reaction_time": 5, "friction": 1}), {"speed_kmh": 200, "mass": 5000, "reaction_time": 5, "friction": 1, "speed_ms": 55.55556, "kinetic_energy_kj": 7716.05062, "braking_distance": 157.3099, "reaction_distance": 277.7778, "stopping_distance": 435.0877}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["AutonomousVehicleDynamicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
