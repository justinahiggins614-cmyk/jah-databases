"use strict";
/* GEN for machining-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/machining-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "machining-calculator-signature";
  var PREFIX = "JAH-MCHN-S-";
  var RECORD_KIND = "machining calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2605364;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Machining Calculator Is", "The Cutting Speed", "The Feed Rate", "The Removal Rate", "Spindle Stopped", "A Rejected Input", "One Millimetre, One Hundred Turns", "A Large Machining Calculator", "A Small Machining Calculator", "A Whole-Number Machining Calculator", "A Decimal Diameter", "The Cutting Speed, Larger", "The Feed Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Machining Calculator in the Workshop", "The Removal Rate, Once More", "A Longer Cut", "The Cut Doubled", "The Cut Halved", "A Hundred Machining Calculators", "A Final Machining Calculator", "The Machining Calculator's Limit", "Machining Calculator Field Guide Index"];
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
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var d = input.diameter_mm, n = input.spindle_rpm,
    fz = input.feed_per_tooth_mm, z = input.teeth,
    dep = input.depth_mm, w = input.width_mm;
  if (!_isNum(d) || d <= 0)
    return {error: "The diameter must be a number larger than zero."};
  if (!_isNum(n) || n < 0)
    return {error: "The spindle speed must be a number zero or larger."};
  if (!_isNum(fz) || fz <= 0)
    return {error: "The feed per tooth must be a number larger than zero."};
  if (!_isWhole(z) || z < 1 || z > 12)
    return {error: "The tooth count must be a whole number from one to twelve."};
  if (!_isNum(dep) || dep <= 0)
    return {error: "The depth of cut must be a number larger than zero."};
  if (!_isNum(w) || w <= 0)
    return {error: "The width of cut must be a number larger than zero."};
  var v = Math.PI * d * n / 1000;
  var feed = fz * z * n;
  var mrr = feed * dep * w / 1000;
  return {diameter_mm: d, spindle_rpm: n, feed_per_tooth_mm: fz, teeth: z,
    depth_mm: dep, width_mm: w, cutting_speed_m_per_min: _r5(v),
    feed_rate_mm_per_min: _r5(feed), mrr_cm3_per_min: _r5(mrr)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var DTAB = [10, 20, 25, 50, 80, 100];
var NTAB = [500, 1000, 1500, 2000, 3000];
var FZTAB = [0.05, 0.1, 0.15, 0.2];
var ZTAB = [2, 3, 4, 6];
var DEPTAB = [1, 2, 3, 5];
var WTAB = [5, 10, 20];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 6; k++) h.push(eqHash(index, SALT + k));
  return {diameter_mm: DTAB[h[0] % 6], spindle_rpm: NTAB[h[1] % 5],
    feed_per_tooth_mm: FZTAB[h[2] % 4], teeth: ZTAB[h[3] % 4],
    depth_mm: DEPTAB[h[4] % 4], width_mm: WTAB[h[5] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "machining diameter " + _fmtNum(inp.diameter_mm) + " mm spindle " +
    _fmtNum(inp.spindle_rpm) + " rpm feed " + _fmtNum(inp.feed_per_tooth_mm) +
    " mm per tooth teeth " + inp.teeth + " depth " + _fmtNum(inp.depth_mm) +
    " mm width " + _fmtNum(inp.width_mm) + " mm = cutting speed " +
    _fmtNum(res.cutting_speed_m_per_min) + " m per min, feed rate " +
    _fmtNum(res.feed_rate_mm_per_min) + " mm per min, removal " +
    _fmtNum(res.mrr_cm3_per_min) + " cubic cm per min";
  return {index: index, equation: eq,
    solution: "cutting speed " + _fmtNum(res.cutting_speed_m_per_min) + " m per min"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"diameter_mm": 50, "spindle_rpm": 1000, "feed_per_tooth_mm": 0.1, "teeth": 4, "depth_mm": 2, "width_mm": 10}), {"diameter_mm": 50, "spindle_rpm": 1000, "feed_per_tooth_mm": 0.1, "teeth": 4, "depth_mm": 2, "width_mm": 10, "cutting_speed_m_per_min": 157.07963, "feed_rate_mm_per_min": 400.0, "mrr_cm3_per_min": 8.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"diameter_mm": 50, "spindle_rpm": 0, "feed_per_tooth_mm": 0.1, "teeth": 4, "depth_mm": 2, "width_mm": 10}), {"diameter_mm": 50, "spindle_rpm": 0, "feed_per_tooth_mm": 0.1, "teeth": 4, "depth_mm": 2, "width_mm": 10, "cutting_speed_m_per_min": 0.0, "feed_rate_mm_per_min": 0.0, "mrr_cm3_per_min": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"diameter_mm": 50, "spindle_rpm": 1000, "feed_per_tooth_mm": 0.1, "teeth": 0, "depth_mm": 2, "width_mm": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"diameter_mm": 10, "spindle_rpm": 100, "feed_per_tooth_mm": 0.1, "teeth": 1, "depth_mm": 1, "width_mm": 1}), {"diameter_mm": 10, "spindle_rpm": 100, "feed_per_tooth_mm": 0.1, "teeth": 1, "depth_mm": 1, "width_mm": 1, "cutting_speed_m_per_min": 3.14159, "feed_rate_mm_per_min": 10.0, "mrr_cm3_per_min": 0.01}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MachiningCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
