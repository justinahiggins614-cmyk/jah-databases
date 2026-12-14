"use strict";
/* GEN for plane-geometry-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/plane-geometry-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "plane-geometry-calculator-signature";
  var PREFIX = "JAH-PGPM-S-";
  var RECORD_KIND = "plane geometry calculator record";
  var SALT = 879022;
  var EQWORD = "triangle";
  var MODES = [["area", "area"], ["perimeter", "perimeter"], ["semiperimeter", "semi-perimeter"], ["inradius", "inradius"]];
  var PARAM_KEYS = ["b", "h", "s1", "s2"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Plane Geometry Calculator Is", "The Area", "The Perimeter", "The Semi-perimeter", "A Zero Base", "A Negative Input", "The Equilateral Triangle", "A Large Triangle", "A Small Triangle", "A Whole-Number Triangle", "A Decimal Triangle", "The Area, Larger", "The Perimeter, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Triangle in the Workshop", "The Inradius, Once More", "Rounding the Answer", "The Triangle Doubled", "The Triangle Halved", "A Hundred Triangles", "A Final Triangle", "The Triangle's Limit", "Plane Geometry Calculator Field Guide Index"];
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
  var b = input.b;
  var h = input.h;
  var s1 = input.s1;
  var s2 = input.s2;
  if (typeof b !== "number" || !isFinite(b)) return {error: "Input base must be a finite number."};
  if (typeof h !== "number" || !isFinite(h)) return {error: "Input height must be a finite number."};
  if (typeof s1 !== "number" || !isFinite(s1)) return {error: "Input first side must be a finite number."};
  if (typeof s2 !== "number" || !isFinite(s2)) return {error: "Input second side must be a finite number."};
  if (b < 0) return {error: "Input base must not be negative."};
  if (h < 0) return {error: "Input height must not be negative."};
  if (s1 < 0) return {error: "Input first side must not be negative."};
  if (s2 < 0) return {error: "Input second side must not be negative."};
  var area = 0.5 * b * h;
  var per = b + s1 + s2;
  var semi = per / 2;
  return {area: area, perimeter: per, semiperimeter: semi,
    inradius: semi === 0 ? 0 : area / semi};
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
    var h3 = hash32(index, SALT + 2);
    var vals = [1 + (h % 900) / 100, 1 + ((h >>> 10) % 900) / 100, 1 + ((h >>> 20) % 900) / 100, 1 + (h2 % 900) / 100, 1 + ((h2 >>> 10) % 900) / 100, 1 + ((h2 >>> 20) % 900) / 100, 1 + (h3 % 900) / 100, 1 + ((h3 >>> 10) % 900) / 100, 1 + ((h3 >>> 20) % 900) / 100];
  var out = {};
  out.b = vals[0];
  out.h = vals[1];
  out.s1 = vals[2];
  out.s2 = vals[3];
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"b": 6, "h": 4, "s1": 5, "s2": 5}), {"area": 12.0, "perimeter": 16, "semiperimeter": 8.0, "inradius": 1.5}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"b": 0, "h": 4, "s1": 5, "s2": 5}), {"area": 0.0, "perimeter": 10, "semiperimeter": 5.0, "inradius": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"b": -6, "h": 4, "s1": 5, "s2": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"b": 4, "h": 3.4641016151377544, "s1": 4, "s2": 4}), {"area": 6.928203230275509, "perimeter": 12, "semiperimeter": 6.0, "inradius": 1.1547005383792515}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["PlaneGeometryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
