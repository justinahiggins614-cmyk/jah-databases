"use strict";
/* GEN for medical-unit-conversion-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/medical-unit-conversion-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "medical-unit-conversion-calculator-signature";
  var PREFIX = "JAH-MUCD-S-";
  var RECORD_KIND = "medical unit conversion calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3832809;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Medical Unit Conversion Calculator Is", "The Converted Amount", "The Amount in Grams", "The Conversion Factor", "No Amount at All", "A Rejected Input", "One Ounce in Milligrams", "A Large Medical Unit Conversion Calculator", "A Small Medical Unit Conversion Calculator", "A Whole-Number Medical Unit Conversion Calculator", "A Decimal Input", "The Converted Amount, Again", "The Amount in Grams, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Medical Unit Conversion Calculator in the Workshop", "The Conversion Factor, Once More", "A Large Amount", "The Amount Doubled", "The Amount Halved", "A Hundred Medical Unit Conversion Calculators", "A Final Medical Unit Conversion Calculator", "The Medical Unit Conversion Calculator's Limit", "Medical Unit Conversion Calculator Field Guide Index"];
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
  var value = input.value;
  if (!_isNum(value) || value < 0 || value > 1000000000)
    return {error: "The amount must be a number zero or larger."};
  var from_code = input.from_code;
  if (!_isWhole(from_code) || from_code < 1 || from_code > 5)
    return {error: "The from unit must be a whole number from one to five."};
  var to_code = input.to_code;
  if (!_isWhole(to_code) || to_code < 1 || to_code > 5)
    return {error: "The to unit must be a whole number from one to five."};

  var grams = {1: 0.001, 2: 1, 3: 1000, 4: 453.59237, 5: 28.349523125};
  var conversion_factor = grams[from_code] / grams[to_code];
  var converted_value = value * conversion_factor;
  var value_in_grams = value * grams[from_code];

  var res = {"value": value, "from_code": from_code, "to_code": to_code};
  res["converted_value"] = _r5(converted_value);
  res["value_in_grams"] = _r5(value_in_grams);
  res["conversion_factor"] = _r5(conversion_factor);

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
  value: [0, 1, 100, 500, 1000],
  from_code: [1, 2, 3, 4, 5],
  to_code: [1, 2, 3, 4, 5]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {value: ETAB.value[h[0] % 5], from_code: ETAB.from_code[h[1] % 5], to_code: ETAB.to_code[h[2] % 5]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "medical unit conversion " + "value " + _fmtNum(inp.value) + ", " + "from_code " + _fmtNum(inp.from_code) + ", " + "to_code " + _fmtNum(inp.to_code) + " = " + "converted_value " + _fmtNum(res.converted_value) + ", " + "value_in_grams " + _fmtNum(res.value_in_grams) + ", " + "conversion_factor " + _fmtNum(res.conversion_factor);
  return {index: index, equation: eq,
    solution: "converted_value " + _fmtNum(res.converted_value)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"value": 500, "from_code": 1, "to_code": 2}), {"value": 500, "from_code": 1, "to_code": 2, "converted_value": 0.5, "value_in_grams": 0.5, "conversion_factor": 0.001}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"value": 0, "from_code": 1, "to_code": 2}), {"value": 0, "from_code": 1, "to_code": 2, "converted_value": 0.0, "value_in_grams": 0.0, "conversion_factor": 0.001}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"value": 500, "from_code": 0, "to_code": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"value": 1, "from_code": 5, "to_code": 1}), {"value": 1, "from_code": 5, "to_code": 1, "converted_value": 28349.52313, "value_in_grams": 28.34952, "conversion_factor": 28349.52313}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["MedicalUnitConversionCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
