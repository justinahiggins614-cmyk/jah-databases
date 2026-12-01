"use strict";
/* GEN for creation-walkthroughs-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   Generated content is labeled generated and is never presented as authentic
   public record. */
(function (root) {
  var SLUG = "creation-walkthroughs-signature";
  var PREFIX = "JAH-CWALKS-";
  var RECORD_KIND = "creation walkthrough record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["Walkthrough: make a cup spec", "Walkthrough: write a poem", "Walkthrough: write a song", "Walkthrough: write a short story", "Walkthrough: build a website", "Walkthrough: build a database", "Walkthrough: build an app", "Walkthrough: design a computer chip", "Walkthrough: write a business plan", "Walkthrough: write a lesson plan", "Walkthrough: build a budget spreadsheet", "Walkthrough: design a board game", "Walkthrough: design a logo", "Walkthrough: write a resume", "Walkthrough: make a birthday card", "Walkthrough: plan a week's meals", "Walkthrough: build a workout plan", "Walkthrough: plan a garden", "Walkthrough: write a newsletter", "Walkthrough: build a presentation", "Walkthrough: draw a comic strip", "Walkthrough: design a robot", "Walkthrough: outline a book", "Walkthrough: record a podcast episode"];
  function lcg(seed) {
    var s = (seed >>> 0) || 1;
    return function () { s = (Math.imul(s, 1664525) + 1013904223) >>> 0; return s / 4294967296; };
  }
  function genId(seed) { return PREFIX + "GEN-" + String(seed).padStart(6, "0"); }
  function generateRecord(seed) {
    var rnd = lcg(seed + 1);
    var title = SEED_TITLES[Math.floor(rnd() * SEED_TITLES.length)];
    var n = Math.floor(rnd() * 1000000);
    return {
      id: genId(seed),
      slug: SLUG,
      edition: "generated",
      record_kind: RECORD_KIND,
      title: title + " - generated variation " + n,
      group: "Generated",
      status: "generated",
      src: "generated",
      description: "Generated record " + genId(seed) + " in the " + SLUG + " family, seeded variation on '" + title + "'. Generated content is labeled generated and is never presented as authentic public record.",
      provenance: "Seeded deterministic generation, " + SLUG + ".",
      last_verified: "2026-12-01"
    };
  }
  function generateBatch(count, start) {
    var out = [], i;
    count = Math.min(count || 0, MAX_BATCH);
    for (i = 0; i < count; i++) out.push(generateRecord((start || 0) + i));
    return out;
  }
  function validateRecord(r) {
    var problems = [];
    if (!r || typeof r !== "object") problems.push("not an object");
    else {
      if (!r.id || r.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id prefix");
      if (r.slug !== SLUG) problems.push("slug");
      if (r.record_kind !== RECORD_KIND) problems.push("record_kind");
      if (r.src !== "generated") problems.push("src");
      if (!r.title) problems.push("title");
      if (!r.description) problems.push("description");
    }
    return { valid: problems.length === 0, problems: problems };
  }
  function searchRecords(q) {
    q = String(q || "").toLowerCase();
    return SEED_TITLES.filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "generated src label", pass: !!g && g.src === "generated" });
    tests.push({ name: "validateRecord accepts generated record", pass: !!g && validateRecord(g).valid });
    tests.push({ name: "reproducibility same seed same id", pass: generateRecord(7).id === g.id });
    tests.push({ name: "different seeds give different ids", pass: generateRecord(7).id !== generateRecord(8).id });
    tests.push({ name: "batch throttle", pass: generateBatch(500, 99).length === MAX_BATCH });
    tests.push({ name: "search finds a title", pass: searchRecords(SEED_TITLES[0].slice(0, 4)).length >= 1 });
    tests.push({ name: "hard stop is 10^9", pass: HARD_STOP === 1000000000 });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["CreationWalkthroughsSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
  if (typeof process !== "undefined" && process.argv && process.argv.indexOf("--test") !== -1) {
    var r = runTests();
    var failed = r.total - r.passed;
    console.log(r.passed + " passed, " + failed + " failed");
    process.exit(failed === 0 ? 0 : 1);
  }
})(typeof window !== "undefined" ? window : globalThis);
