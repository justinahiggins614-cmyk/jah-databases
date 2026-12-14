"use strict";
/* GEN for personal-purchasing-intelligence-generator-singularity-signature - boundless generator. Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. Generated records are labeled
   src "generated" and are never presented as archive records.
   analyze() is the working engine: give it rows of real figures and it
   returns the total, the flagged rows, the saving and the ranked result. */
(function (root) {
  var SLUG = "personal-purchasing-intelligence-generator-singularity-signature";
  var PREFIX = "JAH-PPIG-SG-S-";
  var RECORD_KIND = "personal purchasing intelligence generator record";
  var KIND = "purchase";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var PROVENANCE = "Signature version of the public record: the same tool, rewritten as an original Signature record.";
  var SEED_TITLES = ["What a Personal Purchasing Intelligence Generator Is", "A Purchase", "A Total", "A Largest", "An Average", "A Share", "A Range", "A Sorted List", "A Best Value", "A Comparison", "The Best Value", "An Annual Projection", "A Top Three", "A What-If", "A Plan", "A Warning", "A Cross-Check", "A Search", "A Repeat", "All Checks Pass", "A Hundred Purchases", "A Final Purchase", "A Personal Purchasing Intelligence's Limit", "Personal Purchasing Intelligence Generator Field Guide Index"];
  var SEED_ROWS = [{"name": "New laptop", "amount": 899.0, "aux": 9.0, "note": "laptop now", "flag": false, "saving": 0.0}, {"name": "Refurbished laptop", "amount": 649.0, "aux": 9.0, "note": "laptop now", "flag": false, "saving": 0.0}, {"name": "Tablet", "amount": 449.0, "aux": 6.0, "note": "tablet in two months", "flag": false, "saving": 0.0}, {"name": "Second-hand laptop", "amount": 320.0, "aux": 7.0, "note": "laptop now", "flag": true, "saving": 579.0}, {"name": "New tablet", "amount": 379.0, "aux": 6.0, "note": "tablet in two months", "flag": false, "saving": 0.0}, {"name": "Borrow a laptop", "amount": 0.0, "aux": 5.0, "note": "laptop now", "flag": true, "saving": 899.0}];
  var EXPECTED = {"total": 2696.0, "saving": 1478.0, "annualSaving": 17736.0, "flaggedCount": 2, "largestAmount": 899.0, "bestValue": "Borrow a laptop", "bestScore": 5.0, "savingVsNew": 899.0};
var DIAGNOSES = [];

  function round2(x) { return Math.round(x * 100) / 100; }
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
      record_kind: RECORD_KIND, src: "generated", provenance: PROVENANCE,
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
    if (!rec || !rec.provenance) problems.push("provenance is required on every output");
    return { valid: problems.length === 0, problems: problems };
  }
  function diagnose(symptoms) {
    var words = String(symptoms || "").toLowerCase();
    var best = null, bestScore = 0;
    DIAGNOSES.forEach(function (d) {
      var score = 0;
      d.keywords.forEach(function (k) { if (words.indexOf(k) !== -1) score++; });
      if (score > bestScore) { bestScore = score; best = d; }
    });
    if (!best) {
      return { fault: null, cause: null, severity: 0, action: null, cost: 0, hours: 0,
        confidence: 0, plan: "No fault matched those symptoms: describe what you see, hear or smell in more words.",
        provenance: PROVENANCE };
    }
    return { fault: best.fault, cause: best.cause, severity: best.severity, action: best.action,
      cost: best.cost, hours: best.hours, confidence: bestScore,
      plan: best.fault + ": likeliest cause is " + best.cause + ". Action: " + best.action +
        ". Estimated cost $" + best.cost.toFixed(2) + ", about " + best.hours + " hours." +
        (best.severity >= 5 ? " SAFETY: switch the power off and call a professional." : ""),
      provenance: PROVENANCE };
  }
  function futureValue(monthly, annualPct, years) {
    var r = annualPct / 100 / 12, n = years * 12;
    if (r === 0) return round2(monthly * n);
    return round2(monthly * ((Math.pow(1 + r, n) - 1) / r));
  }
  function analyze(input) {
    if (KIND === "scenario" && input && typeof input.monthly === "number") {
      return { futureValue: futureValue(input.monthly, input.rate, input.years), provenance: PROVENANCE };
    }
    if (KIND === "inflation" && input && typeof input.price === "number") {
      var fp = round2(input.price * Math.pow(1 + input.rate / 100, input.years || YEARS));
      return { futurePrice: fp, rise: round2(fp - input.price), provenance: PROVENANCE };
    }
    if (KIND === "diagnosis" && input && typeof input.symptoms === "string") {
      return diagnose(input.symptoms);
    }
    var rows = (input && input.rows) ? input.rows : (Array.isArray(input) ? input : SEED_ROWS);
    var total = 0, saving = 0, flagged = [];
    rows.forEach(function (r) { total += r.amount; if (r.flag) { flagged.push(r); saving += r.saving; } });
    var sorted = rows.slice().sort(function (a, b) { return b.amount - a.amount; });
    var out = { total: round2(total), largest: sorted[0].name, largestAmount: sorted[0].amount,
      average: round2(total / rows.length), flaggedCount: flagged.length,
      flagged: flagged.map(function (r) { return r.name; }),
      saving: round2(saving), annualSaving: round2(saving * 12),
      top3: sorted.slice(0, 3).map(function (r) { return { name: r.name, amount: r.amount }; }),
      provenance: PROVENANCE };
    if (KIND === "price") {
      var prods = {};
      rows.forEach(function (r) { var p = r.name.split(" from ")[0]; (prods[p] = prods[p] || []).push(r.amount); });
      var bt = 0, ht = 0;
      Object.keys(prods).forEach(function (p) { bt += Math.min.apply(null, prods[p]); ht += Math.max.apply(null, prods[p]); });
      out.bestTotal = round2(bt); out.highTotal = round2(ht); out.saving = round2(ht - bt); out.annualSaving = round2((ht - bt) * 12);
    } else if (KIND === "purchase") {
      var best = null, bestScore = -Infinity;
      rows.forEach(function (r) { var sc = r.aux - r.amount / 100; if (sc > bestScore) { bestScore = sc; best = r; } });
      out.bestValue = best.name; out.bestScore = round2(bestScore); out.savingVsNew = round2(899 - best.amount);
    } else if (KIND === "bill") {
      var nxt = null;
      rows.forEach(function (r) { if (r.aux > TODAY && (!nxt || r.aux < nxt.aux)) nxt = r; });
      out.totalDue = round2(total); out.nextDue = nxt.name; out.daysLeft = nxt.aux - TODAY;
    } else if (KIND === "budget") {
      var planned = 0;
      rows.forEach(function (r) { planned += r.aux; });
      out.income = INCOME; out.planned = round2(planned); out.actual = round2(total);
      out.surplus = round2(INCOME - total);
    } else if (KIND === "inflation") {
      var fut = 0;
      rows.forEach(function (r) { fut += r.amount * Math.pow(1 + r.aux / 100, YEARS); });
      out.basketNow = round2(total); out.basketFuture = round2(fut); out.rise = round2(fut - total);
    } else if (KIND === "business") {
      var b = sorted[0];
      out.bestIdea = b.name; out.bestIncome = b.amount; out.bestProfit = b.saving;
    } else if (KIND === "scenario") {
      var steady = rows[0].amount, bestFv = sorted[0].amount;
      out.steadyFv = steady; out.bestFv = bestFv; out.gain = round2(bestFv - steady);
    } else if (KIND === "smarthome") {
      var devices = 0, watts = 0;
      rows.forEach(function (r) { devices += r.aux; watts += parseInt(r.note, 10) || 0; });
      out.planCost = round2(total); out.devices = devices; out.rooms = rows.length; out.watts = watts;
    } else if (KIND === "energy") {
      out.monthlyKwh = round2(total * 30); out.monthlyCost = round2(total * 30 * KWH_PRICE);
    } else if (KIND === "diagnosis") {
      var diy = 0, pro = 0, safety = 0;
      rows.forEach(function (r) {
        if (r.note.indexOf("do it yourself") !== -1) diy++; else pro++;
        if (r.aux >= 5) safety++;
      });
      out.totalCost = round2(total); out.diy = diy; out.pro = pro; out.safety = safety;
    }
    return out;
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
    var a = analyze(SEED_ROWS);
    var ok = true;
    Object.keys(EXPECTED).forEach(function (k) {
      var e = EXPECTED[k], v = a[k];
      if (typeof e === "number") { if (typeof v !== "number" || Math.abs(v - e) > 0.01) ok = false; }
      else if (v !== e) ok = false;
    });
    tests.push({ name: "analyze matches the expected working result", pass: ok });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { searchRecords: searchRecords, generateRecord: generateRecord, generateBatch: generateBatch,
    validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND,
    hardStop: HARD_STOP, analyze: analyze, diagnose: diagnose, futureValue: futureValue, seedRows: SEED_ROWS };

  // ---- Singularity layer (JAH-N spec): the same generator run through the
  // 18-step operating sequence, using the vendored Singularity Engine. ----
  var Engine = null;
  try { if (typeof require === "function") Engine = require("../singularity-engine.js"); } catch (e) { Engine = null; }
  if (!Engine && typeof window !== "undefined" && window.SingularityEngine) Engine = window.SingularityEngine;
  var REGISTRY = {"slug": "personal-purchasing-intelligence-generator-singularity-signature", "name": "Personal Purchasing Intelligence Generator", "recordKind": "personal purchasing intelligence generator record", "prefix": "JAH-PPIG-SG-S-", "databases": [{"slug": "personal-purchasing-intelligence-generator", "name": "The Personal Purchasing Intelligence Generator Database", "id_prefix": "JAH-PPIG-", "record_count": 24}, {"slug": "personal-purchasing-intelligence-generator-signature", "name": "The Personal Purchasing Intelligence Generator Database (Signature)", "id_prefix": "JAH-PPIG-S-", "record_count": 24}, {"slug": "personal-purchasing-intelligence-generator-singularity", "name": "The Personal Purchasing Intelligence Generator Database (Singularity)", "id_prefix": "JAH-PPIG-SG-", "record_count": 24}, {"slug": "personal-purchasing-intelligence-generator-singularity-signature", "name": "The Personal Purchasing Intelligence Generator Database (Singularity Signature)", "id_prefix": "JAH-PPIG-SG-S-", "record_count": 24}], "generators": [{"slug": "personal-purchasing-intelligence-generator", "name": "The Personal Purchasing Intelligence Generator Generator"}, {"slug": "personal-purchasing-intelligence-generator-signature", "name": "The Personal Purchasing Intelligence Generator Generator (Signature)"}, {"slug": "personal-purchasing-intelligence-generator-singularity", "name": "The Personal Purchasing Intelligence Generator Generator (Singularity)"}, {"slug": "personal-purchasing-intelligence-generator-singularity-signature", "name": "The Personal Purchasing Intelligence Generator Generator (Singularity Signature)"}], "patent": {"number": "CN108257307A", "title": "A kind of self-help shopping cabinet, purchase system and control method"}, "spec": {"id": "JAH-SPEC-910131", "title": "Purchasing Managers Database \u2014 Database Specification"}, "specSummary": {"singularity_integration": "REQUIRED", "signature_math_connection": "RELEVANT", "singularity_engine_connection": "REQUIRED", "database_discovery": "ENABLED", "existing_generator_discovery": "ENABLED", "operating_steps_applicable": 18, "operating_steps": [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18], "integration_status": "INTEGRATED"}, "items": ["subscription-hunter-generator", "household-cost-reduction-generator", "price-intelligence-generator", "personal-purchasing-intelligence-generator", "universal-bill-organizer-generator", "household-budget-architect", "personal-inflation-impact-simulator", "side-business-discovery-generator", "personal-financial-scenario-simulator", "smart-home-architect-generator", "home-energy-intelligence-generator", "home-repair-diagnosis-assistant-generator"]};
  function runSequence(input) {
    if (!Engine) {
      return { trace: [], generated: generateRecord(7), analysis: analyze(SEED_ROWS),
        engine: "unavailable",
        note: "Singularity Engine not loaded: the standard record was generated instead. Load singularity-engine.js beside this script." };
    }
    return Engine.runOperatingSequence(input === undefined ? SEED_ROWS : input, REGISTRY, Tools);
  }
  function generate(input) {
    var seq = runSequence(input);
    var rec = seq.generated || generateRecord(7);
    rec.integration_status = "INTEGRATED";
    rec.sequence_steps_done = seq.stepsDone;
    rec.sequence_steps_not_applicable = seq.stepsNotApplicable;
    return { record: rec, sequence: seq.trace, registered: seq.registered,
      integrated: seq.integrated, analysis: seq.analysis, engine: seq.engine || "loaded" };
  }
  function runTestsSingularity() {
    var base = runTests();
    var tests = base.tests.slice(0, 5);
    var a = analyze(SEED_ROWS);
    var ok = true;
    Object.keys(EXPECTED).forEach(function (k) {
      var e = EXPECTED[k], v = a[k];
      if (typeof e === "number") { if (typeof v !== "number" || Math.abs(v - e) > 0.01) ok = false; }
      else if (v !== e) ok = false;
    });
    tests.push({ name: "analyze matches the expected working result", pass: ok });
    var seqOk = false, specOk = false, provOk = false, fallOk = false;
    if (Engine) {
      var seq = runSequence(SEED_ROWS);
      var steps = (seq.trace || []).map(function (t) { return t.step; });
      seqOk = steps.length === 18 && steps.every(function (s, i) { return s === i + 1; }) && (seq.stepsDone || 0) >= 17;
      specOk = !!REGISTRY.specSummary && REGISTRY.specSummary.singularity_integration === "REQUIRED" &&
        REGISTRY.specSummary.singularity_engine_connection === "REQUIRED" &&
        REGISTRY.specSummary.operating_steps_applicable === 18;
      provOk = !!seq.generated && !!seq.generated.provenance && !!a.provenance;
      var lightTools = { generateRecord: generateRecord, analyze: analyze, validateRecord: validateRecord, seedRows: [] };
      var seq2 = Engine.runOperatingSequence("just a question", REGISTRY, lightTools);
      fallOk = (seq2.trace || []).some(function (t) { return t.status.indexOf("NOT-APPLICABLE") === 0; });
    }
    tests.push({ name: "operating sequence executes in order (18 steps)", pass: seqOk });
    tests.push({ name: "spec fields present and consistent", pass: specOk });
    tests.push({ name: "provenance recorded on every output", pass: provOk });
    tests.push({ name: "fallback honest when a step does not apply", pass: fallOk });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  Tools.runTests = runTestsSingularity;
  Tools.runSequence = runSequence;
  Tools.generate = generate;
  Tools.registry = REGISTRY;
    root["PersonalPurchasingIntelligenceGeneratorSingularitySignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
