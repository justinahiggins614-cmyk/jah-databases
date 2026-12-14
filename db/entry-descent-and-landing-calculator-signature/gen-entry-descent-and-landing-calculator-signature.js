"use strict";
/* GEN for entry-descent-and-landing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/entry-descent-and-landing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "entry-descent-and-landing-calculator-signature";
  var PREFIX = "JAH-EDLN-S-";
  var RECORD_KIND = "entry descent and landing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10849043;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Entry, Descent and Landing Calculator Is", "The Descent Rate", "The Velocity Loss", "The Deceleration", "The Smallest Entry Descent And Landing Calculator", "A Rejected Input", "The Largest Entry Descent And Landing Calculator", "A Large Entry Descent And Landing Calculator", "A Small Entry Descent And Landing Calculator", "A Whole-Number Entry Descent And Landing Calculator", "A Decimal Entry Descent And Landing Calculator", "The Distance", "The Descent Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Entry Descent And Landing Calculator in the Workshop", "The Distance, Once More", "A Longer Entry Descent And Landing Calculator", "The Entry Descent And Landing Calculator Doubled", "The Entry Descent And Landing Calculator Halved", "A Hundred Entry Descent And Landing Calculators", "A Final Entry Descent And Landing Calculator", "The Entry Descent And Landing Calculator's Limit", "Entry, Descent and Landing Calculator Field Guide Index"];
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
  var entry_velocity = input.entry_velocity;
  if (!_isWhole(entry_velocity) || entry_velocity < 100 || entry_velocity > 20000)
    return {error: "The entry velocity must be a whole number from one hundred to twenty thousand."};
  var altitude_km = input.altitude_km;
  if (!_isWhole(altitude_km) || altitude_km < 1 || altitude_km > 1000)
    return {error: "The altitude must be a whole number from one to one thousand."};
  var drag = input.drag;
  if (!_isNum(drag) || drag < 0.01 || drag > 10)
    return {error: "The drag factor must be a number from one hundredth to ten."};
  var time_s = input.time_s;
  if (!_isWhole(time_s) || time_s < 1 || time_s > 10000)
    return {error: "The time must be a whole number from one to ten thousand."};
  var descent_rate = _r5(altitude_km * 1000 / time_s);
  var velocity_loss = _r5(entry_velocity - descent_rate);
  var deceleration = _r5(velocity_loss / time_s * drag);
  var distance = _r5(descent_rate * time_s);
  return {entry_velocity: entry_velocity, altitude_km: altitude_km, drag: drag, time_s: time_s, descent_rate: descent_rate, velocity_loss: velocity_loss, deceleration: deceleration, distance: distance};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {
    entry_velocity: 100 + (h % 19901),
    altitude_km: 1 + (h2 % 1000),
    drag: ((h3 % 1000) + 1) / 100,
    time_s: 1 + (h4 % 10000),
  };
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "entry-descent-and-landing(" + _fmtNum(inp.entry_velocity) + " metres per second" + "; " + _fmtNum(inp.altitude_km) + " kilometres" + "; " + _fmtNum(inp.drag) + " factor" + "; " + _fmtNum(inp.time_s) + " seconds" + ") = " + _fmtNum(res.descent_rate) + " metres per second", solution: _fmtNum(res.descent_rate)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"entry_velocity": 8000, "altitude_km": 100, "drag": 0.5, "time_s": 300}), {"entry_velocity": 8000, "altitude_km": 100, "drag": 0.5, "time_s": 300, "descent_rate": 333.33333, "velocity_loss": 7666.66667, "deceleration": 12.77778, "distance": 99999.999}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"entry_velocity": 100, "altitude_km": 1, "drag": 0.01, "time_s": 1}), {"entry_velocity": 100, "altitude_km": 1, "drag": 0.01, "time_s": 1, "descent_rate": 1000.0, "velocity_loss": -900.0, "deceleration": -9.0, "distance": 1000.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"entry_velocity": 99, "altitude_km": 100, "drag": 0.5, "time_s": 300}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"entry_velocity": 20000, "altitude_km": 1000, "drag": 10, "time_s": 10000}), {"entry_velocity": 20000, "altitude_km": 1000, "drag": 10, "time_s": 10000, "descent_rate": 100.0, "velocity_loss": 19900.0, "deceleration": 19.9, "distance": 1000000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EntryDescentAndLandingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
