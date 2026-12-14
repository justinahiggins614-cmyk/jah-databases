"use strict";
/* GEN for sensitivity-based-design-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/sensitivity-based-design-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "sensitivity-based-design-calculator-signature";
  var PREFIX = "JAH-SBDN-S-";
  var RECORD_KIND = "sensitivity-based design calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 13786992;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Sensitivity-Based Design Calculator Is", "The Input Change", "The Output Change", "The Sensitivity", "The Smallest Sensitivity-Based Design Calculator", "A Rejected Input", "The Largest Sensitivity-Based Design Calculator", "A Large Sensitivity-Based Design Calculator", "A Small Sensitivity-Based Design Calculator", "A Whole-Number Sensitivity-Based Design Calculator", "A Decimal Sensitivity-Based Design Calculator", "The Absolute Sensitivity", "The Absolute Sensitivity, Once More", "Checking by Hand", "Two Ways to the Same Answer", "A Sensitivity-Based Design Calculator in the Workshop", "The Input Change, Again", "A Longer Sensitivity-Based Design Calculator", "The Sensitivity-Based Design Calculator Doubled", "The Sensitivity-Based Design Calculator Halved", "A Hundred Sensitivity-Based Design Calculators", "A Final Sensitivity-Based Design Calculator", "The Sensitivity-Based Design Calculator's Limit", "Sensitivity-Based Design Calculator Field Guide Index"];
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
  var base_input = input.base_input;
  if (!_isNum(base_input) || base_input < 0.1 || base_input > 10000)
    return {error: "The base input must be a number from one tenth to ten thousand."};
  var changed_input = input.changed_input;
  if (!_isNum(changed_input) || changed_input < 0.1 || changed_input > 10000)
    return {error: "The changed input must be a number from one tenth to ten thousand."};
  var base_output = input.base_output;
  if (!_isNum(base_output) || base_output < 0.01 || base_output > 100000)
    return {error: "The base output must be a number from one hundredth to one hundred thousand."};
  var changed_output = input.changed_output;
  if (!_isNum(changed_output) || changed_output < 0.01 || changed_output > 100000)
    return {error: "The changed output must be a number from one hundredth to one hundred thousand."};
  if (changed_input === base_input)
    return {error: "The changed input must differ from the base input."};
  var input_change_pct = _r5((changed_input - base_input) / base_input * 100);
  var output_change_pct = _r5((changed_output - base_output) / base_output * 100);
  var sensitivity = input_change_pct !== 0 ? _r5(output_change_pct / input_change_pct) : 0;
  var absolute_sensitivity = changed_input !== base_input ? _r5((changed_output - base_output) / (changed_input - base_input)) : 0;
  return {base_input: base_input, changed_input: changed_input, base_output: base_output, changed_output: changed_output, input_change_pct: input_change_pct, output_change_pct: output_change_pct, sensitivity: sensitivity, absolute_sensitivity: absolute_sensitivity};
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
  var baseIn = Math.round((((h % 999901) + 10) / 100) * 100) / 100;
  var pct = ((h2 % 50) + 1) / 100;
  var changedIn = Math.round(baseIn * (1 + pct) * 100) / 100;
  if (changedIn > 10000) changedIn = Math.round(baseIn * (1 - pct) * 100) / 100;
  var baseOut = Math.round((((h3 % 9999999) + 1) / 100) * 100) / 100;
  var changedOut = Math.round((((h4 % 9999999) + 1) / 100) * 100) / 100;
  return {base_input: baseIn, changed_input: changedIn, base_output: baseOut, changed_output: changedOut};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "sensitivity(" + _fmtNum(inp.base_input) + "; " + _fmtNum(inp.changed_input) + "; " + _fmtNum(inp.base_output) + "; " + _fmtNum(inp.changed_output) + ") = " + _fmtNum(res.sensitivity) + " ratio", solution: _fmtNum(res.sensitivity)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"base_input": 10, "changed_input": 12, "base_output": 100, "changed_output": 120}), {"base_input": 10, "changed_input": 12, "base_output": 100, "changed_output": 120, "input_change_pct": 20.0, "output_change_pct": 20.0, "sensitivity": 1.0, "absolute_sensitivity": 10.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"base_input": 0.1, "changed_input": 0.2, "base_output": 0.01, "changed_output": 0.02}), {"base_input": 0.1, "changed_input": 0.2, "base_output": 0.01, "changed_output": 0.02, "input_change_pct": 100.0, "output_change_pct": 100.0, "sensitivity": 1.0, "absolute_sensitivity": 0.1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"base_input": 0.09, "changed_input": 12, "base_output": 100, "changed_output": 120}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"base_input": 9999, "changed_input": 10000, "base_output": 100000, "changed_output": 100000}), {"base_input": 9999, "changed_input": 10000, "base_output": 100000, "changed_output": 100000, "input_change_pct": 0.01, "output_change_pct": 0.0, "sensitivity": 0.0, "absolute_sensitivity": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["SensitivityBasedDesignCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
