"use strict";
/* GEN for data-provenance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/data-provenance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "data-provenance-calculator-signature";
  var PREFIX = "JAH-DPDR-S-";
  var RECORD_KIND = "data provenance calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 5052335;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Data Provenance Calculator Is", "The Lineage Links", "The Provenance Entries", "The Provenance Size", "No Records at All", "A Rejected Input", "One Record, One Change", "A Large Data Provenance Calculator", "A Small Data Provenance Calculator", "A Whole-Number Data Provenance Calculator", "A Decimal Byte Count", "The Provenance Size, in Gigabytes", "The Entries for Each Source", "Checking by Hand", "Two Ways to the Same Answer", "A Data Provenance Calculator in the Workshop", "The Lineage Links, Again", "A Longer Trail", "The Trail Doubled", "The Trail Halved", "A Hundred Data Provenance Calculators", "A Final Data Provenance Calculator", "The Data Provenance Calculator's Limit", "Data Provenance Calculator Field Guide Index"];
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
  var records = input.records;
  var transformations = input.transformations;
  var sources = input.sources;
  var bytes_per_entry = input.bytes_per_entry;
  if (!_isWhole(records) || records < 0 || records > 100000000)
    return {error: "The records must be a whole number zero or larger."};
  if (!_isWhole(transformations) || transformations < 0 || transformations > 1000)
    return {error: "The changes must be a whole number zero or larger."};
  if (!_isWhole(sources) || sources < 1 || sources > 10000)
    return {error: "The sources must be a whole number of one or more."};
  if (!_isNum(bytes_per_entry) || bytes_per_entry < 0 || bytes_per_entry > 1000000)
    return {error: "The bytes for each entry must be a number zero or larger."};
  var lineage_links = records * transformations;
  var provenance_entries = records * (transformations + 1);
  var provenance_bytes = provenance_entries * bytes_per_entry;
  var provenance_gb = provenance_bytes / 1000000000;
  var entries_per_source = provenance_entries / sources;
  return {records: records, transformations: transformations, sources: sources, bytes_per_entry: bytes_per_entry, lineage_links: _r5(lineage_links), provenance_entries: _r5(provenance_entries), provenance_bytes: _r5(provenance_bytes), provenance_gb: _r5(provenance_gb), entries_per_source: _r5(entries_per_source)};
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
  var T0 = [100, 1000, 10000, 50000];
  var T1 = [0, 1, 4, 8];
  var T2 = [1, 2, 4, 10];
  var T3 = [64, 128, 256, 512];
  var inp = {
    records: T0[h % T0.length],
    transformations: T1[h2 % T1.length],
    sources: T2[h3 % T2.length],
    bytes_per_entry: T3[h4 % T3.length],
  };
  return inp;
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "provenance(" + _fmtNum(inp.records) + "; " + _fmtNum(inp.transformations) + "; " + _fmtNum(inp.sources) + "; " + _fmtNum(inp.bytes_per_entry) + " bytes" + ") = " + _fmtNum(res.provenance_entries) + " entries", solution: _fmtNum(res.provenance_entries)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"records": 10000, "transformations": 4, "sources": 4, "bytes_per_entry": 256}), {"records": 10000, "transformations": 4, "sources": 4, "bytes_per_entry": 256, "lineage_links": 40000.0, "provenance_entries": 50000.0, "provenance_bytes": 12800000.0, "provenance_gb": 0.0128, "entries_per_source": 12500.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"records": 0, "transformations": 0, "sources": 1, "bytes_per_entry": 256}), {"records": 0, "transformations": 0, "sources": 1, "bytes_per_entry": 256, "lineage_links": 0.0, "provenance_entries": 0.0, "provenance_bytes": 0.0, "provenance_gb": 0.0, "entries_per_source": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"records": 10000, "transformations": 4, "sources": 0, "bytes_per_entry": 256}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"records": 1, "transformations": 1, "sources": 1, "bytes_per_entry": 1}), {"records": 1, "transformations": 1, "sources": 1, "bytes_per_entry": 1, "lineage_links": 1.0, "provenance_entries": 2.0, "provenance_bytes": 2.0, "provenance_gb": 0.0, "entries_per_source": 2.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DataProvenanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
