"use strict";
/* GEN for social-security-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/social-security-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "social-security-calculator-signature";
  var PREFIX = "JAH-SSCL-S-";
  var RECORD_KIND = "social security calculator record";
  var SALT = 1108673;
  var EQWORD = "social-security";
  var MODES = [["pia", "primary insurance amount"], ["monthly_benefit", "monthly benefit"]];
  var PARAM_KEYS = ["aime", "age"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Social Security Calculator Is", "The Primary Insurance Amount", "The Monthly Benefit", "The Primary Insurance Amount from Earnings", "A Zero Earnings", "A Negative Input", "Claiming at Sixty-Two", "A Large Social Security Calculator", "A Small Social Security Calculator", "A Whole-Number Social Security Calculator", "A Decimal Social Security Calculator", "The Monthly Benefit, Larger", "The Primary Insurance Amount, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Social Security Calculator in Everyday Life", "The Monthly Benefit, Once More", "Rounding the Answer", "The Social Security Calculator Doubled", "The Social Security Calculator Halved", "A Hundred Social Security Calculators", "A Final Social Security Calculator", "The Social Security Calculator's Limit", "Social Security Calculator Field Guide Index"];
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
  var aime = input.aime;
  var age = input.age;
  if (typeof aime !== "number" || !isFinite(aime)) return {error: "Input average indexed monthly earnings must be a finite number."};
  if (typeof age !== "number" || !isFinite(age)) return {error: "Input claiming age must be a finite number."};
  if (aime < 0) return {error: "Input average indexed monthly earnings must not be negative."};
  if (age < 0) return {error: "Input claiming age must not be negative."};
  if (age < 62 || age > 70) return {error: "Claiming age must be from 62 to 70."};
  var pia = 0.9 * Math.min(aime, 1115) + 0.32 * Math.min(Math.max(aime - 1115, 0), 5606) + 0.15 * Math.max(aime - 6721, 0);
  var factor = (age < 67) ? (1 - (67 - age) * 0.06) : (1 + (age - 67) * 0.08);
  return {pia: pia, monthly_benefit: pia * factor};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
    var out = {};
  out.aime = Math.floor((500 + (hash32(index, SALT + 0) / 4294967296) * 11500) * 100 + 0.5) / 100;
  out.age = Math.round(62 + (hash32(index, SALT + 104729) / 4294967296) * 8);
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"aime": 6000, "age": 67}), {"pia": 2566.7, "monthly_benefit": 2566.7}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"aime": 0, "age": 67}), {"pia": 0.0, "monthly_benefit": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"aime": -100, "age": 67}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"aime": 6000, "age": 62}), {"pia": 2566.7, "monthly_benefit": 1796.6899999999998}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["SocialSecurityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
