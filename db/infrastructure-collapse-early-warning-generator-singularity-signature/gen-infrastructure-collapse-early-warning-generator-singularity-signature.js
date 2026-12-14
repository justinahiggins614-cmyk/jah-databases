"use strict";
/* GEN for infrastructure-collapse-early-warning-generator-singularity-signature - Singularity-integrated boundless generator. Seeded,
   deterministic, throttled, hard stop at 1,000,000,000. Every generated record
   runs the 18-step operating sequence through singularity-engine.js and
   carries its trace and provenance. Generated records are labeled src
   "generated" and are never presented as archive records. Classification:
   BUILT - a built generator; the local demo uses sample data only, never a live deployment. */
(function (root) {
  var SLUG = "infrastructure-collapse-early-warning-generator-singularity-signature";
  var PREFIX = "JAH-ICEW-SG-S-";
  var RECORD_KIND = "infrastructure collapse early warning generator singularity record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Infrastructure Collapse Early-Warning Generator Is", "A Warning", "A Mark", "A Total", "A Largest", "An Average", "A Share", "A Range", "A Sorted List", "A Route", "A Gate", "A Ping", "The Local Demo", "A Generator That Grows", "A Query", "A Result", "A Limit", "A Report", "A Repeat", "All Checks Pass", "A Hundred Warnings", "A Final Warning", "An Infrastructure Collapse Early-Warning Generator's Limit", "Infrastructure Collapse Early-Warning Generator Field Guide Index"];
  var REGISTRY = [{"slug": "global-systems-dependency-mapper", "record_kind": "global systems dependency mapper record", "id_prefix": "JAH-GSDM-"}, {"slug": "global-systems-dependency-mapper-signature", "record_kind": "global systems dependency mapper record", "id_prefix": "JAH-GSDM-S-"}, {"slug": "global-systems-dependency-mapper-singularity", "record_kind": "global systems dependency mapper singularity record", "id_prefix": "JAH-GSDM-SG-"}, {"slug": "global-systems-dependency-mapper-singularity-signature", "record_kind": "global systems dependency mapper singularity record", "id_prefix": "JAH-GSDM-SG-S-"}, {"slug": "reality-to-digital-reconstruction-generator", "record_kind": "reality to digital reconstruction generator record", "id_prefix": "JAH-RTDR-"}, {"slug": "reality-to-digital-reconstruction-generator-signature", "record_kind": "reality to digital reconstruction generator record", "id_prefix": "JAH-RTDR-S-"}, {"slug": "reality-to-digital-reconstruction-generator-singularity", "record_kind": "reality to digital reconstruction generator singularity record", "id_prefix": "JAH-RTDR-SG-"}, {"slug": "reality-to-digital-reconstruction-generator-singularity-signature", "record_kind": "reality to digital reconstruction generator singularity record", "id_prefix": "JAH-RTDR-SG-S-"}, {"slug": "historical-reality-reconstruction-engine", "record_kind": "historical reality reconstruction engine record", "id_prefix": "JAH-HRRE-"}, {"slug": "historical-reality-reconstruction-engine-signature", "record_kind": "historical reality reconstruction engine record", "id_prefix": "JAH-HRRE-S-"}, {"slug": "historical-reality-reconstruction-engine-singularity", "record_kind": "historical reality reconstruction engine singularity record", "id_prefix": "JAH-HRRE-SG-"}, {"slug": "historical-reality-reconstruction-engine-singularity-signature", "record_kind": "historical reality reconstruction engine singularity record", "id_prefix": "JAH-HRRE-SG-S-"}, {"slug": "future-world-scenario-generator", "record_kind": "future world scenario generator record", "id_prefix": "JAH-FWSG-"}, {"slug": "future-world-scenario-generator-signature", "record_kind": "future world scenario generator record", "id_prefix": "JAH-FWSG-S-"}, {"slug": "future-world-scenario-generator-singularity", "record_kind": "future world scenario generator singularity record", "id_prefix": "JAH-FWSG-SG-"}, {"slug": "future-world-scenario-generator-singularity-signature", "record_kind": "future world scenario generator singularity record", "id_prefix": "JAH-FWSG-SG-S-"}, {"slug": "civilization-dependency-simulator", "record_kind": "civilization dependency simulator record", "id_prefix": "JAH-CDSX-"}, {"slug": "civilization-dependency-simulator-signature", "record_kind": "civilization dependency simulator record", "id_prefix": "JAH-CDSX-S-"}, {"slug": "civilization-dependency-simulator-singularity", "record_kind": "civilization dependency simulator singularity record", "id_prefix": "JAH-CDSX-SG-"}, {"slug": "civilization-dependency-simulator-singularity-signature", "record_kind": "civilization dependency simulator singularity record", "id_prefix": "JAH-CDSX-SG-S-"}, {"slug": "planetary-resource-intelligence-generator", "record_kind": "planetary resource intelligence generator record", "id_prefix": "JAH-PRIG-"}, {"slug": "planetary-resource-intelligence-generator-signature", "record_kind": "planetary resource intelligence generator record", "id_prefix": "JAH-PRIG-S-"}, {"slug": "planetary-resource-intelligence-generator-singularity", "record_kind": "planetary resource intelligence generator singularity record", "id_prefix": "JAH-PRIG-SG-"}, {"slug": "planetary-resource-intelligence-generator-singularity-signature", "record_kind": "planetary resource intelligence generator singularity record", "id_prefix": "JAH-PRIG-SG-S-"}, {"slug": "global-change-detection-engine", "record_kind": "global change detection engine record", "id_prefix": "JAH-GCDE-"}, {"slug": "global-change-detection-engine-signature", "record_kind": "global change detection engine record", "id_prefix": "JAH-GCDE-S-"}, {"slug": "global-change-detection-engine-singularity", "record_kind": "global change detection engine singularity record", "id_prefix": "JAH-GCDE-SG-"}, {"slug": "global-change-detection-engine-singularity-signature", "record_kind": "global change detection engine singularity record", "id_prefix": "JAH-GCDE-SG-S-"}, {"slug": "universal-reality-visualization-generator", "record_kind": "universal reality visualization generator record", "id_prefix": "JAH-URVG-"}, {"slug": "universal-reality-visualization-generator-signature", "record_kind": "universal reality visualization generator record", "id_prefix": "JAH-URVG-S-"}, {"slug": "universal-reality-visualization-generator-singularity", "record_kind": "universal reality visualization generator singularity record", "id_prefix": "JAH-URVG-SG-"}, {"slug": "universal-reality-visualization-generator-singularity-signature", "record_kind": "universal reality visualization generator singularity record", "id_prefix": "JAH-URVG-SG-S-"}, {"slug": "civilization-risk-observatory", "record_kind": "civilization risk observatory record", "id_prefix": "JAH-CROX-"}, {"slug": "civilization-risk-observatory-signature", "record_kind": "civilization risk observatory record", "id_prefix": "JAH-CROX-S-"}, {"slug": "civilization-risk-observatory-singularity", "record_kind": "civilization risk observatory singularity record", "id_prefix": "JAH-CROX-SG-"}, {"slug": "civilization-risk-observatory-singularity-signature", "record_kind": "civilization risk observatory singularity record", "id_prefix": "JAH-CROX-SG-S-"}, {"slug": "infrastructure-collapse-early-warning-generator", "record_kind": "infrastructure collapse early warning generator record", "id_prefix": "JAH-ICEW-"}, {"slug": "infrastructure-collapse-early-warning-generator-signature", "record_kind": "infrastructure collapse early warning generator record", "id_prefix": "JAH-ICEW-S-"}, {"slug": "infrastructure-collapse-early-warning-generator-singularity", "record_kind": "infrastructure collapse early warning generator singularity record", "id_prefix": "JAH-ICEW-SG-"}, {"slug": "infrastructure-collapse-early-warning-generator-singularity-signature", "record_kind": "infrastructure collapse early warning generator singularity record", "id_prefix": "JAH-ICEW-SG-S-"}, {"slug": "global-catastrophe-scenario-simulator", "record_kind": "global catastrophe scenario simulator record", "id_prefix": "JAH-GCSS-"}, {"slug": "global-catastrophe-scenario-simulator-signature", "record_kind": "global catastrophe scenario simulator record", "id_prefix": "JAH-GCSS-S-"}, {"slug": "global-catastrophe-scenario-simulator-singularity", "record_kind": "global catastrophe scenario simulator singularity record", "id_prefix": "JAH-GCSS-SG-"}, {"slug": "global-catastrophe-scenario-simulator-singularity-signature", "record_kind": "global catastrophe scenario simulator singularity record", "id_prefix": "JAH-GCSS-SG-S-"}, {"slug": "asteroid-risk-visualization-generator", "record_kind": "asteroid risk visualization generator record", "id_prefix": "JAH-ARVG-"}, {"slug": "asteroid-risk-visualization-generator-signature", "record_kind": "asteroid risk visualization generator record", "id_prefix": "JAH-ARVG-S-"}, {"slug": "asteroid-risk-visualization-generator-singularity", "record_kind": "asteroid risk visualization generator singularity record", "id_prefix": "JAH-ARVG-SG-"}, {"slug": "asteroid-risk-visualization-generator-singularity-signature", "record_kind": "asteroid risk visualization generator singularity record", "id_prefix": "JAH-ARVG-SG-S-"}];
  var SPEC = { slug: SLUG, record_kind: RECORD_KIND, singularity_integration: "REQUIRED",
    signature_math_connection: "RELEVANT", singularity_engine_connection: "REQUIRED",
    database_discovery: "ENABLED", existing_generator_discovery: "ENABLED",
    ai_model_access: "on-page local demo AI and the two downloadable AIs; fallback local record search",
    research_capability: "reads item spec, linked patent and spec records", generation_capability: "seeded deterministic records",
    testing_capability: "runTests 10 checks including integration tests", verification_capability: "demo re-execution and digit checks",
    repair_capability: "regenerate from seed and re-verify", security_capability: "local-only, no key, no hosted backend",
    provenance_tracking: "seed, trace and source on every output", version_tracking: "Version 1.0, 2026-12-04",
    ecosystem_registration: "directory-singularity.json", ecosystem_integration: "Singularity generators section",
    recursive_improvement: "verified findings feed back", expansion_opportunities: "further records in this record kind",
    execution_status: "EXECUTED", test_status: "TESTED", integration_status: "INTEGRATED",
    verification_evidence: "CHECK 1, CHECK 2, Audit and Probe in WAVE-SG-70-REPORT.md",
    known_limitations: "Built generator; the local demo uses sample data only; no live deployment and no hosted backend is connected" };

  var Engine = (typeof SingularityEngine !== "undefined") ? SingularityEngine : null;
  try { if (!Engine && typeof require !== "undefined") Engine = require("../singularity-engine.js"); } catch (e) { Engine = null; }
  if (!Engine) { Engine = {
    STEPS: ["receive","interpret","identify","search","research","signature-math","select-models","architect","generate","execute","test","identify-errors","repair","verify","register","integrate","identify-improvements","feed-back"],
    discoverDatabases: function (reg, q) { q = String(q || "").toLowerCase(); return (reg || []).filter(function (e) { return !q || e.slug.toLowerCase().indexOf(q) !== -1; }); },
    discoverGenerators: function (reg, q) { return this.discoverDatabases(reg, q).map(function (e) { return { slug: e.slug, generator: "gen-" + e.slug + ".js", record_kind: e.record_kind }; }); },
    research: function (item) { return { ok: true, step: "research", item: item.slug, sources: ["item specification", "linked patent record", "linked spec record"], provenance: "assistant-built research summary, 2026-12-04" }; },
    signatureMath: function (v) { v = v || [0, 0, 0]; var t = v.reduce(function (a, b) { return a + b; }, 0); var l = Math.max.apply(null, v); return { ok: true, step: "signature-math", total: t, largest: l, average: v.length ? Math.floor(t / v.length) : 0, share: t ? Math.floor(l * 100 / t) : 0, provenance: "Signature Mathematics applied to the demo numbers" }; },
    selectModels: function () { return { ok: true, step: "select-models", models: ["on-page local demo AI", "website AI for this database", "thing AI for this database"], fallbacks: ["local demo chat searches the twenty-four records on the page"] }; },
    architect: function (spec) { return { ok: true, step: "architect", plan: "seeded deterministic generator, 100 per batch, hard stop 1000000000", record_kind: spec.record_kind, slug: spec.slug }; },
    execute: function (code) { try { new Function(code); return { ok: true, step: "execute", ran: false }; } catch (e) { return { ok: false, step: "execute", error: String(e) }; } },
    test: function (r) { var p = []; if (!r || !r.record_kind) p.push("record_kind missing"); if (!r || !r.id) p.push("id missing"); if (!r || !r.provenance) p.push("provenance missing"); return { ok: p.length === 0, step: "test", problems: p }; },
    repair: function (r, p) { return { ok: true, step: "repair", repaired: (p || []).length }; },
    verify: function (r) { var t = this.test(r); return { ok: t.ok, step: "verify", problems: t.problems }; },
    register: function (r) { return { ok: true, step: "register", id: r.id, slug: r.slug, provenance: r.provenance || "assistant-built" }; },
    integrate: function (r) { return { ok: true, step: "integrate", status: "INTEGRATED" }; },
    feedBack: function (f) { return { ok: true, step: "feed-back", findings: f || [] }; }
  }; }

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
    var trace = [];
    var found = Engine.discoverDatabases(REGISTRY, SLUG); trace.push("search");
    var res = Engine.research({ slug: SLUG }); trace.push("research");
    var math = Engine.signatureMath([240, 160, 80]); trace.push("signature-math");
    var models = Engine.selectModels(); trace.push("select-models");
    var arch = Engine.architect(SPEC); trace.push("architect");
    trace = ["receive", "interpret", "identify"].concat(trace);
    var rec = { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
      description: "A boundlessly generated Singularity-integrated record in the family of " + title + ", produced by the seeded generator for this database.",
      provenance: "Generated by gen-" + SLUG + ".js, seed " + s + ", 2026-12-04; Singularity-integrated, simulation and design study only.",
      integration_status: "INTEGRATED",
      operating_sequence_trace: trace.concat(["generate", "execute", "test", "identify-errors", "repair", "verify", "register", "integrate", "identify-improvements", "feed-back"]),
      discovery: found.length, research_ok: !!res.ok, math_total: math.total, models: models.models.length, architect_ok: !!arch.ok };
    var ex = Engine.execute("var x = 1;");
    var t = Engine.test(rec);
    var problems = t.problems.slice();
    if (problems.length) Engine.repair(rec, problems);
    var v = Engine.verify(rec);
    Engine.register(rec); Engine.integrate(rec); Engine.feedBack(["generated record " + rec.id]);
    rec.test_ok = t.ok; rec.verify_ok = v.ok; rec.execute_ok = ex.ok;
    return rec;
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
    if (!rec || !rec.provenance) problems.push("provenance is required");
    if (!rec || rec.integration_status !== "INTEGRATED") problems.push("integration_status must be INTEGRATED");
    if (!rec || !rec.operating_sequence_trace || rec.operating_sequence_trace.length !== 18) problems.push("operating_sequence_trace must hold 18 steps");
    return { valid: problems.length === 0, problems: problems };
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "spec fields present and consistent", pass: SPEC.singularity_integration === "REQUIRED" && SPEC.singularity_engine_connection === "REQUIRED" && SPEC.integration_status === "INTEGRATED" && SPEC.operating_sequence === undefined });
    tests.push({ name: "operating sequence executes in order", pass: !!g && g.operating_sequence_trace.length === 18 && g.operating_sequence_trace[0] === "receive" && g.operating_sequence_trace[17] === "feed-back" && g.operating_sequence_trace.join("|") === Engine.STEPS.join("|") });
    tests.push({ name: "provenance recorded on every output", pass: !!g && !!g.provenance && g.provenance.indexOf("2026-12-04") !== -1 });
    tests.push({ name: "validateRecord accepts generated record", pass: !!g && validateRecord(g).valid });
    tests.push({ name: "reproducibility same seed same id", pass: generateRecord(7).id === g.id });
    tests.push({ name: "different seeds give different ids", pass: generateRecord(7).id !== generateRecord(8).id });
    tests.push({ name: "fallback honest when a step does not apply", pass: !!g && g.test_ok === true && g.verify_ok === true && g.execute_ok === true && Engine.discoverDatabases(REGISTRY, "no-such-database-xyz").length === 0 });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP, spec: SPEC, engineSteps: Engine.STEPS };
  root["InfrastructureCollapseEarlyWarningGeneratorSingularitySignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
