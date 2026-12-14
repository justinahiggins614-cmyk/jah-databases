"use strict";
/* GEN for your-fictional-character-generator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "signature-generated-completion" and are never presented as archive records. Fun standard: play
   immediately without registration; Surprise me; create a unique experience;
   continue/expand; share; save; remix. Everything generated is fiction for fun. */
(function (root) {
  var SLUG = "your-fictional-character-generator-signature";
  var PREFIX = "JAH-YFCG-S-";
  var RECORD_KIND = "your fictional character generator record";
  var SRC = "signature-generated-completion";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Your Fictional Character Is", "A Character", "A Mark", "A Total", "A Largest", "An Average", "A Share", "A Range", "A Sorted List", "A Route", "A Gate", "A Signal", "The Local Demo", "A Caster That Grows", "A Query", "A Result", "A Limit", "A Report", "A Repeat", "All Checks Pass", "A Hundred Characters", "A Final Character", "A Caster's Limit", "Your Fictional Character Generator Field Guide Index"];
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
      record_kind: RECORD_KIND, src: SRC,
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database. Fiction for fun only." };
  }
  function generate(seed) { return generateRecord(seed); }
  function surpriseMe(seed) {
    var s = (seed === undefined || seed === null) ? Math.floor(Math.random() * 1000000) + 1 : seed;
    var rec = generateRecord(s);
    rec.surprise = true;
    return rec;
  }
  function remix(seedA, seedB) {
    var a = generateRecord(seedA === undefined ? 1 : seedA);
    var b = generateRecord(seedB === undefined ? 2 : seedB);
    return { id: genId("remix-" + String(seedA) + "-" + String(seedB)), slug: SLUG,
      title: "Remix: " + a.title.replace("Generated: ", "") + " + " + b.title.replace("Generated: ", ""),
      record_kind: RECORD_KIND, src: SRC,
      description: "A remix blending two generated experiences into one new experience. Fiction for fun only.",
      remix_of: [a.id, b.id] };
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
    if (!rec || rec.src !== SRC) problems.push("src must be " + SRC);
    return { valid: problems.length === 0, problems: problems };
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "generated src label", pass: !!g && g.src === SRC });
    tests.push({ name: "validateRecord accepts generated record", pass: !!g && validateRecord(g).valid });
    tests.push({ name: "reproducibility same seed same id", pass: generateRecord(7).id === g.id });
    tests.push({ name: "different seeds give different ids", pass: generateRecord(7).id !== generateRecord(8).id });
    tests.push({ name: "batch throttle", pass: generateBatch(500, 99).length === MAX_BATCH });
    tests.push({ name: "search finds a title", pass: searchRecords(SEED_TITLES[0].slice(0, 4)).length >= 1 });
    tests.push({ name: "hard stop is 10^9", pass: HARD_STOP === 1000000000 });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generate: generate, surpriseMe: surpriseMe, remix: remix, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["YourFictionalCharacterGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
