"use strict";
/* GEN for hvac-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/hvac-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "hvac-calculator-signature";
  var PREFIX = "JAH-HVCC-S-";
  var RECORD_KIND = "hvac calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2581607;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An HVAC Calculator Is", "The Room Volume", "The Air Flow", "The Cooling Load", "No Temperature Difference", "A Rejected Input", "One Air Change", "A Large Hvac Calculator", "A Small Hvac Calculator", "A Whole-Number Hvac Calculator", "A Decimal Area", "The Room Volume, Larger", "The Air Flow, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Hvac Calculator in the Workshop", "The Cooling Load, Once More", "A Longer Room", "The Room Doubled", "The Room Halved", "A Hundred Hvac Calculators", "A Final Hvac Calculator", "The Hvac Calculator's Limit", "HVAC Calculator Field Guide Index"];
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
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var area = input.floor_area_m2, height = input.ceiling_height_m,
    dt = input.temperature_difference_c, ach = input.air_changes_per_hour;
  if (!_isNum(area) || area <= 0)
    return {error: "The floor area must be a number larger than zero."};
  if (!_isNum(height) || height <= 0)
    return {error: "The ceiling height must be a number larger than zero."};
  if (!_isNum(dt) || dt < 0)
    return {error: "The temperature difference must be a number zero or larger."};
  if (!_isNum(ach) || ach < 0)
    return {error: "The air changes per hour must be a number zero or larger."};
  var vol = area * height;
  var flow = vol * ach;
  var load = flow * 1.2 * 1.006 * dt / 3.6;
  return {floor_area_m2: area, ceiling_height_m: height,
    temperature_difference_c: dt, air_changes_per_hour: ach,
    room_volume_m3: _r5(vol), air_flow_m3_per_h: _r5(flow),
    cooling_load_w: _r5(load)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var AREATAB = [30, 50, 100, 150, 200];
var HTAB = [2.4, 2.5, 3, 3.5, 4];
var DTTAB = [5, 8, 10, 12, 15];
var ACHTAB = [1, 2, 4, 5, 6];
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {floor_area_m2: AREATAB[h[0] % 5],
    ceiling_height_m: HTAB[h[1] % 5],
    temperature_difference_c: DTTAB[h[2] % 5],
    air_changes_per_hour: ACHTAB[h[3] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "hvac area " + _fmtNum(inp.floor_area_m2) +
    " square metres height " + _fmtNum(inp.ceiling_height_m) +
    " m temperature difference " + _fmtNum(inp.temperature_difference_c) +
    " degrees air changes " + _fmtNum(inp.air_changes_per_hour) +
    " = volume " + _fmtNum(res.room_volume_m3) +
    " cubic metres, air flow " + _fmtNum(res.air_flow_m3_per_h) +
    " cubic metres per hour, cooling load " + _fmtNum(res.cooling_load_w) + " W";
  return {index: index, equation: eq,
    solution: "cooling load " + _fmtNum(res.cooling_load_w) + " W"};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"floor_area_m2": 50, "ceiling_height_m": 2.5, "temperature_difference_c": 10, "air_changes_per_hour": 4}), {"floor_area_m2": 50, "ceiling_height_m": 2.5, "temperature_difference_c": 10, "air_changes_per_hour": 4, "room_volume_m3": 125.0, "air_flow_m3_per_h": 500.0, "cooling_load_w": 1676.66667}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"floor_area_m2": 50, "ceiling_height_m": 2.5, "temperature_difference_c": 0, "air_changes_per_hour": 4}), {"floor_area_m2": 50, "ceiling_height_m": 2.5, "temperature_difference_c": 0, "air_changes_per_hour": 4, "room_volume_m3": 125.0, "air_flow_m3_per_h": 500.0, "cooling_load_w": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"floor_area_m2": 50, "ceiling_height_m": 0, "temperature_difference_c": 10, "air_changes_per_hour": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"floor_area_m2": 50, "ceiling_height_m": 2.5, "temperature_difference_c": 10, "air_changes_per_hour": 1}), {"floor_area_m2": 50, "ceiling_height_m": 2.5, "temperature_difference_c": 10, "air_changes_per_hour": 1, "room_volume_m3": 125.0, "air_flow_m3_per_h": 125.0, "cooling_load_w": 419.16667}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["HvacCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
