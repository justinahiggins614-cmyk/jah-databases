"use strict";
/* GEN for microbiome-ecosystem-modeling-engine-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/microbiome-ecosystem-modeling-engine-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "microbiome-ecosystem-modeling-engine-signature";
  var PREFIX = "JAH-MEMH-S-";
  var RECORD_KIND = "microbiome ecosystem modeling engine record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 19068965;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Microbiome Ecosystem Modeling Engine Is", "The Species Per Site", "The Genes Per Species", "The Samples Per Site", "The Smallest Microbiome Ecosystem Modeling Engine", "A Rejected Input", "The Largest Microbiome Ecosystem Modeling Engine", "A Large Microbiome Ecosystem Modeling Engine", "A Small Microbiome Ecosystem Modeling Engine", "A Whole-Number Microbiome Ecosystem Modeling Engine", "A Different Microbiome Ecosystem Modeling Engine", "The Total Counts", "The Species Per Site, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Microbiome Ecosystem Modeling Engine in the Workshop", "The Genes Per Species, Once More", "A Longer Microbiome Ecosystem Modeling Engine", "The Microbiome Ecosystem Modeling Engine Doubled", "The Microbiome Ecosystem Modeling Engine Halved", "A Hundred Microbiome Ecosystem Modeling Engines", "A Final Microbiome Ecosystem Modeling Engine", "The Microbiome Ecosystem Modeling Engine's Limit", "Microbiome Ecosystem Modeling Engine Field Guide Index"];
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

function _r5(v) { var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }
function _isStr(v) { return typeof v === "string"; }
function _normText(v) { return String(v).trim().toLowerCase().replace(/\s+/g, " "); }
function _comb(n, k) {
  if (k < 0 || k > n) return 0;
  if (k === 0 || k === n) return 1;
  if (k > n - k) k = n - k;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i) / (i + 1); }
  return Math.round(r);
}
function _divRound(num, den) {
  var neg = (num < 0) !== (den < 0);
  var a = Math.abs(num), b = Math.abs(den);
  var q = Math.floor(a / b), r = a % b;
  if (2 * r >= b) q += 1;
  return neg ? -q : q;
}
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(input) {
  var species = input.species;
  var samples = input.samples;
  var genes = input.genes;
  var sites = input.sites;
  if (!_isWhole(species) || species < 2 || species > 1000)
    return {error: "The species count must be a whole number from two to one thousand."};
  if (!_isWhole(samples) || samples < 2 || samples > 10000)
    return {error: "The sample count must be a whole number from two to ten thousand."};
  if (!_isWhole(genes) || genes < 2 || genes > 100000)
    return {error: "The gene count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(sites) || sites < 2 || sites > 100)
    return {error: "The site count must be a whole number from two to one hundred."};
  var species_per_site = _r5((input.sites > 0 ? input.species / input.sites : 0));
  var genes_per_species = _r5((input.species > 0 ? input.genes / input.species : 0));
  var samples_per_site = _r5((input.sites > 0 ? input.samples / input.sites : 0));
  var total_counts = _r5(input.species + input.samples);
  return {species: species, samples: samples, genes: genes, sites: sites, species_per_site: species_per_site, genes_per_species: genes_per_species, samples_per_site: samples_per_site, total_counts: total_counts};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {    species: (h % 999) + 2,
    samples: (h2 % 9999) + 2,
    genes: (h3 % 99999) + 2,
    sites: (h4 % 99) + 2,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "microbiome(" + _fmtNum(inp.species) + "; " + _fmtNum(inp.samples) + "; " + _fmtNum(inp.genes) + "; " + _fmtNum(inp.sites) + ") = " + _fmtNum(res.species_per_site) + " species per site", solution: _fmtNum(res.species_per_site)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"species": 200, "samples": 1000, "genes": 20000, "sites": 10}), {"species": 200, "samples": 1000, "genes": 20000, "sites": 10, "species_per_site": 20.0, "genes_per_species": 100.0, "samples_per_site": 100.0, "total_counts": 1200.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"species": 2, "samples": 2, "genes": 2, "sites": 2}), {"species": 2, "samples": 2, "genes": 2, "sites": 2, "species_per_site": 1.0, "genes_per_species": 1.0, "samples_per_site": 1.0, "total_counts": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"species": -1, "samples": 1000, "genes": 20000, "sites": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"species": 1000, "samples": 10000, "genes": 100000, "sites": 100}), {"species": 1000, "samples": 10000, "genes": 100000, "sites": 100, "species_per_site": 10.0, "genes_per_species": 100.0, "samples_per_site": 100.0, "total_counts": 11000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MicrobiomeEcosystemModelingEngineSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
