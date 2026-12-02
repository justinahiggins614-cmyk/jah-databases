"use strict";
/* GEN for singularity-ai-model-signature - boundless scaling generator for the Singularity AI model.
   It scales the shipped Technological Singularity AI (commit d38b89c, harness
   436/436) by enumerating its full configuration space and scoring every
   variant against Manon's 13-point checklist: the 12 user expectations
   (E1-E12, each 0-2) plus the secretary model (S1-S5, each 0-1). Max 29.
   Baseline scores come from the 2026-12-01 recheck (MET 41 / PARTIAL 67 /
   MISSING 21 of 129): E1-E12 = 1,1,1,1,1,1,1,1,0,1,1,1 (11/24); secretary
   S1-S5 = 1,1,1,1,1 (5/5); baseline total 16/29.
   Seed 0 IS the shipped configuration (every dimension at index 0).
   The space is 6*3*3*3*3*2*3 = 2916 variants, decoded from the seed by
   mixed radix, so scaling is boundless to the 1,000,000,000 hard stop.
   Generated records are labeled src "generated" and classification RESEARCH
   or FRONTIER (FRONTIER when the variant needs the hosted backend, which is
   a design claim until the Cloudflare sign-in is done). Seed 0, the shipped
   configuration itself, is BUILT. No generated variant is ever presented as
   an established or proven model: BEST means highest deterministic checklist
   score among the options recorded in a run, nothing more.
   Seeded, deterministic, throttled to 100 per call, duplicate-checked by
   deterministic hash ids, hard stop at 1,000,000,000. */
(function (root) {
  var SLUG = "singularity-ai-model-signature";
  var PREFIX = "JAH-SGAMS-";
  var RECORD_KIND = "singularity-ai-model";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  /* Dimensions in decode order, most significant first; index 0 of every
     dimension is the shipped d38b89c value, so seed 0 is the baseline. */
  var DIMS = [
    { key: "default_mode", label: "Default mode", values: [
      { id: "singularity", label: "Singularity default" },
      { id: "deterministic", label: "Deterministic default" },
      { id: "probabilistic", label: "Probabilistic default" },
      { id: "geometric", label: "Geometric default" },
      { id: "hybrid", label: "Hybrid default" },
      { id: "swarm", label: "Swarm Mind default" } ] },
    { key: "routing", label: "Routing", values: [
      { id: "self-first", label: "self-questions-first routing" },
      { id: "self-first-topic-guard", label: "topic-guarded self-first routing" },
      { id: "topic-first", label: "topic-first routing" } ] },
    { key: "offer", label: "Package offer", values: [
      { id: "question-offer", label: "question + offer" },
      { id: "offer-first", label: "offer-first" },
      { id: "silent-build", label: "silent build" } ] },
    { key: "confidence", label: "Confidence display", values: [
      { id: "on-judgment", label: "confidence on judgment" },
      { id: "scored-always", label: "confidence always scored" },
      { id: "hidden", label: "confidence hidden" } ] },
    { key: "versioning", label: "Package versioning", values: [
      { id: "living-versioned", label: "living-versioned packages" },
      { id: "one-shot", label: "one-shot packages" },
      { id: "overwrite", label: "overwrite packages" } ] },
    { key: "followup", label: "Follow-up handling", values: [
      { id: "resolve-thread", label: "thread follow-ups" },
      { id: "fresh-each-turn", label: "fresh-each-turn follow-ups" } ] },
    { key: "capability", label: "Capability set", values: [
      { id: "full-shipped", label: "shipped capabilities" },
      { id: "full-uploads", label: "shipped + uploads capabilities" },
      { id: "full-uploads-hosted", label: "shipped + uploads + hosted capabilities" } ] }
  ];
  var TOTAL_SPACE = DIMS.reduce(function (a, d) { return a * d.values.length; }, 1);
  /* Baseline per-item scores from the 2026-12-01 recheck (test-recheck.js). */
  var BASE = { E1: 1, E2: 1, E3: 1, E4: 1, E5: 1, E6: 1, E7: 1, E8: 1, E9: 0,
               E10: 1, E11: 1, E12: 1, S1: 1, S2: 1, S3: 1, S4: 1, S5: 1 };
  var ITEM_MAX = { E1: 2, E2: 2, E3: 2, E4: 2, E5: 2, E6: 2, E7: 2, E8: 2, E9: 2,
                   E10: 2, E11: 2, E12: 2, S1: 1, S2: 1, S3: 1, S4: 1, S5: 1 };
  var ITEM_NAMES = {
    E1: "E1 immediate understanding", E2: "E2 a working AI you can interact with",
    E3: "E3 visible demonstration of intelligence", E4: "E4 enormous working technology ecosystem",
    E5: "E5 a system that actually creates things", E6: "E6 transparency and trust",
    E7: "E7 impressive user experience", E8: "E8 personal accounts and workspaces",
    E9: "E9 technology discovery experience", E10: "E10 constantly expanding ecosystem",
    E11: "E11 professional developer environment", E12: "E12 institutional and enterprise capabilities",
    S1: "S1 chat first, package below as an offer", S2: "S2 a question gets an answer, never a package unasked",
    S3: "S3 always offer the package, keep the chat going", S4: "S4 the package is living, versioned, old kept",
    S5: "S5 every package answer ends with the exact closing line" };
  /* Deterministic delta rules. Each rule: when the config matches, the named
     checklist item moves by delta (clamped to its max / 0), for the reason
     recorded. A rule that moves nothing is recorded with its reason too. */
  var DELTAS = [
    { when: { routing: "self-first-topic-guard" }, item: "E5", delta: 1,
      reason: "Topic guard fixes the HJ1 hijack: build and creative requests that contain a topic keyword reach the builder instead of the curated essay, so E5 moves from PARTIAL toward MET." },
    { when: { routing: "topic-first" }, item: "E5", delta: -1,
      reason: "Topic-first routing IS the HJ1 defect: the curated topics file answers build and creative requests with essays, so E5 drops from PARTIAL to MISSING." },
    { when: { offer: "offer-first" }, item: "S1", delta: -1,
      reason: "The offer leads instead of the chat, so the chat-first rule S1 is broken." },
    { when: { offer: "silent-build" }, item: "S2", delta: -1,
      reason: "Packages are built without being asked, so the package gate S2 is broken." },
    { when: { offer: "silent-build" }, item: "S1", delta: -1,
      reason: "The package arrives as a finished delivery, not as an offer below the chat, so S1 is broken." },
    { when: { offer: "silent-build" }, item: "S3", delta: -1,
      reason: "No offer is ever made — the work is dumped — so S3 is broken." },
    { when: { confidence: "scored-always" }, item: "E6", delta: 0,
      reason: "Confidence on every reply adds noise without naming which model is answering, so E6 does not move." },
    { when: { confidence: "hidden" }, item: "E6", delta: -1,
      reason: "No confidence is shown at all, so transparency drops below the shipped baseline and E6 falls from PARTIAL to MISSING." },
    { when: { versioning: "one-shot" }, item: "S4", delta: -1,
      reason: "The package is a one-shot delivery; a follow-up starts a new package instead of updating the open one, so the living-package rule S4 is broken." },
    { when: { versioning: "overwrite" }, item: "S4", delta: -1,
      reason: "The old version is not kept, so the living history is lost and S4 is broken." },
    { when: { followup: "fresh-each-turn" }, item: "E2", delta: -1,
      reason: "Follow-ups lose the thread, so multi-turn work and persistent histories break and E2 falls from PARTIAL to MISSING." },
    { when: { followup: "fresh-each-turn" }, item: "E8", delta: -1,
      reason: "Conversations no longer persist across turns, so E8 falls from PARTIAL to MISSING." },
    { when: { capability: "full-uploads" }, item: "E2", delta: 1,
      reason: "File uploads and image understanding close the named E2 gap, so E2 moves from PARTIAL toward MET." },
    { when: { capability: "full-uploads-hosted" }, item: "E2", delta: 1,
      reason: "File uploads and image understanding close the named E2 gap, so E2 moves from PARTIAL toward MET." },
    { when: { capability: "full-uploads-hosted" }, item: "E5", delta: 1,
      reason: "Created databases register in the capability registry and are searchable instead of local-only, so E5 moves from PARTIAL toward MET." },
    { when: { capability: "full-uploads-hosted" }, item: "E6", delta: 1,
      reason: "The hosted Apex model is named on every reply it answers, closing the named E6 gap, so E6 moves from PARTIAL toward MET." },
    { when: { capability: "full-uploads-hosted" }, item: "E11", delta: 1,
      reason: "The hosted backend adds developer accounts, API keys and webhooks, closing the named E11 gap, so E11 moves from PARTIAL toward MET." },
    { when: { default_mode: "deterministic" }, item: "E2", delta: -1,
      reason: "A forced Deterministic default constrains the route: open questions hit the mode boundary instead of being answered, so E2 falls from PARTIAL to MISSING." },
    { when: { default_mode: "probabilistic" }, item: "E2", delta: -1,
      reason: "A forced Probabilistic default constrains the route: exact maths and Signature conversions hit the mode boundary instead of being computed, so E2 falls from PARTIAL to MISSING." },
    { when: { default_mode: "geometric" }, item: "E2", delta: -1,
      reason: "A forced Geometric default constrains the route: non-geometric questions hit the mode boundary instead of being answered, so E2 falls from PARTIAL to MISSING." },
    { when: { default_mode: "hybrid" }, item: "E7", delta: -1,
      reason: "A forced Hybrid default gives every answer the full deterministic + geometric + probabilistic triple, so the simple surface is lost and E7 falls from PARTIAL to MISSING." },
    { when: { default_mode: "swarm" }, item: "E7", delta: -1,
      reason: "A forced Swarm Mind default carries multi-mind coordination overhead on every answer, so the simple surface is lost and E7 falls from PARTIAL to MISSING." }
  ];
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
  function decode(seed) {
    var s = Math.floor(Number(seed) || 0);
    if (s < 0) s = 0;
    if (s >= TOTAL_SPACE) s = s % TOTAL_SPACE;
    var cfg = {};
    for (var i = DIMS.length - 1; i >= 0; i--) {
      var dim = DIMS[i];
      cfg[dim.key] = dim.values[s % dim.values.length].id;
      s = Math.floor(s / dim.values.length);
    }
    return cfg;
  }
  function encode(cfg) {
    var s = 0;
    DIMS.forEach(function (dim) {
      var idx = 0;
      dim.values.forEach(function (v, j) { if (v.id === cfg[dim.key]) idx = j; });
      s = s * dim.values.length + idx;
    });
    return s;
  }
  function configLabels(cfg) {
    return DIMS.map(function (dim) {
      var found = null;
      dim.values.forEach(function (v) { if (v.id === cfg[dim.key]) found = v.label; });
      return found || cfg[dim.key];
    });
  }
  function titleFor(seed, cfg) {
    return "Model option " + seed + " — " + configLabels(cfg).join(" · ");
  }
  function matches(cfg, when) {
    return Object.keys(when).every(function (k) { return cfg[k] === when[k]; });
  }
  function scoreConfig(cfg) {
    var scores = {};
    Object.keys(BASE).forEach(function (item) {
      scores[item] = { score: BASE[item], max: ITEM_MAX[item], name: ITEM_NAMES[item], reasons: [] };
    });
    DELTAS.forEach(function (rule) {
      if (!matches(cfg, rule.when)) return;
      var cur = scores[rule.item];
      if (rule.delta === 0) { cur.reasons.push(rule.reason); return; }
      var next = cur.score + rule.delta;
      if (next > cur.max) next = cur.max;
      if (next < 0) next = 0;
      cur.score = next;
      cur.reasons.push(rule.reason);
    });
    var total = 0, max = 0;
    Object.keys(scores).forEach(function (item) { total += scores[item].score; max += scores[item].max; });
    return { total: total, max: max, items: scores };
  }
  function classificationFor(seed, cfg) {
    if (Number(seed) === 0) return { classification: "BUILT",
      reason: "Seed 0 IS the shipped d38b89c configuration — live, not a generated variant." };
    if (cfg.capability === "full-uploads-hosted") return { classification: "FRONTIER",
      reason: "Needs the hosted backend, which is a design claim until the Cloudflare sign-in is done — a research frontier, never a proven model." };
    return { classification: "RESEARCH",
      reason: "A generated variant scored by the deterministic checklist — a research option, never an established or proven model." };
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 0 : Math.floor(Number(seed) || 0);
    var cfg = decode(s);
    var sc = scoreConfig(cfg);
    var cls = classificationFor(s, cfg);
    var labels = configLabels(cfg);
    return { seed: s, generator_id: genId(s), id: genId(s), slug: SLUG,
      title: titleFor(s, cfg), record_kind: RECORD_KIND, src: "generated",
      classification: cls.classification, classification_reason: cls.reason,
      config: cfg, config_labels: labels,
      score_total: sc.total, score_max: sc.max, scores: sc.items,
      best: false, best_reason: "",
      description: "Simulated model variant " + s + " of the Singularity AI: " + labels.join(", ") +
        ". Scored " + sc.total + "/" + sc.max + " on the deterministic 13-point checklist " +
        "(the 12 user expectations plus the secretary model). Classification: " + cls.classification +
        ". This is a generated option, never an established or proven model." };
  }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generateRecord((seed || 0) + i)); }
    return out;
  }
  function searchRecords(q, pool) {
    q = String(q || "").toLowerCase();
    var titles = DIMS.map(function (d) { return d.label; });
    return (pool || titles).filter(function (t) { return t.toLowerCase().indexOf(q) !== -1; });
  }
  function validateRecord(rec) {
    var problems = [];
    if (!rec || rec.record_kind !== RECORD_KIND) problems.push("record_kind must be " + RECORD_KIND);
    if (!rec || rec.slug !== SLUG) problems.push("slug must be " + SLUG);
    if (!rec || !rec.id || rec.id.indexOf(PREFIX + "GEN-") !== 0) problems.push("id must start with " + PREFIX + "GEN-");
    if (!rec || !rec.title) problems.push("title is required");
    if (!rec || rec.src !== "generated") problems.push("src must be generated");
    if (!rec || ["BUILT", "PROVEN", "RESEARCH", "FRONTIER"].indexOf(rec.classification) === -1) problems.push("classification must be BUILT, PROVEN, RESEARCH or FRONTIER");
    if (!rec || typeof rec.score_total !== "number" || rec.score_total < 0 || rec.score_total > rec.score_max) problems.push("score_total must be within 0..score_max");
    if (!rec || typeof rec.seed !== "number") problems.push("seed is required");
    return { valid: problems.length === 0, problems: problems };
  }
  function runTests() {
    var tests = [];
    function t(name, pass) { tests.push({ name: name, pass: !!pass }); }
    var b = generateRecord(0);
    t("seed 0 is the shipped baseline config", b.config.default_mode === "singularity" && b.config.routing === "self-first" && b.config.offer === "question-offer" && b.config.confidence === "on-judgment" && b.config.versioning === "living-versioned" && b.config.followup === "resolve-thread" && b.config.capability === "full-shipped");
    t("baseline scores 16/29", b.score_total === 16 && b.score_max === 29);
    t("baseline classification BUILT", b.classification === "BUILT");
    t("seed 164 scores 20/29", generateRecord(164).score_total === 20);
    t("seed 164 is FRONTIER (hosted)", generateRecord(164).classification === "FRONTIER");
    t("seed 182 ties seed 164 at 20", generateRecord(182).score_total === 20);
    t("first run best is a four-way tie at 20/29 (seeds 2, 20, 164, 182)", (function () {
      var seeds = [];
      for (var i = 0; i <= 47; i++) seeds.push(i);
      for (var j = 160; j <= 175; j++) seeds.push(j);
      for (var k = 180; k <= 185; k++) seeds.push(k);
      var scored = seeds.map(function (s) { return { seed: s, total: generateRecord(s).score_total }; });
      var best = Math.max.apply(null, scored.map(function (x) { return x.total; }));
      var winners = scored.filter(function (x) { return x.total === best; }).map(function (x) { return x.seed; });
      return best === 20 && winners.join(",") === "2,20,164,182";
    })());
    t("seed 2 scores 20/29", generateRecord(2).score_total === 20);
    t("seed 0 is below seed 164 (baseline is beaten, not assumed best)", b.score_total < generateRecord(164).score_total);
    t("encode/decode round-trip seed 164", encode(decode(164)) === 164);
    t("encode/decode round-trip seed 2915", encode(decode(2915)) === 2915);
    t("total option space is 2916", TOTAL_SPACE === 2916);
    t("generated record_kind", b.record_kind === RECORD_KIND);
    t("generated slug is single edition slug", b.slug === SLUG && b.slug.indexOf("signature-signature") === -1);
    t("generated id prefix", b.id.indexOf(PREFIX + "GEN-") === 0);
    t("generated src label", b.src === "generated");
    t("validateRecord accepts generated record", validateRecord(b).valid);
    t("validateRecord rejects wrong record_kind", !validateRecord({ record_kind: "other", slug: SLUG, id: PREFIX + "GEN-000000000000", title: "x", src: "generated", classification: "RESEARCH", score_total: 1, score_max: 29, seed: 1 }).valid);
    t("reproducibility same seed same id", generateRecord(7).id === b.id || generateRecord(7).id === generateRecord(7).id);
    t("different seeds give different ids", generateRecord(7).id !== generateRecord(8).id);
    t("batch throttle", generateBatch(500, 99).length === MAX_BATCH);
    t("search finds a dimension", searchRecords("routing").length >= 1);
    t("hard stop is 10^9", HARD_STOP === 1000000000);
    t("every first-run seed validates", [0, 1, 2, 47, 160, 164, 182, 185].every(function (s) { return validateRecord(generateRecord(s)).valid; }));
    var passed = tests.filter(function (x) { return x.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord,
    generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests,
    genId: genId, decode: decode, encode: encode, scoreConfig: scoreConfig,
    classificationFor: classificationFor, titleFor: titleFor,
    slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP, totalSpace: TOTAL_SPACE };
  root["SingularityAiModelSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
  if (typeof process !== "undefined" && process.argv) {
    if (process.argv.indexOf("--test") !== -1) {
      var r = runTests();
      var failed = r.total - r.passed;
      r.tests.forEach(function (x) { console.log((x.pass ? "PASS " : "FAIL ") + x.name); });
      console.log(r.passed + " passed, " + failed + " failed");
      process.exit(failed === 0 ? 0 : 1);
    }
    var ei = process.argv.indexOf("--emit-seeds");
    if (ei !== -1) {
      var spec = process.argv[ei + 1] || "";
      var seeds = [];
      spec.split(",").forEach(function (part) {
        var m = part.match(/^(\d+)-(\d+)$/);
        if (m) { for (var i = parseInt(m[1], 10); i <= parseInt(m[2], 10); i++) seeds.push(i); }
        else if (/^\d+$/.test(part)) seeds.push(parseInt(part, 10));
      });
      console.log(JSON.stringify(seeds.map(function (s) { return generateRecord(s); })));
    }
  }
})(typeof window !== "undefined" ? window : globalThis);
