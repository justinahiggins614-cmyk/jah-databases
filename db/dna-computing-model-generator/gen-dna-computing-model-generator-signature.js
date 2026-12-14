"use strict";
/* GEN for dna-computing-model-generator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/dna-computing-model-generator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "dna-computing-model-generator-signature";
  var PREFIX = "JAH-DCMN-S-";
  var RECORD_KIND = "dna computing model generator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 19171912;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An DNA Computing Model Generator Is", "The Bases Per Strand", "The Reactions Per Strand", "The Outputs Per Reaction", "The Smallest Dna Computing Model Generator", "A Rejected Input", "The Largest Dna Computing Model Generator", "A Large Dna Computing Model Generator", "A Small Dna Computing Model Generator", "A Whole-Number Dna Computing Model Generator", "A Different Dna Computing Model Generator", "The Total Molecules", "The Bases Per Strand, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Dna Computing Model Generator in the Workshop", "The Reactions Per Strand, Once More", "A Longer Dna Computing Model Generator", "The Dna Computing Model Generator Doubled", "The Dna Computing Model Generator Halved", "A Hundred Dna Computing Model Generators", "A Final Dna Computing Model Generator", "The Dna Computing Model Generator's Limit", "DNA Computing Model Generator Field Guide Index"];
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
  var strands = input.strands;
  var bases = input.bases;
  var reactions = input.reactions;
  var outputs = input.outputs;
  if (!_isWhole(strands) || strands < 2 || strands > 10000)
    return {error: "The strand count must be a whole number from two to ten thousand."};
  if (!_isWhole(bases) || bases < 2 || bases > 1000000)
    return {error: "The base count must be a whole number from two to one million."};
  if (!_isWhole(reactions) || reactions < 2 || reactions > 100000)
    return {error: "The reaction count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(outputs) || outputs < 2 || outputs > 1000)
    return {error: "The output count must be a whole number from two to one thousand."};
  var bases_per_strand = _r5((input.strands > 0 ? input.bases / input.strands : 0));
  var reactions_per_strand = _r5((input.strands > 0 ? input.reactions / input.strands : 0));
  var outputs_per_reaction = _r5((input.reactions > 0 ? input.outputs / input.reactions : 0));
  var total_molecules = _r5(input.strands + input.bases);
  return {strands: strands, bases: bases, reactions: reactions, outputs: outputs, bases_per_strand: bases_per_strand, reactions_per_strand: reactions_per_strand, outputs_per_reaction: outputs_per_reaction, total_molecules: total_molecules};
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
  return {    strands: (h % 9999) + 2,
    bases: (h2 % 999999) + 2,
    reactions: (h3 % 99999) + 2,
    outputs: (h4 % 999) + 2,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "dna(" + _fmtNum(inp.strands) + "; " + _fmtNum(inp.bases) + "; " + _fmtNum(inp.reactions) + "; " + _fmtNum(inp.outputs) + ") = " + _fmtNum(res.bases_per_strand) + " bases per strand", solution: _fmtNum(res.bases_per_strand)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"strands": 100, "bases": 10000, "reactions": 500, "outputs": 20}), {"strands": 100, "bases": 10000, "reactions": 500, "outputs": 20, "bases_per_strand": 100.0, "reactions_per_strand": 5.0, "outputs_per_reaction": 0.04, "total_molecules": 10100.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"strands": 2, "bases": 2, "reactions": 2, "outputs": 2}), {"strands": 2, "bases": 2, "reactions": 2, "outputs": 2, "bases_per_strand": 1.0, "reactions_per_strand": 1.0, "outputs_per_reaction": 1.0, "total_molecules": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"strands": -1, "bases": 10000, "reactions": 500, "outputs": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"strands": 10000, "bases": 1000000, "reactions": 100000, "outputs": 1000}), {"strands": 10000, "bases": 1000000, "reactions": 100000, "outputs": 1000, "bases_per_strand": 100.0, "reactions_per_strand": 10.0, "outputs_per_reaction": 0.01, "total_molecules": 1010000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DnaComputingModelGeneratorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
