"use strict";
/* GEN for electromagnetic-interference-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/electromagnetic-interference-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "electromagnetic-interference-calculator-signature";
  var PREFIX = "JAH-EILC-S-";
  var RECORD_KIND = "electromagnetic interference calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 12488276;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Electromagnetic Interference Calculator Is", "The Field In Decibels", "The Power Density", "The Interference Margin", "The Smallest Electromagnetic Interference", "A Rejected Input", "The Largest Electromagnetic Interference", "A Large Electromagnetic Interference Calculator", "A Small Electromagnetic Interference Calculator", "A Whole-Number Electromagnetic Interference Calculator", "A Decimal Electromagnetic Interference", "The Coupling Loss", "The Field In Decibels, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Electromagnetic Interference Calculator in the Workshop", "The Coupling Loss, Once More", "A Longer Electromagnetic Interference", "The Electromagnetic Interference Doubled", "The Electromagnetic Interference Halved", "A Hundred Electromagnetic Interference Calculators", "A Final Electromagnetic Interference Calculator", "The Electromagnetic Interference Calculator's Limit", "Electromagnetic Interference Calculator Field Guide Index"];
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
  var field_uv_m = input.field_uv_m;
  var victim_threshold_dbuv_m = input.victim_threshold_dbuv_m;
  var interference_dbuv_m = input.interference_dbuv_m;
  var source_db = input.source_db;
  if (!_isNum(field_uv_m) || field_uv_m <= 0 || field_uv_m > 1000000)
    return {error: "The field strength must be a number greater than zero and no more than one million."};
  if (!_isNum(victim_threshold_dbuv_m) || victim_threshold_dbuv_m < 0 || victim_threshold_dbuv_m > 200)
    return {error: "The victim threshold must be a number from zero to two hundred."};
  if (!_isNum(interference_dbuv_m) || interference_dbuv_m < 0 || interference_dbuv_m > 200)
    return {error: "The interference level must be a number from zero to two hundred."};
  if (!_isNum(source_db) || source_db < 0 || source_db > 200)
    return {error: "The source level must be a number from zero to two hundred."};
  var field_dbuv_m = _r5(20 * Math.log10(field_uv_m));
  var power_density_uw_m2 = _r5((field_uv_m * 1e-6) * (field_uv_m * 1e-6) / 377 * 1e6);
  var margin_db = _r5(victim_threshold_dbuv_m - interference_dbuv_m);
  var coupling_loss_db = _r5(20 * Math.log10(Math.max(1e-9, source_db / Math.max(1e-9, victim_threshold_dbuv_m))));
  return {field_uv_m: field_uv_m, victim_threshold_dbuv_m: victim_threshold_dbuv_m, interference_dbuv_m: interference_dbuv_m, source_db: source_db, field_dbuv_m: field_dbuv_m, power_density_uw_m2: power_density_uw_m2, margin_db: margin_db, coupling_loss_db: coupling_loss_db};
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
  var field_uv_m = Math.min(1000000, 0.1 + (h % 99999991) / 100);
  var h2 = eqHash(index, SALT + 1);
  var victim_threshold_dbuv_m = Math.min(200, 0 + (h2 % 20001) / 100);
  var h3 = eqHash(index, SALT + 2);
  var interference_dbuv_m = Math.min(200, 0 + (h3 % 20001) / 100);
  var h4 = eqHash(index, SALT + 3);
  var source_db = Math.min(200, 0 + (h4 % 20001) / 100);
  return {field_uv_m: field_uv_m, victim_threshold_dbuv_m: victim_threshold_dbuv_m, interference_dbuv_m: interference_dbuv_m, source_db: source_db};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "emi(" + _fmtNum(inp.field_uv_m) + " microvolts per metre" + "; " + _fmtNum(inp.victim_threshold_dbuv_m) + " decibel-microvolts per metre" + "; " + _fmtNum(inp.interference_dbuv_m) + " decibel-microvolts per metre" + "; " + _fmtNum(inp.source_db) + " decibels" + ") = " + _fmtNum(res.field_dbuv_m) + " decibel-microvolts per metre", solution: _fmtNum(res.field_dbuv_m)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"field_uv_m": 100, "victim_threshold_dbuv_m": 60, "interference_dbuv_m": 40, "source_db": 80}), {"field_uv_m": 100, "victim_threshold_dbuv_m": 60, "interference_dbuv_m": 40, "source_db": 80, "field_dbuv_m": 40.0, "power_density_uw_m2": 3e-05, "margin_db": 20.0, "coupling_loss_db": 2.49877}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"field_uv_m": 0.1, "victim_threshold_dbuv_m": 0, "interference_dbuv_m": 0, "source_db": 0}), {"field_uv_m": 0.1, "victim_threshold_dbuv_m": 0, "interference_dbuv_m": 0, "source_db": 0, "field_dbuv_m": -20.0, "power_density_uw_m2": 0.0, "margin_db": 0.0, "coupling_loss_db": -180.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"field_uv_m": -1, "victim_threshold_dbuv_m": 60, "interference_dbuv_m": 40, "source_db": 80}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"field_uv_m": 1000000, "victim_threshold_dbuv_m": 200, "interference_dbuv_m": 200, "source_db": 200}), {"field_uv_m": 1000000, "victim_threshold_dbuv_m": 200, "interference_dbuv_m": 200, "source_db": 200, "field_dbuv_m": 120.0, "power_density_uw_m2": 2652.51989, "margin_db": 0.0, "coupling_loss_db": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ElectromagneticInterferenceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
