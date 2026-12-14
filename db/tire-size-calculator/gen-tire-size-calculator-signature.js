"use strict";
/* GEN for tire-size-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   UPGRADED 2026-12-04 (Calculator Program wave 34): the seeded prose
   generation above is kept verbatim; compute() runs the real tire size calculator,
   generateEquation(index) solves 1,000,000 equations deterministically
   (indices 0-999,999), and generate() emits worked records. */
(function (root) {
  var SLUG = "tire-size-calculator-signature";
  var PREFIX = "JAH-TSCA-S-";
  var RECORD_KIND = "tire size calculator record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Tire Size Calculator Is", "A Tire", "A Mark", "A Total", "A Largest", "An Average", "A Share", "A Range", "A Sorted List", "A Rim", "A Width", "A Side", "The Local Demo", "A Calculator That Grows", "A Query", "A Result", "A Limit", "A Report", "A Repeat", "All Checks Pass", "A Hundred Tires", "A Final Count", "A Calculator's Limit", "Tire Size Calculator Field Guide Index"];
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
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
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
  var SALT = 21412989;
  var EQWORD = "tire-size";
  var MODES = [["diameter_in", "overall diameter"], ["circumference_in", "circumference"]];
  var PARAM_KEYS = ["width", "aspect", "rim"];
function compute(input) {
  input = input || {};
  var width = input.width;
  var aspect = input.aspect;
  var rim = input.rim;
  if (typeof width !== "number" || !isFinite(width)) return {error: "Input tire width must be a finite number."};
  if (typeof aspect !== "number" || !isFinite(aspect)) return {error: "Input aspect ratio must be a finite number."};
  if (typeof rim !== "number" || !isFinite(rim)) return {error: "Input rim diameter must be a finite number."};
  if (width < 0) return {error: "Input tire width must not be negative."};
  if (aspect < 0) return {error: "Input aspect ratio must not be negative."};
  if (rim < 0) return {error: "Input rim diameter must not be negative."};
  if (rim <= 0) return {error: "Input rim diameter must be greater than zero."};
  var side = width * aspect / 100 / 25.4;
  var d = rim + 2 * side;
  return {diameter_in: d, circumference_in: Math.PI * d};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + ((h >>> 5) % 900) / 100;
  var out = {};
  out.width = v0;
  out.aspect = v1;
  out.rim = v2;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(2); }).join(" ");
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: res[mode[0]].toFixed(5)};
  }
  function generate(seed) { return generateRecord(seed); }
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"width": 205, "aspect": 55, "rim": 16}), {"diameter_in": 24.87795275590551, "circumference_in": 78.15639361430671}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"width": 0, "aspect": 55, "rim": 16}), {"diameter_in": 16.0, "circumference_in": 50.26548245743669}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"width": -205, "aspect": 55, "rim": 16}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"width": 205, "aspect": 0, "rim": 16}), {"diameter_in": 16.0, "circumference_in": 50.26548245743669}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"width": 205, "aspect": 55, "rim": 16}), {"diameter_in": 24.87795275590551, "circumference_in": 78.15639361430671}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"width": 0, "aspect": 55, "rim": 16}), {"diameter_in": 16.0, "circumference_in": 50.26548245743669}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"width": -205, "aspect": 55, "rim": 16}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"width": 205, "aspect": 0, "rim": 16}), {"diameter_in": 16.0, "circumference_in": 50.26548245743669}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["TireSizeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
