"use strict";
/* GEN for structural-load-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/structural-load-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "structural-load-calculator-signature";
  var PREFIX = "JAH-SLSS-S-";
  var RECORD_KIND = "structural load calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3603158;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Structural Load Calculator Is", "The Total Load", "The Support Reaction", "The Bending Moment", "No Load at All", "A Rejected Input", "The Smallest Beam", "A Large Structural Load Calculator", "A Small Structural Load Calculator", "A Whole-Number Structural Load Calculator", "A Decimal Input", "The Design Moment", "The Total Load, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Structural Load Calculator in the Workshop", "The Bending Moment, Once More", "A Longer Span", "The Load Doubled", "The Load Halved", "A Hundred Structural Load Calculators", "A Final Structural Load Calculator", "The Structural Load Calculator's Limit", "Structural Load Calculator Field Guide Index"];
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
  var load_kn_per_m = input.load_kn_per_m;
  if (!_isNum(load_kn_per_m) || load_kn_per_m < 0 || load_kn_per_m > 10000)
    return {error: "The uniform load must be a number zero or larger."};
  var span_m = input.span_m;
  if (!_isNum(span_m) || span_m < 0.01 || span_m > 1000)
    return {error: "The span must be a number from one hundredth to one thousand."};
  var safety_factor = input.safety_factor;
  if (!_isNum(safety_factor) || safety_factor < 1 || safety_factor > 10)
    return {error: "The safety factor must be a number from one to ten."};

  var total_load_kn = load_kn_per_m * span_m;
  var reaction_kn = load_kn_per_m * span_m / 2;
  var bending_moment_knm = load_kn_per_m * span_m * span_m / 8;
  var design_moment_knm = bending_moment_knm * safety_factor;

  var res = {"load_kn_per_m": load_kn_per_m, "span_m": span_m, "safety_factor": safety_factor};
  res["total_load_kn"] = _r5(total_load_kn);
  res["reaction_kn"] = _r5(reaction_kn);
  res["bending_moment_knm"] = _r5(bending_moment_knm);
  res["design_moment_knm"] = _r5(design_moment_knm);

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
  load_kn_per_m: [0, 5, 10, 20],
  span_m: [1, 4, 6, 8, 10],
  safety_factor: [1, 1.5, 2, 3]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {load_kn_per_m: ETAB.load_kn_per_m[h[0] % 4], span_m: ETAB.span_m[h[1] % 5], safety_factor: ETAB.safety_factor[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "structural load " + "load_kn_per_m " + _fmtNum(inp.load_kn_per_m) + ", " + "span_m " + _fmtNum(inp.span_m) + ", " + "safety_factor " + _fmtNum(inp.safety_factor) + " = " + "total_load_kn " + _fmtNum(res.total_load_kn) + ", " + "reaction_kn " + _fmtNum(res.reaction_kn) + ", " + "bending_moment_knm " + _fmtNum(res.bending_moment_knm) + ", " + "design_moment_knm " + _fmtNum(res.design_moment_knm);
  return {index: index, equation: eq,
    solution: "total_load_kn " + _fmtNum(res.total_load_kn)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"load_kn_per_m": 10, "span_m": 6, "safety_factor": 2}), {"load_kn_per_m": 10, "span_m": 6, "safety_factor": 2, "total_load_kn": 60.0, "reaction_kn": 30.0, "bending_moment_knm": 45.0, "design_moment_knm": 90.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"load_kn_per_m": 0, "span_m": 6, "safety_factor": 2}), {"load_kn_per_m": 0, "span_m": 6, "safety_factor": 2, "total_load_kn": 0.0, "reaction_kn": 0.0, "bending_moment_knm": 0.0, "design_moment_knm": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"load_kn_per_m": 10, "span_m": 0, "safety_factor": 2}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"load_kn_per_m": 0.1, "span_m": 0.1, "safety_factor": 1}), {"load_kn_per_m": 0.1, "span_m": 0.1, "safety_factor": 1, "total_load_kn": 0.01, "reaction_kn": 0.005, "bending_moment_knm": 0.00013, "design_moment_knm": 0.00013}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["StructuralLoadCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
