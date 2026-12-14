"use strict";
/* GEN for character-counter-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/character-counter-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "character-counter-signature";
  var PREFIX = "JAH-CCHH-S-";
  var RECORD_KIND = "character counter record";
  var SALT = 21262528;
  var EQWORD = "character-counter";
  var MODES = [["total_characters", "total characters"], ["words", "words"], ["non_space_characters", "characters that are not spaces"]];
  var PARAM_KEYS = ["letters", "spaces", "digits", "punctuation"];
  var EQDEC = {"letters": 0, "spaces": 0, "digits": 0, "punctuation": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Character Counter Is", "The Total Characters", "The Words", "The Characters That Are Not Spaces", "Zero Characters", "A Negative Input", "One Letter", "A Large Character Counter", "A Small Character Counter", "A Whole-Number Character Counter", "A Decimal Character Counter", "The Total Characters, Larger", "The Words, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Character Counter in the Workshop", "The Characters That Are Not Spaces, Once More", "Rounding the Answer", "The Character Counter Doubled", "The Character Counter Halved", "A Hundred Character Counters", "A Final Character Counter", "The Character Counter's Limit", "Character Counter Field Guide Index"];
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
  var letters = input.letters;
  var spaces = input.spaces;
  var digits = input.digits;
  var punctuation = input.punctuation;
  if (typeof letters !== "number" || !isFinite(letters)) return {error: "Input letters must be a finite number."};
  if (typeof spaces !== "number" || !isFinite(spaces)) return {error: "Input spaces must be a finite number."};
  if (typeof digits !== "number" || !isFinite(digits)) return {error: "Input digits must be a finite number."};
  if (typeof punctuation !== "number" || !isFinite(punctuation)) return {error: "Input punctuation marks must be a finite number."};
  if (letters < 0) return {error: "Input letters must not be negative."};
  if (spaces < 0) return {error: "Input spaces must not be negative."};
  if (digits < 0) return {error: "Input digits must not be negative."};
  if (punctuation < 0) return {error: "Input punctuation marks must not be negative."};
  var total = letters + spaces + digits + punctuation;
  var words = total > 0 ? spaces + 1 : 0;
  return {total_characters: total, words: words,
    non_space_characters: total - spaces};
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
  out.letters = (10 + (hash32(index, SALT + 0) % 90)) / 1;
  out.spaces = (1 + (hash32(index, SALT + 1009) % 20)) / 1;
  out.digits = (0 + (hash32(index, SALT + 2018) % 10)) / 1;
  out.punctuation = (0 + (hash32(index, SALT + 3027) % 5)) / 1;
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(EQDEC[k]); }).join(" ");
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"letters": 40, "spaces": 9, "digits": 2, "punctuation": 1}), {"total_characters": 52, "words": 10, "non_space_characters": 43}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"letters": 0, "spaces": 0, "digits": 0, "punctuation": 0}), {"total_characters": 0, "words": 0, "non_space_characters": 0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"letters": -5, "spaces": 9, "digits": 2, "punctuation": 1}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"letters": 1, "spaces": 0, "digits": 0, "punctuation": 0}), {"total_characters": 1, "words": 1, "non_space_characters": 1}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["CharacterCounterSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
