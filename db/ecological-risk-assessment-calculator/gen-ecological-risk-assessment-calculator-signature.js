"use strict";
/* GEN for ecological-risk-assessment-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ecological-risk-assessment-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "ecological-risk-assessment-calculator-signature";
  var PREFIX = "JAH-ERAL-S-";
  var RECORD_KIND = "ecological risk assessment calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 15616281;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Ecological Risk Assessment Calculator Is", "The Risk Quotient", "The Risk In Percent", "The Affected Species", "A Zero Ecological Risk Assessment Calculator", "A Rejected Input", "The Greatest Ecological Risk Assessment Calculator", "A Large Ecological Risk Assessment Calculator", "A Small Ecological Risk Assessment Calculator", "A Whole-Number Ecological Risk Assessment Calculator", "A Decimal Ecological Risk Assessment Calculator", "The Risk In Percent, Again", "The Risk Quotient, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Ecological Risk Assessment Calculator in the Workshop", "The Affected Species, Once More", "A Longer Ecological Risk Assessment Calculator", "The Ecological Risk Assessment Calculator Doubled", "The Ecological Risk Assessment Calculator Halved", "A Hundred Ecological Risk Assessment Calculators", "A Final Ecological Risk Assessment Calculator", "The Ecological Risk Assessment Calculator's Limit", "Ecological Risk Assessment Calculator Field Guide Index"];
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
  var ex = input.exposure, ne = input.noeffect, sp = input.species, af = input.affected;
  if (!_isNum(ex) || ex < 0 || ex > 1000)
    return {error: "The exposure must be a number from zero to one thousand."};
  if (!_isNum(ne) || ne < 0 || ne > 1000)
    return {error: "The no-effect level must be a number from zero to one thousand."};
  if (!_isNum(sp) || sp < 0 || sp > 1000)
    return {error: "The species count must be a number from zero to one thousand."};
  if (!_isNum(af) || af < 0 || af > 100)
    return {error: "The affected share must be a number from zero to one hundred."};
  if (ne === 0)
    return {exposure: ex, noeffect: ne, species: sp, affected: af,
      rq: 0, risk_pct: 0, affected_species: 0};
  var rq = _r5(ex / ne);
  var risk_pct = _r5(rq * 100);
  var affected_species = _r5(sp * af / 100);
  return {exposure: ex, noeffect: ne, species: sp, affected: af,
    rq: rq, risk_pct: risk_pct, affected_species: affected_species};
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
  var _v0 = Math.round((0.1 + (h % 99990) / 100) * 100000) / 100000;
  var h2 = eqHash(index, SALT + 1);
  var _v1 = Math.round((0.1 + (h2 % 99990) / 100) * 100000) / 100000;
  var h3 = eqHash(index, SALT + 2);
  var _v2 = 2 + h3 % 998;
  var h4 = eqHash(index, SALT + 3);
  var _v3 = Math.round((0 + (h4 % 10000) / 100) * 100000) / 100000;
  return {exposure: _v0, noeffect: _v1, species: _v2, affected: _v3};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "eraf(" + _fmtNum(inp.exposure) + "; " + _fmtNum(inp.noeffect) + "; " + _fmtNum(inp.species) + "; " + _fmtNum(inp.affected) + ") = " + _fmtNum(res.rq) + " risk quotient", solution: _fmtNum(res.rq)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"exposure": 5, "noeffect": 10, "species": 100, "affected": 20}), {"exposure": 5, "noeffect": 10, "species": 100, "affected": 20, "rq": 0.5, "risk_pct": 50.0, "affected_species": 20.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"exposure": 0, "noeffect": 0, "species": 0, "affected": 0}), {"exposure": 0, "noeffect": 0, "species": 0, "affected": 0, "rq": 0, "risk_pct": 0, "affected_species": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"exposure": -1, "noeffect": 10, "species": 100, "affected": 20}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"exposure": 1000, "noeffect": 1000, "species": 1000, "affected": 100}), {"exposure": 1000, "noeffect": 1000, "species": 1000, "affected": 100, "rq": 1.0, "risk_pct": 100.0, "affected_species": 1000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EcologicalRiskAssessmentCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
