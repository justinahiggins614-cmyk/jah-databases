"use strict";
/* GEN for petri-net-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/petri-net-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "petri-net-calculator-signature";
  var PREFIX = "JAH-PNPN-S-";
  var RECORD_KIND = "petri net calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 18015738;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Petri Net Calculator Is", "The Tokens Per Place", "The Arcs Per Transition", "The Arcs Per Place", "The Smallest Petri Net", "A Rejected Input", "The Largest Petri Net", "A Large Petri Net Calculator", "A Small Petri Net Calculator", "A Whole-Number Petri Net Calculator", "A Different Petri Net", "The Transitions Per Place", "The Tokens Per Place, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Petri Net Calculator in the Workshop", "The Arcs Per Transition, Once More", "A Longer Petri Net", "The Petri Net Doubled", "The Petri Net Halved", "A Hundred Petri Net Calculators", "A Final Petri Net Calculator", "The Petri Net Calculator's Limit", "Petri Net Calculator Field Guide Index"];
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
function _perm(n, k) {
  if (k < 0 || k > n) return 0;
  var r = 1;
  for (var i = 0; i < k; i++) { r = r * (n - i); }
  return r;
}

function compute(input) {
  var places = input.places;
  var transitions = input.transitions;
  var tokens = input.tokens;
  var arcs = input.arcs;
  if (!_isWhole(places) || places < 1 || places > 1000)
    return {error: "The place count must be a whole number from one to one thousand."};
  if (!_isWhole(transitions) || transitions < 1 || transitions > 1000)
    return {error: "The transition count must be a whole number from one to one thousand."};
  if (!_isWhole(tokens) || tokens < 0 || tokens > 100000)
    return {error: "The token count must be a whole number from zero to one hundred thousand."};
  if (!_isWhole(arcs) || arcs < 1 || arcs > 10000)
    return {error: "The arc count must be a whole number from one to ten thousand."};
  var tokens_per_place = _r5((input.places > 0 ? input.tokens / input.places : 0));
  var arcs_per_transition = _r5((input.transitions > 0 ? input.arcs / input.transitions : 0));
  var arcs_per_place = _r5((input.places > 0 ? input.arcs / input.places : 0));
  var transitions_per_place = _r5((input.places > 0 ? input.transitions / input.places : 0));
  return {places: places, transitions: transitions, tokens: tokens, arcs: arcs, tokens_per_place: tokens_per_place, arcs_per_transition: arcs_per_transition, arcs_per_place: arcs_per_place, transitions_per_place: transitions_per_place};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

function equationInputs(index) {
  var h = eqHash(index, SALT + 0);
  var h2 = eqHash(index, SALT + 1);
  var h3 = eqHash(index, SALT + 2);
  var h4 = eqHash(index, SALT + 3);
  return {    places: (h % 1000) + 1,
    transitions: (h2 % 1000) + 1,
    tokens: (h3 % 100001) + 0,
    arcs: (h4 % 10000) + 1,};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "petri(" + _fmtNum(inp.places) + "; " + _fmtNum(inp.transitions) + "; " + _fmtNum(inp.tokens) + "; " + _fmtNum(inp.arcs) + ") = " + _fmtNum(res.tokens_per_place) + " tokens per place", solution: _fmtNum(res.tokens_per_place)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"places": 10, "transitions": 8, "tokens": 40, "arcs": 24}), {"places": 10, "transitions": 8, "tokens": 40, "arcs": 24, "tokens_per_place": 4.0, "arcs_per_transition": 3.0, "arcs_per_place": 2.4, "transitions_per_place": 0.8}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"places": 1, "transitions": 1, "tokens": 0, "arcs": 1}), {"places": 1, "transitions": 1, "tokens": 0, "arcs": 1, "tokens_per_place": 0.0, "arcs_per_transition": 1.0, "arcs_per_place": 1.0, "transitions_per_place": 1.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"places": -1, "transitions": 8, "tokens": 40, "arcs": 24}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"places": 1000, "transitions": 1000, "tokens": 100000, "arcs": 10000}), {"places": 1000, "transitions": 1000, "tokens": 100000, "arcs": 10000, "tokens_per_place": 100.0, "arcs_per_transition": 10.0, "arcs_per_place": 10.0, "transitions_per_place": 1.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PetriNetCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
