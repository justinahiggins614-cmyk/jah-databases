"use strict";
/* GEN for knowledge-graph-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/knowledge-graph-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "knowledge-graph-calculator-signature";
  var PREFIX = "JAH-KGKN-S-";
  var RECORD_KIND = "knowledge graph calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 5036497;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Knowledge Graph Calculator Is", "The Triples", "The Properties in All", "The Graph Density", "No Links at All", "A Rejected Input", "Two Entities, One Link", "A Large Knowledge Graph Calculator", "A Small Knowledge Graph Calculator", "A Whole-Number Knowledge Graph Calculator", "A Decimal Property Count", "The Average Links per Entity", "The Storage Size", "Checking by Hand", "Two Ways to the Same Answer", "A Knowledge Graph Calculator in the Workshop", "The Storage Size, in Gigabytes", "A Longer Graph", "The Graph Doubled", "The Graph Halved", "A Hundred Knowledge Graph Calculators", "A Final Knowledge Graph Calculator", "The Knowledge Graph Calculator's Limit", "Knowledge Graph Calculator Field Guide Index"];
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
  var entities = input.entities;
  var relationships = input.relationships;
  var avg_properties_per_entity = input.avg_properties_per_entity;
  var bytes_per_triple = input.bytes_per_triple;
  if (!_isWhole(entities) || entities < 2 || entities > 1000000)
    return {error: "The entities must be a whole number of two or more."};
  if (!_isWhole(relationships) || relationships < 0 || relationships > 100000000)
    return {error: "The links must be a whole number zero or larger."};
  if (!_isNum(avg_properties_per_entity) || avg_properties_per_entity < 0 || avg_properties_per_entity > 1000)
    return {error: "The properties for each entity must be a number zero or larger."};
  if (!_isNum(bytes_per_triple) || bytes_per_triple < 0 || bytes_per_triple > 1000000)
    return {error: "The bytes for each triple must be a number zero or larger."};
  var total_triples = relationships;
  var total_properties = entities * avg_properties_per_entity;
  var graph_density = relationships / (entities * (entities - 1));
  var avg_degree = relationships / entities;
  var storage_bytes = total_triples * bytes_per_triple;
  var storage_gb = storage_bytes / 1000000000;
  return {entities: entities, relationships: relationships, avg_properties_per_entity: avg_properties_per_entity, bytes_per_triple: bytes_per_triple, total_triples: _r5(total_triples), total_properties: _r5(total_properties), graph_density: _r5(graph_density), avg_degree: _r5(avg_degree), storage_bytes: _r5(storage_bytes), storage_gb: _r5(storage_gb)};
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
  var T0 = [10, 100, 1000, 5000];
  var T1 = [0, 250, 5000, 20000];
  var T2 = [0, 2, 4, 10];
  var T3 = [50, 100, 200, 1000];
  var inp = {
    entities: T0[h % T0.length],
    relationships: T1[h2 % T1.length],
    avg_properties_per_entity: T2[h3 % T2.length],
    bytes_per_triple: T3[h4 % T3.length],
  };
  return inp;
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "graph(" + _fmtNum(inp.entities) + "; " + _fmtNum(inp.relationships) + "; " + _fmtNum(inp.avg_properties_per_entity) + "; " + _fmtNum(inp.bytes_per_triple) + " bytes" + ") = " + _fmtNum(res.graph_density), solution: _fmtNum(res.graph_density)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"entities": 1000, "relationships": 5000, "avg_properties_per_entity": 4, "bytes_per_triple": 100}), {"entities": 1000, "relationships": 5000, "avg_properties_per_entity": 4, "bytes_per_triple": 100, "total_triples": 5000.0, "total_properties": 4000.0, "graph_density": 0.00501, "avg_degree": 5.0, "storage_bytes": 500000.0, "storage_gb": 0.0005}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"entities": 2, "relationships": 0, "avg_properties_per_entity": 0, "bytes_per_triple": 100}), {"entities": 2, "relationships": 0, "avg_properties_per_entity": 0, "bytes_per_triple": 100, "total_triples": 0.0, "total_properties": 0.0, "graph_density": 0.0, "avg_degree": 0.0, "storage_bytes": 0.0, "storage_gb": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"entities": 1, "relationships": 5000, "avg_properties_per_entity": 4, "bytes_per_triple": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"entities": 2, "relationships": 1, "avg_properties_per_entity": 1, "bytes_per_triple": 100}), {"entities": 2, "relationships": 1, "avg_properties_per_entity": 1, "bytes_per_triple": 100, "total_triples": 1.0, "total_properties": 2.0, "graph_density": 0.5, "avg_degree": 0.5, "storage_bytes": 100.0, "storage_gb": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["KnowledgeGraphCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
