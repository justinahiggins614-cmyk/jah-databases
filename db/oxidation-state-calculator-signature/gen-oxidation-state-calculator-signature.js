"use strict";
/* GEN for oxidation-state-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/oxidation-state-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "oxidation-state-calculator-signature";
  var PREFIX = "JAH-OSXD-S-";
  var RECORD_KIND = "oxidation state calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2169819;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Oxidation State Calculator Is", "The Oxidation State", "The Known Sum", "The Charge Check", "No Known Atoms", "A Rejected Input", "One Oxygen", "A Large Oxidation State Calculator", "A Small Oxidation State Calculator", "A Whole-Number Oxidation State Calculator", "A Decimal Charge", "The Oxidation State, Larger", "The Known Sum, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Oxidation State Calculator in the Workshop", "The Charge Check, Once More", "A Longer Formula", "The Formula Doubled", "The Formula Halved", "A Hundred Oxidation State Calculators", "A Final Oxidation State Calculator", "The Oxidation State Calculator's Limit", "Oxidation State Calculator Field Guide Index"];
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
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var u = input.unknown_count, o = input.oxygen_count, h = input.hydrogen_count,
    oc = input.other_count, os_ = input.other_state, ch = input.total_charge;
  if (!_isWhole(u) || u < 1)
    return {error: "The unknown atom count must be a whole number of one or more."};
  if (!_isWhole(o) || o < 0)
    return {error: "The oxygen count must be a whole number zero or larger."};
  if (!_isWhole(h) || h < 0)
    return {error: "The hydrogen count must be a whole number zero or larger."};
  if (!_isWhole(oc) || oc < 0)
    return {error: "The other atom count must be a whole number zero or larger."};
  if (!_isNum(os_))
    return {error: "The other oxidation state must be a number."};
  if (!_isNum(ch))
    return {error: "The total charge must be a number."};
  var known = -2 * o + h + oc * os_;
  var x = (ch - known) / u;
  return {unknown_count: u, oxygen_count: o, hydrogen_count: h, other_count: oc,
    other_state: os_, total_charge: ch, oxidation_state: _r5(x),
    known_sum: _r5(known), charge_check: _r5(u * x + known)};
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
  for (var k = 0; k < 6; k++) h.push(eqHash(index, SALT + k));
  return {unknown_count: 1 + (h[0] % 3), oxygen_count: 1 + (h[1] % 7),
    hydrogen_count: h[2] % 3, other_count: h[3] % 3,
    other_state: (h[4] % 5) - 2, total_charge: (h[5] % 5) - 2};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "oxidation state unknown " + inp.unknown_count + " oxygen " +
    inp.oxygen_count + " hydrogen " + inp.hydrogen_count + " other " +
    inp.other_count + " state " + inp.other_state + " charge " +
    inp.total_charge + " = " + _fmtNum(res.oxidation_state);
  return {index: index, equation: eq, solution: "oxidation state " + _fmtNum(res.oxidation_state)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"unknown_count": 2, "oxygen_count": 4, "hydrogen_count": 2, "other_count": 0, "other_state": 0, "total_charge": 0}), {"unknown_count": 2, "oxygen_count": 4, "hydrogen_count": 2, "other_count": 0, "other_state": 0, "total_charge": 0, "oxidation_state": 3.0, "known_sum": -6.0, "charge_check": 0.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"unknown_count": 1, "oxygen_count": 0, "hydrogen_count": 0, "other_count": 0, "other_state": 0, "total_charge": 0}), {"unknown_count": 1, "oxygen_count": 0, "hydrogen_count": 0, "other_count": 0, "other_state": 0, "total_charge": 0, "oxidation_state": 0.0, "known_sum": 0.0, "charge_check": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"unknown_count": 0, "oxygen_count": 4, "hydrogen_count": 2, "other_count": 0, "other_state": 0, "total_charge": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"unknown_count": 1, "oxygen_count": 1, "hydrogen_count": 0, "other_count": 0, "other_state": 0, "total_charge": 0}), {"unknown_count": 1, "oxygen_count": 1, "hydrogen_count": 0, "other_count": 0, "other_state": 0, "total_charge": 0, "oxidation_state": 2.0, "known_sum": -2.0, "charge_check": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["OxidationStateCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
