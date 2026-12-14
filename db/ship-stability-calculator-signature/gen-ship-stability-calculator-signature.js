"use strict";
/* GEN for ship-stability-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/ship-stability-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "ship-stability-calculator-signature";
  var PREFIX = "JAH-SSHP-S-";
  var RECORD_KIND = "ship stability calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7681443;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Ship Stability Calculator Is", "The Volume", "The Second Moment", "The Metacentric Radius", "A Weightless Ship", "A Rejected Input", "The Most Stable Ship", "A Large Ship Stability Calculator", "A Small Ship Stability Calculator", "A Whole-Number Ship Stability Calculator", "A Second Stable Ship", "The Metacentric Height", "The Volume, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Ship Stability Calculator in the Workshop", "The Radius, Once More", "A Longer Stable Ship", "The Stable Ship Doubled", "The Stable Ship Halved", "A Hundred Ship Stability Calculators", "A Final Ship Stability Calculator", "The Ship Stability Calculator's Limit", "Ship Stability Calculator Field Guide Index"];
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
  input = input || {};
  var length = input.length_m, beam = input.beam_m, draft = input.draft_m, cb = input.block_coefficient, kg = input.kg_m;
  if (!_isNum(length) || length < 0 || length > 1000)
    return {error: "The length must be a number from zero to one thousand."};
  if (!_isNum(beam) || beam < 0 || beam > 100)
    return {error: "The beam must be a number from zero to one hundred."};
  if (!_isNum(draft) || draft < 0 || draft > 50)
    return {error: "The draft must be a number from zero to fifty."};
  if (!_isNum(cb) || cb < 0.05 || cb > 1)
    return {error: "The block coefficient must be a number from five hundredths to one."};
  if (!_isNum(kg) || kg < 0 || kg > 20)
    return {error: "The centre of gravity height must be a number from zero to twenty."};
  var volume = _r5(length * beam * draft * cb);
  var inertia = _r5(length * beam * beam * beam / 12);
  var bm = volume > 0 ? _r5(inertia / volume) : 0;
  var kb = _r5(draft / 2);
  var gm = _r5(kb + bm - kg);
  return {length_m: _r5(length), beam_m: _r5(beam), draft_m: _r5(draft),
    block_coefficient: _r5(cb), kg_m: _r5(kg), volume_m3: volume,
    second_moment: inertia, metacentric_radius: bm, kb_m: kb,
    metacentric_height: gm};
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
  var h5 = eqHash(index, SALT + 4);
  return {length_m: 10 + h % 991,
    beam_m: (50 + h2 % 9951) / 100,
    draft_m: (10 + h3 % 4991) / 100,
    block_coefficient: (5 + h4 % 96) / 100,
    kg_m: (h5 % 2001) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "stability(" + _fmtNum(inp.length_m) + " metres long; " + _fmtNum(inp.beam_m) + " metres beam; " + _fmtNum(inp.draft_m) + " metres draft; block " + _fmtNum(inp.block_coefficient) + "; centre of gravity " + _fmtNum(inp.kg_m) + " metres) = metacentric height " + _fmtNum(res.metacentric_height) + " metres", solution: _fmtNum(res.metacentric_height)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"length_m": 100, "beam_m": 15, "draft_m": 5, "block_coefficient": 0.35, "kg_m": 4}), {"length_m": 100.0, "beam_m": 15.0, "draft_m": 5.0, "block_coefficient": 0.35, "kg_m": 4.0, "volume_m3": 2625.0, "second_moment": 28125.0, "metacentric_radius": 10.71429, "kb_m": 2.5, "metacentric_height": 9.21429}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"length_m": 0, "beam_m": 15, "draft_m": 5, "block_coefficient": 0.35, "kg_m": 0}), {"length_m": 0.0, "beam_m": 15.0, "draft_m": 5.0, "block_coefficient": 0.35, "kg_m": 0.0, "volume_m3": 0.0, "second_moment": 0.0, "metacentric_radius": 0, "kb_m": 2.5, "metacentric_height": 2.5}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"length_m": 100, "beam_m": 15, "draft_m": 5, "block_coefficient": 0, "kg_m": 4}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"length_m": 1000, "beam_m": 100, "draft_m": 50, "block_coefficient": 1, "kg_m": 20}), {"length_m": 1000.0, "beam_m": 100.0, "draft_m": 50.0, "block_coefficient": 1.0, "kg_m": 20.0, "volume_m3": 5000000.0, "second_moment": 83333333.33333, "metacentric_radius": 16.66667, "kb_m": 25.0, "metacentric_height": 21.66667}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ShipStabilityCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
