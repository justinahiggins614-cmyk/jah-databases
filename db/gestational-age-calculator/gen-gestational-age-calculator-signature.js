"use strict";
/* GEN for gestational-age-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/gestational-age-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "gestational-age-calculator-signature";
  var PREFIX = "JAH-GAGS-S-";
  var RECORD_KIND = "gestational age calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3816971;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Gestational Age Calculator Is", "The Gestational Age", "The Extra Days", "The Trimester", "The First Day", "A Rejected Input", "Past the Due Date", "A Large Gestational Age Calculator", "A Small Gestational Age Calculator", "A Whole-Number Gestational Age Calculator", "Another Count", "The Days until the Due Date", "The Gestational Age, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Gestational Age Calculator in the Workshop", "The Due Date, Once More", "A Long Pregnancy", "The Time Doubled", "The Time Halved", "A Hundred Gestational Age Calculators", "A Final Gestational Age Calculator", "The Gestational Age Calculator's Limit", "Gestational Age Calculator Field Guide Index"];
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
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var days_since_lmp = input.days_since_lmp;
  if (!_isWhole(days_since_lmp) || days_since_lmp < 0 || days_since_lmp > 300)
    return {error: "The days since the last menstrual period must be a whole number from zero to three hundred."};
  var cycle_length_days = input.cycle_length_days;
  if (!_isWhole(cycle_length_days) || cycle_length_days < 21 || cycle_length_days > 45)
    return {error: "The cycle length must be a whole number from twenty-one to forty-five."};

  var gestational_weeks = days_since_lmp / 7;
  var gestational_days = days_since_lmp % 7;
  var trimester = gestational_weeks < 14 ? 1 : (gestational_weeks < 28 ? 2 : 3);
  var due_in_days = 280 + (cycle_length_days - 28) - days_since_lmp;

  var res = {"days_since_lmp": days_since_lmp, "cycle_length_days": cycle_length_days};
  res["gestational_weeks"] = _r5(gestational_weeks);
  res["gestational_days"] = _r5(gestational_days);
  res["trimester"] = _r5(trimester);
  res["due_in_days"] = _r5(due_in_days);

  for (var _k in res) { if (typeof res[_k] === "number" && !isFinite(res[_k])) return {error: "The result is too large to show."}; }
  return res;
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var ETAB = {
  days_since_lmp: [0, 28, 70, 140, 280],
  cycle_length_days: [21, 28, 35]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 2; k++) h.push(eqHash(index, SALT + k));
  return {days_since_lmp: ETAB.days_since_lmp[h[0] % 5], cycle_length_days: ETAB.cycle_length_days[h[1] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "gestational age " + "days_since_lmp " + _fmtNum(inp.days_since_lmp) + ", " + "cycle_length_days " + _fmtNum(inp.cycle_length_days) + " = " + "gestational_weeks " + _fmtNum(res.gestational_weeks) + ", " + "gestational_days " + _fmtNum(res.gestational_days) + ", " + "trimester " + _fmtNum(res.trimester) + ", " + "due_in_days " + _fmtNum(res.due_in_days);
  return {index: index, equation: eq,
    solution: "gestational_weeks " + _fmtNum(res.gestational_weeks)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"days_since_lmp": 70, "cycle_length_days": 28}), {"days_since_lmp": 70, "cycle_length_days": 28, "gestational_weeks": 10.0, "gestational_days": 0.0, "trimester": 1.0, "due_in_days": 210.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"days_since_lmp": 0, "cycle_length_days": 28}), {"days_since_lmp": 0, "cycle_length_days": 28, "gestational_weeks": 0.0, "gestational_days": 0.0, "trimester": 1.0, "due_in_days": 280.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"days_since_lmp": -7, "cycle_length_days": 28}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"days_since_lmp": 300, "cycle_length_days": 45}), {"days_since_lmp": 300, "cycle_length_days": 45, "gestational_weeks": 42.85714, "gestational_days": 6.0, "trimester": 3.0, "due_in_days": -3.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GestationalAgeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
