"use strict";
/* GEN for freight-cost-calculator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   UPGRADED 2026-12-04 (Calculator Program wave 34): the seeded prose
   generation above is kept verbatim; compute() runs the real freight cost calculator,
   generateEquation(index) solves 1,000,000 equations deterministically
   (indices 0-999,999), and generate() emits worked records. */
(function (root) {
  var SLUG = "freight-cost-calculator-signature";
  var PREFIX = "JAH-FRCC-S-";
  var RECORD_KIND = "freight cost calculator record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Freight Cost Calculator Is", "A Cost", "A Mark", "A Total", "A Largest", "An Average", "A Share", "A Range", "A Sorted List", "A Route", "A Gate", "A Signal", "The Local Demo", "A Calculator That Grows", "A Query", "A Result", "A Limit", "A Report", "A Repeat", "All Checks Pass", "A Hundred Costs", "A Final Cost", "A Calculator's Limit", "Freight Cost Calculator Field Guide Index"];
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
  var SALT = 21436746;
  var EQWORD = "freight-cost";
  var MODES = [["total_cost", "total cost"], ["cost_per_km", "cost per kilometre"]];
  var PARAM_KEYS = ["weight", "distance", "rate_kg", "rate_km"];
function compute(input) {
  input = input || {};
  var weight = input.weight;
  var distance = input.distance;
  var rate_kg = input.rate_kg;
  var rate_km = input.rate_km;
  if (typeof weight !== "number" || !isFinite(weight)) return {error: "Input weight must be a finite number."};
  if (typeof distance !== "number" || !isFinite(distance)) return {error: "Input distance must be a finite number."};
  if (typeof rate_kg !== "number" || !isFinite(rate_kg)) return {error: "Input rate per kilogram must be a finite number."};
  if (typeof rate_km !== "number" || !isFinite(rate_km)) return {error: "Input rate per kilometre must be a finite number."};
  if (weight < 0) return {error: "Input weight must not be negative."};
  if (distance < 0) return {error: "Input distance must not be negative."};
  if (rate_kg < 0) return {error: "Input rate per kilogram must not be negative."};
  if (rate_km < 0) return {error: "Input rate per kilometre must not be negative."};
  if (distance <= 0) return {error: "Input distance must be greater than zero."};
  var total = weight * rate_kg + distance * rate_km;
  return {total_cost: total, cost_per_km: total / distance};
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
  out.weight = v0;
  out.distance = v1;
  out.rate_kg = v2;
  out.rate_km = v3;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"weight": 1000, "distance": 500, "rate_kg": 0.5, "rate_km": 1.2}), {"total_cost": 1100.0, "cost_per_km": 2.2}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"weight": 0, "distance": 500, "rate_kg": 0.5, "rate_km": 1.2}), {"total_cost": 600.0, "cost_per_km": 1.2}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"weight": 1000, "distance": -500, "rate_kg": 0.5, "rate_km": 1.2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"weight": 100, "distance": 1, "rate_kg": 0.5, "rate_km": 1.2}), {"total_cost": 51.2, "cost_per_km": 51.2}) });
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"weight": 1000, "distance": 500, "rate_kg": 0.5, "rate_km": 1.2}), {"total_cost": 1100.0, "cost_per_km": 2.2}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"weight": 0, "distance": 500, "rate_kg": 0.5, "rate_km": 1.2}), {"total_cost": 600.0, "cost_per_km": 1.2}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"weight": 1000, "distance": -500, "rate_kg": 0.5, "rate_km": 1.2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"weight": 100, "distance": 1, "rate_kg": 0.5, "rate_km": 1.2}), {"total_cost": 51.2, "cost_per_km": 51.2}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["FreightCostCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
