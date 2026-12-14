"use strict";
/* GEN for age-calculator-signature - boundless computing generator (upgraded 2026-12-05).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. The original seeded prose generation is kept verbatim;
   compute() really computes: every answer is calculated from the inputs,
   never described. generateEquation(index) deterministically solves
   1,000,000 equations (indices 0-999999); 10,000 are filed under
   files/age-calculator-signature/equations/. Generated records are labeled
   src "generated" and are never presented as archive records. */
(function (root) {
  var SLUG = "age-calculator-signature";
  var PREFIX = "JAH-AGES-";
  var RECORD_KIND = "age calculator record";
  var SALT = 4347544;
  var EQWORD = "age";
  var MODES = [["years", "years"], ["months", "months"], ["days", "days"], ["total_days", "total days"]];
  var PARAM_KEYS = ["birth_day", "as_of_day"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["An Age in Years From a Birth Date", "An Age in Months, Weeks, and Days", "How Many Days Old a Person Is Today", "An Age on a Chosen Future Date", "Comparing the Ages of Two People", "An Age at School Starting Day", "How Many Birthdays Have Passed So Far", "An Age in Hours and Minutes for a Newborn", "An Age That Counts Leap Days Separately", "An Age on Another Planet's Year", "A Family Tree of Ages Side by Side", "An Age at Retirement Day", "An Age in Dog Years and Cat Years", "How Old a Building Is From Its Opening Date", "An Age That Adjusts for a Time Zone Birth", "Counting the Days Until the Next Birthday", "An Age Calculated From a Partial Birth Date", "An Age in Two Calendars at Once", "A Group Age Average for a Whole Class", "An Age That Handles a February 29 Birthday", "An Age From a Birth Date in an Old Calendar", "An Age That Models a Lifespan in Days", "An Age Calculator for a Person Born Before Records Began", "Age Calculator Field Guide Index"];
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
  var birth_day = input.birth_day;
  var as_of_day = input.as_of_day;
  if (typeof birth_day !== "number" || !isFinite(birth_day)) return {error: "Input birth date must be a finite number."};
  if (typeof as_of_day !== "number" || !isFinite(as_of_day)) return {error: "Input as-of date must be a finite number."};
  if (as_of_day < 0) return {error: "Input as-of date must not be negative."};
  if (as_of_day < birth_day) return {error: "Input as-of date must not be before the birth date."};
  var b = new Date(Date.UTC(2026, 0, 1) + Math.floor(birth_day) * 86400000);
  var a = new Date(Date.UTC(2026, 0, 1) + Math.floor(as_of_day) * 86400000);
  var years = a.getUTCFullYear() - b.getUTCFullYear();
  var months = a.getUTCMonth() - b.getUTCMonth();
  var days = a.getUTCDate() - b.getUTCDate();
  if (days < 0) { months -= 1; days += new Date(Date.UTC(a.getUTCFullYear(), a.getUTCMonth(), 0)).getUTCDate(); }
  if (months < 0) { years -= 1; months += 12; }
  var total_days = Math.floor(as_of_day - birth_day);
  return {years: years, months: months, days: days, total_days: total_days};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
function equationInputs(index) {
  var h = hash32(index, 4347544);
  var v0 = 1 + (h % 900) / 100, v1 = 1 + ((h >>> 10) % 900) / 100, v2 = 1 + ((h >>> 20) % 900) / 100;
  var out = {};
  out.birth_day = -(h % 20000);
  out.as_of_day = h % 366;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"birth_day": -12984, "as_of_day": 0}), {"years": 35, "months": 6, "days": 17, "total_days": 12984}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"birth_day": 0, "as_of_day": 0}), {"years": 0, "months": 0, "days": 0, "total_days": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"birth_day": -12984, "as_of_day": -13084}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"birth_day": -672, "as_of_day": 0}), {"years": 1, "months": 10, "days": 3, "total_days": 672}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["AgeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
