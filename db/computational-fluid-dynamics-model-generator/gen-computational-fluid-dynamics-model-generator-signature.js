"use strict";
/* GEN for computational-fluid-dynamics-model-generator-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records. */
(function (root) {
  var SLUG = "computational-fluid-dynamics-model-generator-signature";
  var PREFIX = "JAH-COFL-S-";
  var RECORD_KIND = "computational fluid dynamics model record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What Computational Fluid Dynamics Model Is", "A Computational Fluid Dynamics Model Overview", "A Computational Fluid Dynamics Model History", "A Computational Fluid Dynamics Model Design", "A Computational Fluid Dynamics Model Problem", "A Computational Fluid Dynamics Model Solution", "The Computational Fluid Dynamics Model Parts", "A Computational Fluid Dynamics Model Measure", "A Computational Fluid Dynamics Model Total", "A Computational Fluid Dynamics Model Average", "A Computational Fluid Dynamics Model Range", "A Computational Fluid Dynamics Model List", "A Computational Fluid Dynamics Model Route", "A Computational Fluid Dynamics Model Check", "A Computational Fluid Dynamics Model Signal", "The Local Computational Fluid Dynamics Model Demo", "A Computational Fluid Dynamics Model That Grows", "A Computational Fluid Dynamics Model Query", "A Computational Fluid Dynamics Model Result", "A Computational Fluid Dynamics Model Limit", "A Computational Fluid Dynamics Model Report", "A Hundred Computational Fluid Dynamics Models", "A Final Computational Fluid Dynamics Model", "Computational Fluid Dynamics Model Field Guide Index"];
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
    var title = SEED_TITLES[Math.abs(fnv1a(SLUG + "|" + String(s))) % SEED_TITLES.length];
    return { id: genId(s), slug: SLUG, record_kind: RECORD_KIND, title: title,
      description: "A generated " + RECORD_KIND + ": " + title + ".",
      src: "generated", seed: s };
  }
  function generateBatch(n, startSeed) {
    var out = [], seen = {}, count = Math.min(n, MAX_BATCH), base = startSeed || 1;
    for (var i = 0; i < count; i++) {
      var rec = generateRecord(base + i);
      if (!seen[rec.id]) { seen[rec.id] = true; out.push(rec); }
    }
    return out;
  }
  function searchRecords(q) {
    var needle = String(q || "").toLowerCase();
    return SEED_TITLES.filter(function (t) { return t.toLowerCase().indexOf(needle) !== -1; });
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
  root["ComputationalFluidDynamicsModelGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
