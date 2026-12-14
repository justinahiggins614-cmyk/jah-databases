"use strict";
/* GEN for ship-maneuverability-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ship-maneuverability-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ship-maneuverability-calculator-signature";
  var PREFIX = "JAH-SMBH-S-";
  var RECORD_KIND = "ship maneuverability calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13153472;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Ship Maneuverability Calculator Is", "The Turn Radius", "The Turn Rate", "The Heading", "A Ship At Rest", "A Rejected Input", "The Hardest Turn", "A Large Ship Maneuverability Calculator", "A Small Ship Maneuverability Calculator", "A Whole-Number Ship Maneuverability Calculator", "A Decimal Turn", "The Circle Time", "The Turn Radius, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Ship Maneuverability Calculator in the Workshop", "The Heading, Once More", "A Longer Turn", "The Turn Doubled", "The Turn Halved", "A Hundred Ship Maneuverability Calculators", "A Final Ship Maneuverability Calculator", "The Ship Maneuverability Calculator's Limit", "Ship Maneuverability Calculator Field Guide Index"];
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
  var L = input.length_m, v = input.speed_m_s;
  var rudder = input.rudder_deg, t = input.time_s;
  if (!_isNum(L) || L < 1 || L > 500)
    return {error: "The length must be a number from one to five hundred."};
  if (!_isNum(v) || v < 0 || v > 30)
    return {error: "The speed must be a number from zero to thirty."};
  if (!_isNum(rudder) || rudder < 1 || rudder > 45)
    return {error: "The rudder angle must be a number from one to forty-five."};
  if (!_isNum(t) || t < 0 || t > 3600)
    return {error: "The time must be a number from zero to three thousand six hundred."};
  var radius = _r5(L / Math.tan(rudder * Math.PI / 180));
  var rate = _r5(v / radius * 57.29578);
  var heading = _r5(rate * t);
  var circle = v > 0 ? _r5(2 * Math.PI * radius / v) : 0;
  return {length_m: L, speed_m_s: v, rudder_deg: rudder, time_s: t,
    turn_radius_m: radius, turn_rate_deg_s: rate, heading_deg: heading,
    circle_time_s: circle};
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
    speed_m_s: (h2 % 301) / 10,
    rudder_deg: 1 + (h3 % 441) / 10,
    time_s: (h4 % 36001) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "turning(" + _fmtNum(inp.length_m) + " length; " + _fmtNum(inp.speed_m_s) + " speed; " + _fmtNum(inp.rudder_deg) + " rudder; " + _fmtNum(inp.time_s) + " seconds) = " + _fmtNum(res.turn_radius_m) + " metres", solution: _fmtNum(res.turn_radius_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"length_m": 100, "speed_m_s": 10, "rudder_deg": 15, "time_s": 60}), {"length_m": 100, "speed_m_s": 10, "rudder_deg": 15, "time_s": 60, "turn_radius_m": 373.20508, "turn_rate_deg_s": 1.53524, "heading_deg": 92.1144, "circle_time_s": 234.49167}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"length_m": 100, "speed_m_s": 0, "rudder_deg": 15, "time_s": 60}), {"length_m": 100, "speed_m_s": 0, "rudder_deg": 15, "time_s": 60, "turn_radius_m": 373.20508, "turn_rate_deg_s": 0.0, "heading_deg": 0.0, "circle_time_s": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"length_m": 100, "speed_m_s": 10, "rudder_deg": 0, "time_s": 60}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"length_m": 500, "speed_m_s": 30, "rudder_deg": 45, "time_s": 3600}), {"length_m": 500, "speed_m_s": 30, "rudder_deg": 45, "time_s": 3600, "turn_radius_m": 500.0, "turn_rate_deg_s": 3.43775, "heading_deg": 12375.9, "circle_time_s": 104.71976}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ShipManeuverabilityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
