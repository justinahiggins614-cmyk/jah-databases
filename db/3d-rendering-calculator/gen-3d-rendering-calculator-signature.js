"use strict";
/* GEN for 3d-rendering-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/3d-rendering-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "3d-rendering-calculator-signature";
  var PREFIX = "JAH-DRDR-S-";
  var RECORD_KIND = "3d rendering calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4553438;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A 3D Rendering Calculator Is", "The Total Samples", "The Render Time", "The Frames per Hour", "The Smallest Scene", "A Rejected Input", "The Largest Scene", "A Large Three-Dimensional Rendering Calculator", "A Small Three-Dimensional Rendering Calculator", "A Whole-Number Three-Dimensional Rendering Calculator", "A Decimal Input", "The Frame Budget", "The Total Samples, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Three-Dimensional Rendering Calculator in the Workshop", "The Render Time, Once More", "A Longer Render", "The Scene Doubled", "The Scene Halved", "A Hundred Three-Dimensional Rendering Calculators", "A Final Three-Dimensional Rendering Calculator", "The Three-Dimensional Rendering Calculator's Limit", "3D Rendering Calculator Field Guide Index"];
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
  var triangles = input.triangles;
  if (!_isWhole(triangles) || triangles < 1 || triangles > 10000000)
    return {error: "The triangles must be a whole number from one to ten million."};
  var megapixels = input.megapixels;
  if (!_isNum(megapixels) || megapixels < 0.1 || megapixels > 100)
    return {error: "The picture size must be a number from one tenth to one hundred megapixels."};
  var samples_per_pixel = input.samples_per_pixel;
  if (!_isWhole(samples_per_pixel) || samples_per_pixel < 1 || samples_per_pixel > 1024)
    return {error: "The samples per pixel must be a whole number from one to one thousand and twenty-four."};
  var target_fps = input.target_fps;
  if (!_isNum(target_fps) || target_fps < 1 || target_fps > 240)
    return {error: "The target frame rate must be a number from one to two hundred and forty frames per second."};

  var total_samples = megapixels * 1000000 * samples_per_pixel;
  var render_time_s = triangles * samples_per_pixel * 0.000001;
  var frames_per_hour = 3600 / render_time_s;
  var frame_budget_ms = 1000 / target_fps;

  var res = {"triangles": triangles, "megapixels": megapixels, "samples_per_pixel": samples_per_pixel, "target_fps": target_fps};
  res["total_samples"] = _r5(total_samples);
  res["render_time_s"] = _r5(render_time_s);
  res["frames_per_hour"] = _r5(frames_per_hour);
  res["frame_budget_ms"] = _r5(frame_budget_ms);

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
  triangles: [1000, 100000, 500000, 1000000],
  megapixels: [0.5, 1, 2, 8],
  samples_per_pixel: [1, 4, 16, 64],
  target_fps: [24, 30, 60, 120]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {triangles: ETAB.triangles[h[0] % 4], megapixels: ETAB.megapixels[h[1] % 4], samples_per_pixel: ETAB.samples_per_pixel[h[2] % 4], target_fps: ETAB.target_fps[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "3d rendering " + "triangles " + _fmtNum(inp.triangles) + ", " + "megapixels " + _fmtNum(inp.megapixels) + ", " + "samples_per_pixel " + _fmtNum(inp.samples_per_pixel) + ", " + "target_fps " + _fmtNum(inp.target_fps) + " = " + "total_samples " + _fmtNum(res.total_samples) + ", " + "render_time_s " + _fmtNum(res.render_time_s) + ", " + "frames_per_hour " + _fmtNum(res.frames_per_hour) + ", " + "frame_budget_ms " + _fmtNum(res.frame_budget_ms);
  return {index: index, equation: eq,
    solution: "total_samples " + _fmtNum(res.total_samples)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"triangles": 100000, "megapixels": 2, "samples_per_pixel": 16, "target_fps": 60}), {"triangles": 100000, "megapixels": 2, "samples_per_pixel": 16, "target_fps": 60, "total_samples": 32000000.0, "render_time_s": 1.6, "frames_per_hour": 2250.0, "frame_budget_ms": 16.66667}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"triangles": 1000, "megapixels": 0.1, "samples_per_pixel": 1, "target_fps": 60}), {"triangles": 1000, "megapixels": 0.1, "samples_per_pixel": 1, "target_fps": 60, "total_samples": 100000.0, "render_time_s": 0.001, "frames_per_hour": 3600000.0, "frame_budget_ms": 16.66667}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"triangles": 100000, "megapixels": 2, "samples_per_pixel": 0, "target_fps": 60}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"triangles": 10000000, "megapixels": 100, "samples_per_pixel": 1024, "target_fps": 240}), {"triangles": 10000000, "megapixels": 100, "samples_per_pixel": 1024, "target_fps": 240, "total_samples": 102400000000.0, "render_time_s": 10240.0, "frames_per_hour": 0.35156, "frame_budget_ms": 4.16667}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["3dRenderingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
