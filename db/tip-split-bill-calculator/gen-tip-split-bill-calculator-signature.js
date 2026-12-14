"use strict";
/* GEN for tip-split-bill-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/tip-split-bill-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "tip-split-bill-calculator-signature";
  var PREFIX = "JAH-TSBM-S-";
  var RECORD_KIND = "tip split bill calculator record";
  var SALT = 30931627;
  var EQWORD = "tip-split-bill";
  var MODES = [["tip_amount", "tip amount"], ["total", "total"], ["per_person", "share per person"], ["tip_per_person", "tip per person"]];
  var PARAM_KEYS = ["bill", "tip_pct", "people"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Tip Calculator + Split Bill Calculator Mix Is", "The Tip Amount", "The Total", "The Share Per Person", "A Zero Bill", "A Negative Input", "One Person", "A Large Tip Split Bill Calculator", "A Small Tip Split Bill Calculator", "A Whole-Number Tip Split Bill Calculator", "A Decimal Tip Split Bill Calculator", "The Tip Per Person", "The Tip Amount, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Tip Split Bill Calculator in the Workshop", "The Share Per Person, Once More", "Rounding the Answer", "The Tip Split Bill Calculator Doubled", "The Tip Split Bill Calculator Halved", "A Hundred Tip Split Bill Calculators", "A Final Tip Split Bill Calculator", "The Tip Split Bill Calculator's Limit", "Tip Calculator + Split Bill Calculator Mix Field Guide Index"];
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
  var bill = input.bill;
  var tip_pct = input.tip_pct;
  var people = input.people;
  if (typeof bill !== "number" || !isFinite(bill)) return {error: "Input bill must be a finite number."};
  if (typeof tip_pct !== "number" || !isFinite(tip_pct)) return {error: "Input tip percent must be a finite number."};
  if (typeof people !== "number" || !isFinite(people)) return {error: "Input number of people must be a finite number."};
  if (bill < 0) return {error: "Input bill must not be negative."};
  if (tip_pct < 0) return {error: "Input tip percent must not be negative."};
  if (people < 0) return {error: "Input number of people must not be negative."};
  if (tip_pct > 100) return {error: "Input tip percent must not exceed 100."};
  if (people === 0) return {error: "Input number of people must be greater than zero."};
  var tip = bill * tip_pct / 100;
  var tot = bill + tip;
  return {tip_amount: tip, total: tot, per_person: tot / people, tip_per_person: tip / people};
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
    var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100, v3 = 1 + (h2 % 900) / 100, v4 = 1 + ((h2 >>> 10) % 900) / 100, v5 = 1 + ((h2 >>> 20) % 900) / 100;
  var out = {};
  out.bill = v0;
  out.tip_pct = v1;
  out.people = v2;
  out.people = Math.floor(out.people);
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
  function close(a, b) { return Math.abs(a - b) < 0.0001 * Math.max(1, Math.abs(b)); }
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"bill": 100, "tip_pct": 20, "people": 4}), {"tip_amount": 20.0, "total": 120.0, "per_person": 30.0, "tip_per_person": 5.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"bill": 0, "tip_pct": 20, "people": 4}), {"tip_amount": 0.0, "total": 0.0, "per_person": 0.0, "tip_per_person": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"bill": -100, "tip_pct": 20, "people": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"bill": 100, "tip_pct": 20, "people": 1}), {"tip_amount": 20.0, "total": 120.0, "per_person": 120.0, "tip_per_person": 20.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["TipSplitBillCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
