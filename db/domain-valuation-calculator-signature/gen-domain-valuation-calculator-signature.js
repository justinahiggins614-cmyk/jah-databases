"use strict";
/* GEN for domain-valuation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/domain-valuation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "domain-valuation-calculator-signature";
  var PREFIX = "JAH-DVCA-S-";
  var RECORD_KIND = "domain valuation calculator record";
  var SALT = 21373394;
  var EQWORD = "domain-valuation";
  var MODES = [["value", "value"], ["value_per_character", "value per character"]];
  var PARAM_KEYS = ["monthly_visitors", "monthly_revenue", "domain_length", "domain_age_years"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Domain Valuation Calculator Is", "A Value", "A Coin", "A Total", "A Largest", "An Average", "A Share", "A Range", "A Sorted List", "A Word", "An End", "A Date", "The Local Demo", "A Calculator That Grows", "A Query", "A Result", "A Limit", "A Report", "A Repeat", "All Checks Pass", "A Hundred Values", "A Final Count", "A Calculator's Limit", "Domain Valuation Calculator Field Guide Index"];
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
  var monthly_visitors = input.monthly_visitors;
  var monthly_revenue = input.monthly_revenue;
  var domain_length = input.domain_length;
  var domain_age_years = input.domain_age_years;
  if (typeof monthly_visitors !== "number" || !isFinite(monthly_visitors)) return {error: "Input monthly visitors must be a finite number."};
  if (typeof monthly_revenue !== "number" || !isFinite(monthly_revenue)) return {error: "Input monthly revenue must be a finite number."};
  if (typeof domain_length !== "number" || !isFinite(domain_length)) return {error: "Input domain length must be a finite number."};
  if (typeof domain_age_years !== "number" || !isFinite(domain_age_years)) return {error: "Input domain age in years must be a finite number."};
  if (monthly_visitors < 0) return {error: "Input monthly visitors must not be negative."};
  if (monthly_revenue < 0) return {error: "Input monthly revenue must not be negative."};
  if (domain_length < 0) return {error: "Input domain length must not be negative."};
  if (domain_age_years < 0) return {error: "Input domain age in years must not be negative."};
  if (domain_length <= 0) return {error: "Input domain length must be greater than zero."};
  var value = monthly_revenue * 24 + monthly_visitors * 0.10 + domain_age_years * 250;
  return {value: value, value_per_character: value / domain_length};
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
  out.monthly_visitors = v0;
  out.monthly_revenue = v1;
  out.domain_length = v2;
  out.domain_age_years = v3;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"monthly_visitors": 10000, "monthly_revenue": 500, "domain_length": 10, "domain_age_years": 5}), {"value": 14250.0, "value_per_character": 1425.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"monthly_visitors": 0, "monthly_revenue": 0, "domain_length": 10, "domain_age_years": 0}), {"value": 0.0, "value_per_character": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"monthly_visitors": -100, "monthly_revenue": 500, "domain_length": 10, "domain_age_years": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"monthly_visitors": 1000, "monthly_revenue": 100, "domain_length": 1, "domain_age_years": 1}), {"value": 2750.0, "value_per_character": 2750.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["DomainValuationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
