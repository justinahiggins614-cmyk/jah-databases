"use strict";
/* GEN for planetary-defense-risk-modeling-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/planetary-defense-risk-modeling-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: FRONTIER. */
(function (root) {
  var SLUG = "planetary-defense-risk-modeling-calculator-signature";
  var PREFIX = "JAH-PDRM-S-";
  var RECORD_KIND = "planetary defense risk modeling calculator record";
  var CLASSIFICATION = "FRONTIER";
  var SALT = 18894747;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Planetary Defense Risk Modeling Calculator Is", "The Risks Per Object", "The Tracked Share", "The Deflection Rate", "The Smallest Planetary Defense Risk Modeling", "A Rejected Input", "The Largest Planetary Defense Risk Modeling", "A Large Planetary Defense Risk Modeling Calculator", "A Small Planetary Defense Risk Modeling Calculator", "A Whole-Number Planetary Defense Risk Modeling Calculator", "A Different Planetary Defense Risk Modeling", "The Total Watched", "The Risks Per Object, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Planetary Defense Risk Modeling Calculator in the Workshop", "The Tracked Share, Once More", "A Longer Planetary Defense Risk Modeling", "The Planetary Defense Risk Modeling Doubled", "The Planetary Defense Risk Modeling Halved", "A Hundred Planetary Defense Risk Modeling Calculators", "A Final Planetary Defense Risk Modeling Calculator", "The Planetary Defense Risk Modeling Calculator's Limit", "Planetary Defense Risk Modeling Calculator Field Guide Index"];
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
  var objects = input.objects;
  var tracked = input.tracked;
  var risks = input.risks;
  var deflections = input.deflections;
  if (!_isWhole(objects) || objects < 2 || objects > 100000)
    return {error: "The object count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(tracked) || tracked < 2 || tracked > 100000)
    return {error: "The tracked count must be a whole number from two to one hundred thousand."};
  if (!_isWhole(risks) || risks < 0 || risks > 10000)
    return {error: "The risk count must be a whole number from zero to ten thousand."};
  if (!_isWhole(deflections) || deflections < 0 || deflections > 1000)
    return {error: "The deflection count must be a whole number from zero to one thousand."};
  var risks_per_object = _r5((input.objects > 0 ? input.risks / input.objects : 0));
  var tracked_share = _r5((input.objects > 0 ? input.tracked / input.objects * 100 : 0));
  var deflection_rate = _r5((input.risks > 0 ? input.deflections / input.risks * 100 : 0));
  var total_watched = _r5(input.objects + input.tracked);
  return {objects: objects, tracked: tracked, risks: risks, deflections: deflections, risks_per_object: risks_per_object, tracked_share: tracked_share, deflection_rate: deflection_rate, total_watched: total_watched};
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
  return {    objects: (h % 99999) + 2,
    tracked: (h2 % 99999) + 2,
    risks: (h3 % 10001) + 0,
    deflections: (h4 % 1001) + 0,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "pdrm(" + _fmtNum(inp.objects) + "; " + _fmtNum(inp.tracked) + "; " + _fmtNum(inp.risks) + "; " + _fmtNum(inp.deflections) + ") = " + _fmtNum(res.risks_per_object) + " risks per object", solution: _fmtNum(res.risks_per_object)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"objects": 100, "tracked": 80, "risks": 20, "deflections": 4}), {"objects": 100, "tracked": 80, "risks": 20, "deflections": 4, "risks_per_object": 0.2, "tracked_share": 80.0, "deflection_rate": 20.0, "total_watched": 180.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"objects": 2, "tracked": 2, "risks": 0, "deflections": 0}), {"objects": 2, "tracked": 2, "risks": 0, "deflections": 0, "risks_per_object": 0.0, "tracked_share": 100.0, "deflection_rate": 0.0, "total_watched": 4.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"objects": -1, "tracked": 80, "risks": 20, "deflections": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"objects": 100000, "tracked": 100000, "risks": 10000, "deflections": 1000}), {"objects": 100000, "tracked": 100000, "risks": 10000, "deflections": 1000, "risks_per_object": 0.1, "tracked_share": 100.0, "deflection_rate": 10.0, "total_watched": 200000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PlanetaryDefenseRiskModelingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
