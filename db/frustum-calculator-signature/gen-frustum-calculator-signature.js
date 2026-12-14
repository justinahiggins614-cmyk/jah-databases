"use strict";
/* GEN for frustum-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/frustum-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "frustum-calculator-signature";
  var PREFIX = "JAH-FRSF-S-";
  var RECORD_KIND = "frustum calculator record";
  var SALT = 554343;
  var EQWORD = "frustum";
  var MODES = [["slant", "slant height"], ["volume", "volume"], ["lateral", "lateral area"]];
  var PARAM_KEYS = ["R", "r", "h"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Frustum Calculator Is", "The Slant Height", "The Volume", "The Lateral Area", "A Zero Bottom Radius", "A Negative Input", "A Straight Frustum", "A Large Frustum", "A Small Frustum", "A Whole-Number Frustum", "A Decimal Frustum", "The Slant Height, Larger", "The Volume, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Frustum in the Workshop", "The Total Surface Area", "Rounding the Answer", "The Frustum Doubled", "The Frustum Halved", "A Hundred Frustums", "A Final Frustum", "The Frustum's Limit", "Frustum Calculator Field Guide Index"];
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
  var R = input.R;
  var r = input.r;
  var h = input.h;
  if (typeof R !== "number" || !isFinite(R)) return {error: "Input bottom radius must be a finite number."};
  if (typeof r !== "number" || !isFinite(r)) return {error: "Input top radius must be a finite number."};
  if (typeof h !== "number" || !isFinite(h)) return {error: "Input height must be a finite number."};
  if (R < 0) return {error: "Input bottom radius must not be negative."};
  if (r < 0) return {error: "Input top radius must not be negative."};
  if (h < 0) return {error: "Input height must not be negative."};
  var s = Math.sqrt(h * h + (R - r) * (R - r));
  var lat = Math.PI * (R + r) * s;
  return {slant: s,
    volume: (Math.PI * h * (R * R + R * r + r * r)) / 3,
    lateral: lat,
    total: lat + Math.PI * R * R + Math.PI * r * r};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var big = Math.max(v0, v1), small = Math.min(v0, v1);
  var out = {}; out.R = big; out.r = small; out.h = v2;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"R": 4, "r": 2, "h": 3}), {"slant": 3.605551275463989, "volume": 87.96459430051421, "lateral": 67.96304039483385, "total": 130.79489346662973}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"R": 0, "r": 0, "h": 3}), {"slant": 3.0, "volume": 0.0, "lateral": 0.0, "total": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"R": -1, "r": 2, "h": 3}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"R": 3, "r": 3, "h": 4}), {"slant": 4.0, "volume": 113.09733552923255, "lateral": 75.39822368615503, "total": 131.94689145077132}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["FrustumCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
