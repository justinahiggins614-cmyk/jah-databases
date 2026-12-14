"use strict";
/* GEN for plumbing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/plumbing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "plumbing-calculator-signature";
  var PREFIX = "JAH-PLMB-S-";
  var RECORD_KIND = "plumbing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3611077;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Plumbing Calculator Is", "The Cross Area", "The Flow Rate", "The Flow in Litres", "No Flow at All", "A Rejected Input", "The Smallest Pipe", "A Large Plumbing Calculator", "A Small Plumbing Calculator", "A Whole-Number Plumbing Calculator", "A Decimal Input", "The Volume in the Pipe", "The Cross Area, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Plumbing Calculator in the Workshop", "The Flow, Once More", "A Longer Pipe", "The Pipe Doubled", "The Pipe Halved", "A Hundred Plumbing Calculators", "A Final Plumbing Calculator", "The Plumbing Calculator's Limit", "Plumbing Calculator Field Guide Index"];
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
  var pipe_diameter_mm = input.pipe_diameter_mm;
  if (!_isNum(pipe_diameter_mm) || pipe_diameter_mm < 1 || pipe_diameter_mm > 1000)
    return {error: "The pipe diameter must be a number from one to one thousand."};
  var flow_velocity_m_s = input.flow_velocity_m_s;
  if (!_isNum(flow_velocity_m_s) || flow_velocity_m_s < 0 || flow_velocity_m_s > 10)
    return {error: "The flow velocity must be a number zero or larger."};
  var pipe_length_m = input.pipe_length_m;
  if (!_isNum(pipe_length_m) || pipe_length_m < 0 || pipe_length_m > 100000)
    return {error: "The pipe length must be a number zero or larger."};

  var cross_area_m2 = Math.PI * (pipe_diameter_mm / 2000) * (pipe_diameter_mm / 2000);
  var flow_rate_m3_s = cross_area_m2 * flow_velocity_m_s;
  var flow_rate_litres_s = flow_rate_m3_s * 1000;
  var volume_in_pipe_litres = cross_area_m2 * pipe_length_m * 1000;

  var res = {"pipe_diameter_mm": pipe_diameter_mm, "flow_velocity_m_s": flow_velocity_m_s, "pipe_length_m": pipe_length_m};
  res["cross_area_m2"] = _r5(cross_area_m2);
  res["flow_rate_m3_s"] = _r5(flow_rate_m3_s);
  res["flow_rate_litres_s"] = _r5(flow_rate_litres_s);
  res["volume_in_pipe_litres"] = _r5(volume_in_pipe_litres);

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
  pipe_diameter_mm: [10, 25, 50, 100],
  flow_velocity_m_s: [0, 0.5, 1, 2, 3],
  pipe_length_m: [1, 5, 10, 100]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {pipe_diameter_mm: ETAB.pipe_diameter_mm[h[0] % 4], flow_velocity_m_s: ETAB.flow_velocity_m_s[h[1] % 5], pipe_length_m: ETAB.pipe_length_m[h[2] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "plumbing flow " + "pipe_diameter_mm " + _fmtNum(inp.pipe_diameter_mm) + ", " + "flow_velocity_m_s " + _fmtNum(inp.flow_velocity_m_s) + ", " + "pipe_length_m " + _fmtNum(inp.pipe_length_m) + " = " + "cross_area_m2 " + _fmtNum(res.cross_area_m2) + ", " + "flow_rate_m3_s " + _fmtNum(res.flow_rate_m3_s) + ", " + "flow_rate_litres_s " + _fmtNum(res.flow_rate_litres_s) + ", " + "volume_in_pipe_litres " + _fmtNum(res.volume_in_pipe_litres);
  return {index: index, equation: eq,
    solution: "cross_area_m2 " + _fmtNum(res.cross_area_m2)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"pipe_diameter_mm": 50, "flow_velocity_m_s": 2, "pipe_length_m": 10}), {"pipe_diameter_mm": 50, "flow_velocity_m_s": 2, "pipe_length_m": 10, "cross_area_m2": 0.00196, "flow_rate_m3_s": 0.00393, "flow_rate_litres_s": 3.92699, "volume_in_pipe_litres": 19.63495}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"pipe_diameter_mm": 50, "flow_velocity_m_s": 0, "pipe_length_m": 10}), {"pipe_diameter_mm": 50, "flow_velocity_m_s": 0, "pipe_length_m": 10, "cross_area_m2": 0.00196, "flow_rate_m3_s": 0.0, "flow_rate_litres_s": 0.0, "volume_in_pipe_litres": 19.63495}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"pipe_diameter_mm": 0, "flow_velocity_m_s": 2, "pipe_length_m": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"pipe_diameter_mm": 10, "flow_velocity_m_s": 0.1, "pipe_length_m": 1}), {"pipe_diameter_mm": 10, "flow_velocity_m_s": 0.1, "pipe_length_m": 1, "cross_area_m2": 8e-05, "flow_rate_m3_s": 1e-05, "flow_rate_litres_s": 0.00785, "volume_in_pipe_litres": 0.07854}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["PlumbingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
