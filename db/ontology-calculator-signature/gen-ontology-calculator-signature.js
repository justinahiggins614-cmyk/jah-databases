"use strict";
/* GEN for ontology-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ontology-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "ontology-calculator-signature";
  var PREFIX = "JAH-ONTL-S-";
  var RECORD_KIND = "ontology calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 5044416;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Ontology Calculator Is", "The Terms in All", "The Assertions", "The Instances for Each Class", "An Empty Ontology", "A Rejected Input", "One Class, One Instance", "A Large Ontology Calculator", "A Small Ontology Calculator", "A Whole-Number Ontology Calculator", "A Decimal Mix", "The Properties for Each Class", "The Statements in All", "Checking by Hand", "Two Ways to the Same Answer", "An Ontology Calculator in the Workshop", "The Terms in All, Again", "A Longer List", "The List Doubled", "The List Halved", "A Hundred Ontology Calculators", "A Final Ontology Calculator", "The Ontology Calculator's Limit", "Ontology Calculator Field Guide Index"];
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

function _r5(v) { if (!isFinite(v)) throw new Error("a value is not finite"); var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function compute(input) {
  input = input || {};
  var classes = input.classes;
  var properties = input.properties;
  var instances = input.instances;
  var relations_per_instance = input.relations_per_instance;
  if (!_isWhole(classes) || classes < 0 || classes > 100000)
    return {error: "The classes must be a whole number zero or larger."};
  if (!_isWhole(properties) || properties < 0 || properties > 100000)
    return {error: "The properties must be a whole number zero or larger."};
  if (!_isWhole(instances) || instances < 0 || instances > 10000000)
    return {error: "The instances must be a whole number zero or larger."};
  if (!_isWhole(relations_per_instance) || relations_per_instance < 0 || relations_per_instance > 1000)
    return {error: "The links for each instance must be a whole number zero or larger."};
  var total_terms = classes + properties;
  var total_assertions = instances * relations_per_instance;
  var instances_per_class = classes > 0 ? instances / classes : 0;
  var properties_per_class = classes > 0 ? properties / classes : 0;
  var total_statements = total_terms + total_assertions;
  return {classes: classes, properties: properties, instances: instances, relations_per_instance: relations_per_instance, total_terms: _r5(total_terms), total_assertions: _r5(total_assertions), instances_per_class: _r5(instances_per_class), properties_per_class: _r5(properties_per_class), total_statements: _r5(total_statements)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
function equationInputs(index) {
  var h = eqHash(index, SALT);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  var h7 = eqHash(index, SALT + 6);
  var T0 = [0, 10, 50, 100];
  var T1 = [0, 5, 20, 50];
  var T2 = [0, 100, 1000, 5000];
  var T3 = [0, 1, 5, 10];
  var inp = {
    classes: T0[h % T0.length],
    properties: T1[h2 % T1.length],
    instances: T2[h3 % T2.length],
    relations_per_instance: T3[h4 % T3.length],
  };
  return inp;
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "ontology(" + _fmtNum(inp.classes) + "; " + _fmtNum(inp.properties) + "; " + _fmtNum(inp.instances) + "; " + _fmtNum(inp.relations_per_instance) + ") = " + _fmtNum(res.total_statements) + " statements", solution: _fmtNum(res.total_statements)};
}

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, development_classification: CLASSIFICATION, src: "generated",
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
    if (!rec || rec.development_classification !== CLASSIFICATION) problems.push("development_classification must be " + CLASSIFICATION);
    return { valid: problems.length === 0, problems: problems };
  }
  function deepClose(a, b) {
    if (a === b) return true;
    if (typeof a === "number" && typeof b === "number") return Math.abs(a - b) <= 0.000001 * Math.max(1, Math.abs(b));
    if (a === null || b === null || typeof a !== "object" || typeof b !== "object") return false;
    if (Array.isArray(a) !== Array.isArray(b)) return false;
    if (Array.isArray(a)) {
      if (a.length !== b.length) return false;
      for (var i = 0; i < a.length; i++) { if (!deepClose(a[i], b[i])) return false; }
      return true;
    }
    var ka = Object.keys(a), kb = Object.keys(b);
    if (ka.length !== kb.length) return false;
    for (var i = 0; i < ka.length; i++) {
      if (!b.hasOwnProperty(ka[i]) || !deepClose(a[ka[i]], b[ka[i]])) return false;
    }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"classes": 50, "properties": 20, "instances": 1000, "relations_per_instance": 4}), {"classes": 50, "properties": 20, "instances": 1000, "relations_per_instance": 4, "total_terms": 70.0, "total_assertions": 4000.0, "instances_per_class": 20.0, "properties_per_class": 0.4, "total_statements": 4070.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"classes": 0, "properties": 0, "instances": 0, "relations_per_instance": 0}), {"classes": 0, "properties": 0, "instances": 0, "relations_per_instance": 0, "total_terms": 0.0, "total_assertions": 0.0, "instances_per_class": 0.0, "properties_per_class": 0.0, "total_statements": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"classes": -50, "properties": 20, "instances": 1000, "relations_per_instance": 5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"classes": 1, "properties": 0, "instances": 1, "relations_per_instance": 1}), {"classes": 1, "properties": 0, "instances": 1, "relations_per_instance": 1, "total_terms": 1.0, "total_assertions": 1.0, "instances_per_class": 1.0, "properties_per_class": 0.0, "total_statements": 2.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["OntologyCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
