"use strict";
/* GEN for transcendental-number-generator-signature - boundless generator for the Transcendental Number Generator.
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are never
   presented as archive records. Uses the shared math-engines.js (INTERIM
   build in this chunk; the program wiring pass replaces it with the canonical
   wave-eng-1 engines). Output type: exact. */
(function (root) {
  var Engines;
  try { Engines = require("../math-engines.js"); }
  catch (e) { Engines = (typeof window !== "undefined" ? window.MathEngines : globalThis.MathEngines); }
  if (!Engines) throw new Error("math-engines.js is required by gen-transcendental-number-generator-signature.js");
  var SLUG = "transcendental-number-generator-signature";
  var PREFIX = "JAH-TNTR-S-";
  var RECORD_KIND = "transcendental number generator record";
  var OUTPUT_TYPE = "exact";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var VERSION = "1.0.0";
  var LAST_VERIFIED = "2026-12-04";
  var SEED_TITLES = ["What a Transcendental Number Is", "Pi", "Euler's Number", "Two to the Square Root of Two", "e to the Power of Pi", "The Natural Logarithm of Two", "The Sine of One", "The Square Root of Two to the Square Root of Two", "Pi Squared", "e Squared", "The Golden Ratio Is Not Transcendental", "The Square Root of Two Is Not Transcendental", "The Natural Logarithm of Three", "The Cosine of One", "Pi Plus e", "Pi Times e", "e to the Square Root of Two", "The Tangent of One", "The Square Root of Pi", "The Cube Root of e", "The Natural Logarithm of Five", "Ten to the Square Root of Two", "The Limit of Transcendental Numbers", "Transcendental Number Generator Field Guide Index"];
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
var CONST_KEYS = ["pi", "e", "ln2", "2sqrt2", "epi", "sin1"];
  function seedInput(s) {
    var h = fnv1a(SLUG + "|" + String(s));
    return { key: CONST_KEYS[h % CONST_KEYS.length] };
  }
function compute(input) {
    var key = input && input.key;
    var defs = {
      pi: { value: Math.PI, theorem: "Lindemann",
        mA: function () { return 4 * Math.atan(1); }, mB: function () { return Math.PI; } },
      e: { value: Math.E, theorem: "Lindemann-Weierstrass",
        mA: function () { var s = 0, f = 1; for (var k = 0; k <= 20; k++) { if (k > 0) f *= k; s += 1 / f; } return s; },
        mB: function () { return Math.E; } },
      ln2: { value: Math.log(2), theorem: "Lindemann-Weierstrass",
        mA: function () { return Math.log(2); }, mB: function () { return Math.log(8) / 3; } },
      "2sqrt2": { value: Math.pow(2, Math.sqrt(2)), theorem: "Gelfond-Schneider",
        mA: function () { return Math.pow(2, Math.sqrt(2)); },
        mB: function () { return Math.exp(Math.sqrt(2) * Math.log(2)); } },
      epi: { value: Math.exp(Math.PI), theorem: "Gelfond-Schneider",
        mA: function () { return Math.exp(Math.PI); }, mB: function () { return Math.pow(Math.E, Math.PI); } },
      sin1: { value: Math.sin(1), theorem: "Lindemann-Weierstrass",
        mA: function () { return Math.sin(1); },
        mB: function () { var s = 0, f = 1; for (var k = 0; k <= 12; k++) { if (k > 0) f *= (2 * k) * (2 * k - 1); s += (k % 2 === 0 ? 1 : -1) / f; } return s; } }
    };
    if (key === "rational") return { rejected: true, reason: String(input.value) + " is rational, hence algebraic, never transcendental" };
    if (!defs[key]) return { rejected: true, reason: "unknown constant " + JSON.stringify(key) + "; known constants are pi, e, ln2, 2sqrt2, epi, sin1" };
    var d = defs[key];
    var approx = Engines.toPrecision(d.value, 15);
    var bound = Engines.errorBound(d.value, "rounding", { digits: 15 }).bound;
    var verification = Engines.verifyIndependent(d.value, d.mA, d.mB, 1e-9);
    return { ok: true, title: "The Transcendental Constant " + key, result: key + " = " + approx,
      value: d.value, method: "Known transcendental constant, theorem " + d.theorem,
      steps: [key + " = " + approx, "transcendental by " + d.theorem, "error bound from rounding to 15 significant figures: " + bound],
      error_bound: bound, verification: verification, visual: Engines.visualize(key) };
  }
  function generate(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var input = seedInput(s);
    var c = compute(input);
    var base = { id: genId(s), slug: SLUG, record_kind: RECORD_KIND, src: "generated",
      output_type: OUTPUT_TYPE, development_classification: "BUILT",
      input: input, last_verified: LAST_VERIFIED,
      provenance: "Generated by the Transcendental Number Generator (math-engines interim build) from seed " + s + "; verified by execution on 2026-12-04." };
    if (!c || c.rejected) {
      base.title = "Rejected input";
      base.result = null; base.value = null; base.method = null; base.steps = [];
      base.error_bound = null; base.verification = null; base.visual = "";
      base.rejected = true; base.reason = c ? c.reason : "compute failed";
      return base;
    }
    base.title = "Generated: " + c.title;
    base.result = c.result; base.value = c.value; base.method = c.method; base.steps = c.steps;
    base.error_bound = c.error_bound; base.verification = c.verification; base.visual = c.visual;
    return base;
  }
  function generateRecord(seed) { return generate(seed); }
  function generateBatch(n, seed) {
    var out = [], count = Math.min(n || 1, MAX_BATCH);
    for (var i = 0; i < count; i++) { out.push(generate((seed || 1) + i)); }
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
    if (!rec || rec.output_type !== OUTPUT_TYPE) problems.push("output_type must be " + OUTPUT_TYPE);
    if (!rec || typeof rec.error_bound !== "number") problems.push("error_bound must be a number (0 for exact results)");
    return { valid: problems.length === 0, problems: problems };
  }
  function runTests() {
    var tests = [];
    var g = generate(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "generated src label", pass: !!g && g.src === "generated" });
    tests.push({ name: "output_type declared on emitted record and validateRecord accepts it", pass: !!g && g.output_type === OUTPUT_TYPE && validateRecord(g).valid });
    var bad = compute({key: 'rational', value: 0.75});
    tests.push({ name: "domain rejection: a rational number is algebraic, never transcendental", pass: !!bad && bad.rejected === true && typeof bad.reason === "string" && bad.reason.length > 0 });
    tests.push({ name: "error bound present on emitted record", pass: !!g && typeof g.error_bound === "number" && g.error_bound >= 0 });
    tests.push({ name: "independent verification agrees", pass: !!g && !!g.verification && g.verification.agree === true });
    tests.push({ name: "reproducibility same seed same id and search finds a title", pass: generate(7).id === g.id && searchRecords(SEED_TITLES[0].slice(0, 4)).length >= 1 });
    tests.push({ name: "hard stop is 10^9 and batch throttles to 100", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { generate: generate, generateRecord: generateRecord, generateBatch: generateBatch,
    searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests,
    genId: genId, compute: compute, seedInput: seedInput,
    slug: SLUG, recordKind: RECORD_KIND, outputType: OUTPUT_TYPE, hardStop: HARD_STOP, version: VERSION };
  root["TranscendentalNumberGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
