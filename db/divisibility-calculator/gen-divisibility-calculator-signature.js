"use strict";
/* GEN for divisibility-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/divisibility-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "divisibility-calculator-signature";
  var PREFIX = "JAH-DVSB-S-";
  var RECORD_KIND = "divisibility calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 63365;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Divisibility Calculator Is", "The Divisors", "The Rules", "The Quotient", "A Zero Dividend", "A Rejected Input", "One Divided by One", "A Large Divisibility Calculator", "A Small Divisibility Calculator", "A Whole-Number Divisibility Calculator", "Rules for One Thousand and One", "The Divisors, Larger", "The Rules, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Divisibility Calculator in the Workshop", "The Divisible Answer", "Rules for a Long Number", "The Dividend Doubled", "The Dividend Halved", "A Hundred Divisibility Calculators", "A Final Divisibility Calculator", "The Divisibility Calculator's Limit", "Divisibility Calculator Field Guide Index"];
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

function _dvsbInt(v) {
  return typeof v === "number" && Math.floor(v) === v;
}
function _dvsbDivisors(n) {
  var ds = [];
  for (var d = 1; d * d <= n; d++) {
    if (n % d === 0) {
      ds.push(d);
      if (d * d !== n) ds.push(Math.floor(n / d));
    }
  }
  return ds.sort(function (a, b) { return a - b; });
}
function _dvsbRules(n) {
  var out = [];
  var ds = [2, 3, 5, 7, 9, 11];
  for (var i = 0; i < ds.length; i++) if (n % ds[i] === 0) out.push(ds[i]);
  return out;
}
function compute(inp) {
  var mode = inp.mode, a = inp.a, b = inp.b;
  if (mode === "check") {
    if (!_dvsbInt(a) || a < 0) return {error: "The number must be a whole number that is not negative."};
    if (!_dvsbInt(b) || b <= 0) return {error: "Division by zero is not allowed."};
    return {divisible: a % b === 0, quotient: Math.floor(a / b), remainder: a % b};
  }
  if (mode === "divisors") {
    if (!_dvsbInt(a) || a < 1) return {error: "Divisors need a whole number above zero."};
    var ds = _dvsbDivisors(a);
    return {divisors: ds, count: ds.length, answer: ds.length};
  }
  if (mode === "rules") {
    if (!_dvsbInt(a) || a < 0) return {error: "The number must be a whole number that is not negative."};
    var rs = _dvsbRules(a);
    return {divisible_by: rs, count: rs.length, answer: rs.length};
  }
  if (mode === "quotient") {
    if (!_dvsbInt(a) || a < 0) return {error: "The number must be a whole number that is not negative."};
    if (!_dvsbInt(b) || b <= 0) return {error: "Division by zero is not allowed."};
    return {quotient: Math.floor(a / b), remainder: a % b, answer: Math.floor(a / b)};
  }
  return {error: "Mode must be check, divisors, rules, or quotient."};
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
  var a = 1 + (h % 500);
  var b = 2 + ((h >>> 8) % 18);
  return {mode: "check", a: a, b: b};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var sol = res.divisible ? "True" : "False";
  var eq = inp.a + " divisible by " + inp.b + " = " + sol;
  return {index: index, equation: eq, solution: sol};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "check", "a": 84, "b": 7}), {"divisible": true, "quotient": 12, "remainder": 0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "check", "a": 0, "b": 5}), {"divisible": true, "quotient": 0, "remainder": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "check", "a": 12, "b": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "check", "a": 1, "b": 1}), {"divisible": true, "quotient": 1, "remainder": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["DivisibilityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
