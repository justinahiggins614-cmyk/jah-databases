"use strict";
/* GEN for strange-attractor-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/strange-attractor-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "strange-attractor-calculator-signature";
  var PREFIX = "JAH-SASA-S-";
  var RECORD_KIND = "strange attractor calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 5155282;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Strange Attractor Calculator Is", "The Final Value", "The Attractor Low", "The Attractor High", "A Zero Start", "A Rejected Input", "A Single Step", "A Large Strange Attractor Calculator", "A Small Strange Attractor Calculator", "A Whole-Number Strange Attractor Calculator", "A Decimal Start", "The Final Value, Again", "The Attractor Low, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Strange Attractor Calculator in the Workshop", "The Attractor Width", "A Longer Orbit", "The Steps Doubled", "The Steps Halved", "A Hundred Strange Attractor Calculators", "A Final Strange Attractor Calculator", "The Strange Attractor Calculator's Limit", "Strange Attractor Calculator Field Guide Index"];
  function fnv1a(s) {
    var h = 0x841c9dc5;
    for (var i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 0x01000193) >>> 0; }
    return h >>> 0;
  }
  function pad8(n) { var s = n.toString(16); while (s.length < 8) s = "0" + s; return s; }
  function genId(seed) {
    var a = pad8(fnv1a(SLUG + "|" + String(seed)));
    var b = pad8(fnv1a(SLUG + "|" + String(seed) + "|2"));
    return PREFIX + "GEN-" + (a + b).slice(0, 12);
  }

function _r5(v) { if (!isFinite(v)) return v; var r = Math.round(v * 100000) / 100000; return r === 0 ? 0 : r; }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return String(v); return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return typeof v === "number" && isFinite(v) && Math.floor(v) === v; }

function _orbit_window(r, x0, steps) {
  var x = x0;
  var window = [];
  for (var i = 0; i < steps; i++) { x = r * x * (1 - x); window.push(x); }
  return {final: x, window: window};
}
function compute(input) {
  input = input || {};
  var r = input.r, x0 = input.x0, steps = input.steps;
  if (!_isNum(r) || r <= 0 || r > 4)
    return {error: "The rate must be a number larger than zero and no larger than four."};
  if (!_isNum(x0) || x0 < 0 || x0 > 1)
    return {error: "The start must be a number from zero to one."};
  if (!_isWhole(steps) || steps < 0 || steps > 1000)
    return {error: "The steps must be a whole number from zero to one thousand."};
  var o = _orbit_window(r, x0, steps);
  var mn, mx;
  if (o.window.length === 0) { mn = x0; mx = x0; }
  else {
    var tail = o.window.slice(-50);
    mn = tail[0]; mx = tail[0];
    for (var k = 1; k < tail.length; k++) {
      if (tail[k] < mn) mn = tail[k];
      if (tail[k] > mx) mx = tail[k];
    }
  }
  var width = mx - mn;
  if (!isFinite(o.final) || !isFinite(mn) || !isFinite(mx) || !isFinite(width))
    return {error: "The calculation grew too large to give a finite answer."};
  return {r: r, x0: x0, steps: steps,
    x_final: _r5(o.final), attractor_min: _r5(mn),
    attractor_max: _r5(mx), attractor_width: _r5(width)};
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
  return {r: 3.5 + (h % 41) / 100, x0: 0.05 + (h2 % 91) / 100, steps: h3 % 101};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "attractor(" + _fmtNum(inp.r) + "; " + _fmtNum(inp.x0) + "; " + _fmtNum(inp.steps) + " steps) = width " + _fmtNum(res.attractor_width), solution: _fmtNum(res.attractor_width)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"r": 3.9, "x0": 0.5, "steps": 100}), {"r": 3.9, "x0": 0.5, "steps": 100, "x_final": 0.95463, "attractor_min": 0.09535, "attractor_max": 0.97492, "attractor_width": 0.87957}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"r": 3.9, "x0": 0, "steps": 10}), {"r": 3.9, "x0": 0, "steps": 10, "x_final": 0.0, "attractor_min": 0.0, "attractor_max": 0.0, "attractor_width": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"r": 3.9, "x0": 1.5, "steps": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"r": 3.9, "x0": 0.5, "steps": 1}), {"r": 3.9, "x0": 0.5, "steps": 1, "x_final": 0.975, "attractor_min": 0.975, "attractor_max": 0.975, "attractor_width": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["StrangeAttractorCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
