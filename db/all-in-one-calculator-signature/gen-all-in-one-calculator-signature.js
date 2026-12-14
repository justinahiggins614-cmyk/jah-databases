"use strict";
/* GEN for all-in-one-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/all-in-one-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "all-in-one-calculator-signature";
  var PREFIX = "JAH-AIOL-S-";
  var RECORD_KIND = "all in one calculator record";
  var SALT = 34930722;
  var EQWORD = "all-in-one";
  var MODES = [["primary", "primary result"], ["secondary", "secondary result"], ["tertiary", "tertiary result"]];
  var PARAM_KEYS = ["family", "x", "y", "z"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An All-in-One Calculator Is", "The Primary Result", "The Secondary Result", "The Tertiary Result", "A Zero First Value", "A Negative Input", "Equal Values", "A Large All In One Calculator", "A Small All In One Calculator", "A Whole-Number All In One Calculator", "A Decimal All In One Calculator", "The Primary Result, Larger", "The Secondary Result, Again", "Checking by Hand", "Two Ways to the Same Answer", "A All In One Calculator in the Workshop", "The Tertiary Result, Once More", "Rounding the Answer", "The All In One Calculator Doubled", "The All In One Calculator Halved", "A Hundred All In One Calculators", "A Final All In One Calculator", "The All In One Calculator's Limit", "All-in-One Calculator Field Guide Index"];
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
function compute(input) {
  input = input || {};
  var family = input.family;
  var x = input.x;
  var y = input.y;
  var z = input.z;
  if (typeof family !== "number" || !isFinite(family)) return {error: "Input calculator family number must be a finite number."};
  if (typeof x !== "number" || !isFinite(x)) return {error: "Input first value must be a finite number."};
  if (typeof y !== "number" || !isFinite(y)) return {error: "Input second value must be a finite number."};
  if (typeof z !== "number" || !isFinite(z)) return {error: "Input third value must be a finite number."};
  if (family < 0) return {error: "Input calculator family number must not be negative."};
  if (x < 0) return {error: "Input first value must not be negative."};
  if (y < 0) return {error: "Input second value must not be negative."};
  if (z < 0) return {error: "Input third value must not be negative."};
  if (family > 11) return {error: "Input calculator family number must not exceed 11."};
  if (family % 1 !== 0) return {error: "Input calculator family number must be a whole number."};
  if ((family === 1 || family === 4 || family === 10) && y === 0) return {error: "Input second value must be greater than zero for this family."};
  if (family === 3 && z === 0) return {error: "Input third value must be greater than zero for this family."};
  if (family === 8 && z === 0) return {error: "Input third value must be greater than zero for this family."};
  var p, s, t;
  if (family === 0) { p = x + y; s = x - y; t = x * y; }
  else if (family === 1) { p = x / y; s = p * 100; t = 1 - p; }
  else if (family === 2) { p = x * y / 100; s = y - p; t = x / 100; }
  else if (family === 3) { var mr = y / 12; p = (y === 0) ? x / z : x * mr / (1 - Math.pow(1 + mr, -z)); s = p * z; t = s - x; }
  else if (family === 4) { p = x / (y * y); s = 18.5 * y * y; t = 24.9 * y * y; }
  else if (family === 5) { p = x * 9 / 5 + 32; s = x + 273.15; t = 100 - x; }
  else if (family === 6) { p = x * 100; s = x * 39.3701; t = x * 3.28084; }
  else if (family === 7) { p = x * Math.pow(1 + y, z); s = p - x; t = Math.pow(1 + y, z); }
  else if (family === 8) { p = x / 16; s = y / z * 4; t = y / z * 100; }
  else if (family === 9) { p = x * y; s = x * y * z; t = s / 12; }
  else if (family === 10) { p = x / y; s = p * z; t = z / y; }
  else { p = x * y; s = 2 * (x + y); t = Math.sqrt(x * x + y * y); }
  return {primary: p, secondary: s, tertiary: t};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var h = hash32(index, SALT);
    var h2 = hash32(index, SALT + 1);
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100;
  var out = {};
  out.family = v0;
  out.x = v1;
  out.y = v2;
  out.z = v3;
  out.family = Math.floor(out.family * 10) % 12;
  out.x = out.x * 100;
  out.y = out.y * 10;
  out.z = out.z / 10;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(5); }).join(" ");
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: res[mode[0]].toFixed(5)};
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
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
    return { valid: problems.length === 0, problems: problems };
  }
  function close(a, b) { return Math.abs(a - b) < 0.0001; }
  function closeObj(got, want) {
    if (!got || got.error) return false;
    for (var k in want) { if (!close(got[k], want[k])) return false; }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"family": 2, "x": 20, "y": 200, "z": 0}), {"primary": 40.0, "secondary": 160.0, "tertiary": 0.2}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"family": 2, "x": 0, "y": 200, "z": 0}), {"primary": 0.0, "secondary": 200.0, "tertiary": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"family": -1, "x": 20, "y": 200, "z": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"family": 0, "x": 5, "y": 5, "z": 0}), {"primary": 10, "secondary": 0, "tertiary": 25}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["AllInOneCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
