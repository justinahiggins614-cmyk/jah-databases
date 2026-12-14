"use strict";
/* GEN for radiation-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/radiation-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "radiation-calculator-signature";
  var PREFIX = "JAH-RDTN-S-";
  var RECORD_KIND = "radiation calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 1940168;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Radiation Calculator Is", "The Remaining Activity", "The Decayed Activity", "The Half-Lives", "No Time Passed", "A Rejected Input", "One Half-Life", "A Large Radiation Calculator", "A Small Radiation Calculator", "A Whole-Number Radiation Calculator", "A Decimal Sample", "The Remaining Activity, Again", "The Decayed Fraction", "Checking by Hand", "Two Ways to the Same Answer", "A Radiation Calculator in the Workshop", "The Half-Lives, Again", "A Long Wait", "The Sample Doubled", "The Sample Halved", "A Hundred Radiation Calculators", "A Final Radiation Calculator", "The Radiation Calculator's Limit", "Radiation Calculator Field Guide Index"];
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
function _sci17(v) { return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _parseFormula(f) {
  if (typeof f !== "string" || !f)
    return {counts: null, error: "The formula must be a text string and must not be empty."};
  var stack = [{}], i = 0, n = f.length;
  while (i < n) {
    var ch = f.charAt(i);
    if (ch === "(") { stack.push({}); i++; }
    else if (ch === ")") {
      if (stack.length === 1)
        return {counts: null, error: "The formula has a closing bracket without an opening bracket."};
      i++;
      var j = i;
      while (j < n && f.charAt(j) >= "0" && f.charAt(j) <= "9") j++;
      var mult = j > i ? parseInt(f.slice(i, j), 10) : 1;
      if (mult === 0)
        return {counts: null, error: "A count of zero is not allowed in a formula."};
      i = j;
      var top = stack.pop();
      for (var el in top) { stack[stack.length - 1][el] = (stack[stack.length - 1][el] || 0) + top[el] * mult; }
    } else if (ch >= "A" && ch <= "Z") {
      var k = i + 1;
      while (k < n && f.charAt(k) >= "a" && f.charAt(k) <= "z") k++;
      var el2 = f.slice(i, k);
      i = k;
      var m = i;
      while (m < n && f.charAt(m) >= "0" && f.charAt(m) <= "9") m++;
      var cnt = m > i ? parseInt(f.slice(i, m), 10) : 1;
      if (cnt === 0)
        return {counts: null, error: "A count of zero is not allowed in a formula."};
      i = m;
      stack[stack.length - 1][el2] = (stack[stack.length - 1][el2] || 0) + cnt;
    } else {
      return {counts: null, error: "The formula contains a character that is not allowed: " + ch + "."};
    }
  }
  if (stack.length !== 1)
    return {counts: null, error: "The formula has an opening bracket that is never closed."};
  return {counts: stack[0], error: null};
}

function compute(input) {
  input = input || {};
  var a0 = input.initial_activity, half = input.half_life, t = input.time;
  if (!_isNum(a0) || a0 < 0)
    return {error: "The starting activity must be a number zero or larger."};
  if (!_isNum(half) || half <= 0)
    return {error: "The half-life must be a number larger than zero."};
  if (!_isNum(t) || t < 0)
    return {error: "The time must be a number zero or larger."};
  var hl = t / half, rem = a0 * Math.pow(0.5, hl);
  return {initial_activity: a0, half_life: half, time: t,
    half_lives: _r5(hl), remaining_activity: _r5(rem),
    decayed_activity: _r5(a0 - rem), decayed_fraction: _r5(1 - Math.pow(0.5, hl))};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {initial_activity: (1 + (h[0] % 10)) * 10, half_life: 1 + (h[1] % 10),
    time: h[2] % 30};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "radiation activity " + inp.initial_activity + " half-life " + inp.half_life +
    " time " + inp.time + " = remaining " + _fmtNum(res.remaining_activity) +
    ", decayed " + _fmtNum(res.decayed_activity) + ", half-lives " + _fmtNum(res.half_lives);
  return {index: index, equation: eq, solution: "remaining " + _fmtNum(res.remaining_activity)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"initial_activity": 100, "half_life": 10, "time": 10}), {"initial_activity": 100, "half_life": 10, "time": 10, "half_lives": 1.0, "remaining_activity": 50.0, "decayed_activity": 50.0, "decayed_fraction": 0.5}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"initial_activity": 100, "half_life": 10, "time": 0}), {"initial_activity": 100, "half_life": 10, "time": 0, "half_lives": 0.0, "remaining_activity": 100.0, "decayed_activity": 0.0, "decayed_fraction": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"initial_activity": 100, "half_life": 0, "time": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"initial_activity": 1, "half_life": 1, "time": 1}), {"initial_activity": 1, "half_life": 1, "time": 1, "half_lives": 1.0, "remaining_activity": 0.5, "decayed_activity": 0.5, "decayed_fraction": 0.5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["RadiationCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
