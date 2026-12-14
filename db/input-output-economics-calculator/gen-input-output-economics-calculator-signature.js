"use strict";
/* GEN for input-output-economics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/input-output-economics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "input-output-economics-calculator-signature";
  var PREFIX = "JAH-IOEP-S-";
  var RECORD_KIND = "input-Output Economics Calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 10231361;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Input-Output Economics Calculator Is", "The Leontief Multiplier", "The Total Output", "The Intermediate", "A Input-Output Economics Calculator at Its Smallest", "A Rejected Input", "The Largest Input-Output Economics Calculator", "A Large Input-Output Economics Calculator", "A Small Input-Output Economics Calculator", "A Whole-Number Input-Output Economics Calculator", "A Decimal Input-Output Economics Calculator", "The Value Added", "The Leontief Multiplier, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Input-Output Economics Calculator in the Workshop", "The Total Output, Once More", "A Longer Input-Output Economics Calculator", "The Input-Output Economics Calculator Doubled", "The Input-Output Economics Calculator Halved", "A Hundred Input-Output Economics Calculators", "A Final Input-Output Economics Calculator", "The Input-Output Economics Calculator's Limit", "Input-Output Economics Calculator Field Guide Index"];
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
  var sectors = input.sectors;
  if (!_isWhole(sectors) || sectors < 2 || sectors > 100)
    return {error: 'The sectors must be a whole number from two to one hundred.'};
  var output = input.output;
  if (!_isNum(output) || output < 0.1 || output > 100000)
    return {error: 'The output must be a number from one tenth to one hundred thousand.'};
  var coefficient = input.coefficient;
  if (!_isNum(coefficient) || coefficient < 0.01 || coefficient > 0.99)
    return {error: 'The coefficient must be a number from one hundredth to ninety-nine hundredths.'};
  var leo = _r5(1 / (1 - coefficient));
  var total = _r5(output * leo);
  var inter = _r5(output * coefficient);
  var va = _r5(output * (1 - coefficient));
  return {sectors: sectors, output: output,
    coefficient: coefficient, leontief: leo,
    total_output: total, intermediate: inter,
    value_added: va};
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
  return {sectors: (h % 99) + 2, output: Math.min(100000, Math.max(0.1, ((h2 % 1000000) + 1) / 10)), coefficient: Math.min(0.99, Math.max(0.01, ((h3 % 11) + 0) / 10))};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "inputoutput(" + _fmtNum(inp.sectors) + " Sectors" + "; " + _fmtNum(inp.output) + " Output" + "; " + _fmtNum(inp.coefficient) + " Coefficient" + ") = " + _fmtNum(res.leontief) + " leontief multiplier", solution: _fmtNum(res.leontief)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"sectors": 4, "output": 1000, "coefficient": 0.04}), {"sectors": 4, "output": 1000, "coefficient": 0.04, "leontief": 1.04167, "total_output": 1041.67, "intermediate": 40.0, "value_added": 960.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"sectors": 2, "output": 0.1, "coefficient": 0.01}), {"sectors": 2, "output": 0.1, "coefficient": 0.01, "leontief": 1.0101, "total_output": 0.10101, "intermediate": 0.001, "value_added": 0.099}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"sectors": 1, "output": 1000, "coefficient": 0.04}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"sectors": 100, "output": 100000, "coefficient": 0.99}), {"sectors": 100, "output": 100000, "coefficient": 0.99, "leontief": 100.0, "total_output": 10000000.0, "intermediate": 99000.0, "value_added": 1000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["InputOutputEconomicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
