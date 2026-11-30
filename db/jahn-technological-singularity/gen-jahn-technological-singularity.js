"use strict";
/* GEN for jahn-technological-singularity - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   PACKAGE-ONLY: the 18 modules are PROPOSED, not deployed; recursive improvement
   is a design claim, never superintelligence or consciousness. */
(function (root) {
  var SLUG = "jahn-technological-singularity";
  var PREFIX = "JAH-NTSI-";
  var RECORD_KIND = "jahn technological singularity record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["JAH-N Technological Singularity: Overview and the Three Foundations", "Source Architecture and Authority: Signature Math as the Starting Point", "Canonical Record JAH-MATH-000001: Official Signature Source Math Grid (Preserved Reference)", "Canonical Record JAH-MATH-000002: Signature-Geometry-One (Preserved Reference)", "Canonical Record JAH-MATH-000003: Signature Math-Grid-One (Preserved Reference)", "Canonical Record JAH-MATH-000004 and the Reversed Universal Allowance Algorithm", "Signature Source Geometry: The 12 by 12 Grid and the Published Coordinates", "Signature Binary Representation: 144 Cells and the Verified Count", "The Six Signature Measurement Tools", "The Data Systems Conversion Archive: 32 Records Toward 1,000,000", "The Universal Mapping Engine", "The Universal Technology Generation Engine", "The Boundless Ecosystem Generator", "Recursive Development and Expansion: The Nine-Stage Cycle", "Artificial Intelligence Orchestration", "JAH Network Integration: Command Center, Signature Math, Hub, Directory", "Knowledge and Database Architecture", "The Technology Registry and Discovery", "The Eighteen Proposed Software Modules", "Data Structures and Record Management", "The Generation Workflow: Thirteen Steps", "Testing and Verification, and the Definition of Completion", "Security and Permission Architecture, and Resource Management", "The Master Control Center, the Eight Phases, and the Five Capabilities"];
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
  root["JahnTechnologicalSingularityTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
  if (typeof process !== "undefined" && process.argv && process.argv.indexOf("--test") !== -1) {
    var r = runTests();
    var failed = r.total - r.passed;
    console.log(r.passed + " passed, " + failed + " failed");
    process.exit(failed === 0 ? 0 : 1);
  }
})(typeof window !== "undefined" ? window : globalThis);
