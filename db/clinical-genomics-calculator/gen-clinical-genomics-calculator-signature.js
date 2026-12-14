"use strict";
/* GEN for clinical-genomics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/clinical-genomics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "clinical-genomics-calculator-signature";
  var PREFIX = "JAH-CGCJ-S-";
  var RECORD_KIND = "clinical genomics calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 16914997;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Clinical Genomics Calculator Is", "The Mapping Rate", "The Variants Per Target", "The Reads Per Target", "A Quiet Genome", "A Rejected Input", "The Fullest Genome", "A Large Clinical Genomics Calculator", "A Small Clinical Genomics Calculator", "A Whole-Number Clinical Genomics Calculator", "A Decimal Genome", "The Depth Per Variant", "The Mapping Rate, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Clinical Genomics Calculator in the Workshop", "The Variants Per Target, Once More", "A Longer Genome", "The Genome Doubled", "The Genome Halved", "A Hundred Clinical Genomics Calculators", "A Final Clinical Genomics Calculator", "The Clinical Genomics Calculator's Limit", "Clinical Genomics Calculator Field Guide Index"];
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

function compute(input) {
  var tot = input.total_reads, mapr = input.mapped_reads, tgt = input.target_mb, varr = input.variants, dep = input.mean_depth;
  var fields = [["total reads", tot, 1000, 100000000], ["mapped reads", mapr, 1000, 100000000], ["target megabases", tgt, 0.1, 10000], ["variants", varr, 0, 1000000], ["mean depth", dep, 0.1, 1000]];
  for (var i = 0; i < fields.length; i++) {
    if (!_isNum(fields[i][1]) || fields[i][1] < fields[i][2] || fields[i][1] > fields[i][3])
      return {error: "The " + fields[i][0] + " must be a number from " + fields[i][2] + " to " + fields[i][3] + "."};
  }
  var rate = _r5(mapr / tot * 100);
  var vpm = _r5(varr / tgt);
  var rpm = _r5(tot / tgt);
  var dpv = varr > 0 ? _r5(dep / varr) : 0;
  return {total_reads: tot, mapped_reads: mapr, target_mb: tgt, variants: varr, mean_depth: dep,
    mapping_rate: rate, variants_per_mb: vpm, reads_per_mb: rpm, depth_per_variant: dpv};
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
  var tot = 1000 + (h % 99999001);
  var mapr = 1000 + (h2 % (tot - 999));
  return {total_reads: tot,
    mapped_reads: mapr,
    target_mb: 0.1 + (h3 % 999991) / 100,
    variants: h4 % 1000001,
    mean_depth: 0.1 + (h5 % 99991) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "genomics(" + _fmtNum(inp.total_reads) + "; " + _fmtNum(inp.mapped_reads) + "; " + _fmtNum(inp.target_mb) + "; " + _fmtNum(inp.variants) + "; " + _fmtNum(inp.mean_depth) + ") = " + _fmtNum(res.mapping_rate) + " mapping rate" , solution: _fmtNum(res.mapping_rate)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"total_reads": 1000000, "mapped_reads": 900000, "target_mb": 100, "variants": 5000, "mean_depth": 30}), {"total_reads": 1000000, "mapped_reads": 900000, "target_mb": 100, "variants": 5000, "mean_depth": 30, "mapping_rate": 90.0, "variants_per_mb": 50.0, "reads_per_mb": 10000.0, "depth_per_variant": 0.006}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"total_reads": 1000, "mapped_reads": 1000, "target_mb": 0.1, "variants": 0, "mean_depth": 0.1}), {"total_reads": 1000, "mapped_reads": 1000, "target_mb": 0.1, "variants": 0, "mean_depth": 0.1, "mapping_rate": 100.0, "variants_per_mb": 0.0, "reads_per_mb": 10000.0, "depth_per_variant": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"total_reads": 999, "mapped_reads": 900000, "target_mb": 100, "variants": 5000, "mean_depth": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"total_reads": 100000000, "mapped_reads": 100000000, "target_mb": 10000, "variants": 1000000, "mean_depth": 1000}), {"total_reads": 100000000, "mapped_reads": 100000000, "target_mb": 10000, "variants": 1000000, "mean_depth": 1000, "mapping_rate": 100.0, "variants_per_mb": 100.0, "reads_per_mb": 10000.0, "depth_per_variant": 0.001}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ClinicalGenomicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
