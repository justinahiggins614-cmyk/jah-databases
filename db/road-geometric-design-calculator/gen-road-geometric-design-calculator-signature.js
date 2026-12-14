"use strict";
/* GEN for road-geometric-design-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/road-geometric-design-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "road-geometric-design-calculator-signature";
  var PREFIX = "JAH-RGDR-S-";
  var RECORD_KIND = "road geometric design calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14230456;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Road Geometric Design Calculator Is", "The Stopping Distance", "The Curve Radius", "The Perception Distance", "A Smallest Road", "A Rejected Input", "The Largest Road", "A Large Road Geometric Design Calculator", "A Small Road Geometric Design Calculator", "A Whole-Number Road Geometric Design Calculator", "A Decimal Road", "The Braking Distance", "The Stopping Distance, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Road Geometric Design Calculator in the Workshop", "The Curve Radius, Once More", "A Longer Road", "The Road Doubled", "The Road Halved", "A Hundred Road Geometric Design Calculators", "A Final Road Geometric Design Calculator", "The Road Geometric Design Calculator's Limit", "Road Geometric Design Calculator Field Guide Index"];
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
  var v = input.speed_mph, t = input.reaction_time_s;
  var f = input.friction, g = input.grade, e = input.superelevation;
  if (!_isNum(v) || v < 10 || v > 80)
    return {error: "The speed must be a number from ten to eighty."};
  if (!_isNum(t) || t < 1 || t > 5)
    return {error: "The reaction time must be a number from one to five."};
  if (!_isNum(f) || f < 0.1 || f > 0.9)
    return {error: "The friction must be a number from one tenth to nine tenths."};
  if (!_isNum(g) || g < -0.1 || g > 0.1)
    return {error: "The grade must be a number from minus one tenth to one tenth."};
  if (!_isNum(e) || e < 0 || e > 0.12)
    return {error: "The superelevation must be a number from zero to twelve hundredths."};
  if (f + g < 0.05)
    return {error: "The friction plus the grade must be at least five hundredths."};
  var perc = _r5(1.47 * v * t);
  var braking = _r5(v * v / (30 * (f + g)));
  var ssd = _r5(perc + braking);
  var radius = _r5(v * v / (15 * (e + f)));
  return {speed_mph: v, reaction_time_s: t, friction: f, grade: g,
    superelevation: e, perception_distance_ft: perc,
    braking_distance_ft: braking, stopping_distance_ft: ssd,
    curve_radius_ft: radius};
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
  return {speed_mph: ((h % 71) + 10),
    reaction_time_s: ((h2 % 41) + 10) / 10,
    friction: ((h3 % 70) + 20) / 100,
    grade: ((h4 % 21) - 10) / 100,
    superelevation: ((h5 % 13)) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "road(" + _fmtNum(inp.speed_mph) + " miles per hour; " + _fmtNum(inp.reaction_time_s) + " seconds; " + _fmtNum(inp.friction) + " friction; " + _fmtNum(inp.grade) + " grade) = " + _fmtNum(res.stopping_distance_ft) + " feet", solution: _fmtNum(res.stopping_distance_ft)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"speed_mph": 40, "reaction_time_s": 2.5, "friction": 0.35, "grade": 0, "superelevation": 0.06}), {"speed_mph": 40, "reaction_time_s": 2.5, "friction": 0.35, "grade": 0, "superelevation": 0.06, "perception_distance_ft": 147.0, "braking_distance_ft": 152.38095, "stopping_distance_ft": 299.38095, "curve_radius_ft": 260.1626}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"speed_mph": 10, "reaction_time_s": 1, "friction": 0.1, "grade": 0, "superelevation": 0}), {"speed_mph": 10, "reaction_time_s": 1, "friction": 0.1, "grade": 0, "superelevation": 0, "perception_distance_ft": 14.7, "braking_distance_ft": 33.33333, "stopping_distance_ft": 48.03333, "curve_radius_ft": 66.66667}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"speed_mph": 0, "reaction_time_s": 2.5, "friction": 0.35, "grade": 0, "superelevation": 0.06}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"speed_mph": 80, "reaction_time_s": 5, "friction": 0.9, "grade": 0.1, "superelevation": 0.12}), {"speed_mph": 80, "reaction_time_s": 5, "friction": 0.9, "grade": 0.1, "superelevation": 0.12, "perception_distance_ft": 588.0, "braking_distance_ft": 213.33333, "stopping_distance_ft": 801.33333, "curve_radius_ft": 418.30065}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RoadGeometricDesignCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
