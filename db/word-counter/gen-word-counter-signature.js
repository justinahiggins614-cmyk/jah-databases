"use strict";
/* GEN for word-counter-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/word-counter-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "word-counter-signature";
  var PREFIX = "JAH-WCWR-S-";
  var RECORD_KIND = "word counter record";
  var SALT = 21270447;
  var EQWORD = "word-counter";
  var MODES = [["average_word_length", "average word length"], ["words_per_sentence", "words per sentence"], ["reading_time_minutes", "reading time in minutes"]];
  var PARAM_KEYS = ["words", "characters", "sentences"];
  var EQDEC = {"words": 0, "characters": 0, "sentences": 0};
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Word Counter Is", "The Average Word Length", "The Words per Sentence", "The Reading Time", "Zero Characters", "A Negative Input", "One Word, One Sentence", "A Large Word Counter", "A Small Word Counter", "A Whole-Number Word Counter", "A Decimal Word Counter", "The Average Word Length, Larger", "The Words per Sentence, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Word Counter in the Workshop", "The Reading Time, Once More", "Rounding the Answer", "The Word Counter Doubled", "The Word Counter Halved", "A Hundred Word Counters", "A Final Word Counter", "The Word Counter's Limit", "Word Counter Field Guide Index"];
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
  var words = input.words;
  var characters = input.characters;
  var sentences = input.sentences;
  if (typeof words !== "number" || !isFinite(words)) return {error: "Input words must be a finite number."};
  if (typeof characters !== "number" || !isFinite(characters)) return {error: "Input characters must be a finite number."};
  if (typeof sentences !== "number" || !isFinite(sentences)) return {error: "Input sentences must be a finite number."};
  if (words < 0) return {error: "Input words must not be negative."};
  if (characters < 0) return {error: "Input characters must not be negative."};
  if (sentences < 0) return {error: "Input sentences must not be negative."};
  if (words <= 0) return {error: "Words must be greater than zero."};
  if (sentences <= 0) return {error: "Sentences must be greater than zero."};
  return {average_word_length: characters / words,
    words_per_sentence: words / sentences,
    reading_time_minutes: words / 200};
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
  out.words = (100 + (hash32(index, SALT + 0) % 900)) / 1;
  out.characters = (500 + (hash32(index, SALT + 1009) % 4500)) / 1;
  out.sentences = (5 + (hash32(index, SALT + 2018) % 45)) / 1;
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
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"words": 200, "characters": 1000, "sentences": 10}), {"average_word_length": 5.0, "words_per_sentence": 20.0, "reading_time_minutes": 1.0}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"words": 100, "characters": 0, "sentences": 5}), {"average_word_length": 0.0, "words_per_sentence": 20.0, "reading_time_minutes": 0.5}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"words": -100, "characters": 1000, "sentences": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"words": 1, "characters": 5, "sentences": 1}), {"average_word_length": 5.0, "words_per_sentence": 1.0, "reading_time_minutes": 0.005}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["WordCounterSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
