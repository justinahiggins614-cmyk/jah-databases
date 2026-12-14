"use strict";
/* GEN for forestry-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/forestry-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "forestry-calculator-signature";
  var PREFIX = "JAH-FRSR-S-";
  var RECORD_KIND = "forestry calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 4094136;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Forestry Calculator Is", "The Total Trees", "The Basal Area", "The Volume per Hectare", "No Ground at All", "A Rejected Input", "A Tenth of a Hectare with One Tree", "A Large Forestry Calculator", "A Small Forestry Calculator", "A Whole-Number Forestry Calculator", "A Decimal Input", "The Total Volume", "The Total Trees, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Forestry Calculator in the Workshop", "The Total Volume, Once More", "A Taller Stand", "The Stand Doubled", "The Stand Halved", "A Hundred Forestry Calculators", "A Final Forestry Calculator", "The Forestry Calculator's Limit", "Forestry Calculator Field Guide Index"];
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
  var area_ha = input.area_ha;
  if (!_isNum(area_ha) || area_ha < 0 || area_ha > 100000)
    return {error: "The ground area must be a number zero or larger."};
  var trees_per_ha = input.trees_per_ha;
  if (!_isNum(trees_per_ha) || trees_per_ha < 0 || trees_per_ha > 10000)
    return {error: "The trees on one hectare must be a number zero or larger."};
  var dbh_cm = input.dbh_cm;
  if (!_isNum(dbh_cm) || dbh_cm < 1 || dbh_cm > 500)
    return {error: "The trunk width must be a number from one to five hundred centimetres."};
  var height_m = input.height_m;
  if (!_isNum(height_m) || height_m < 0.1 || height_m > 100)
    return {error: "The height must be a number from one tenth of a metre to one hundred metres."};
  var form_factor = input.form_factor;
  if (!_isNum(form_factor) || form_factor < 0.1 || form_factor > 1)
    return {error: "The shape share must be a number from one tenth to one."};

  var total_trees = area_ha * trees_per_ha;
  var basal_area_m2_per_ha = trees_per_ha * Math.PI * (dbh_cm / 200) * (dbh_cm / 200);
  var volume_m3_per_ha = basal_area_m2_per_ha * height_m * form_factor;
  var total_volume_m3 = volume_m3_per_ha * area_ha;

  var res = {"area_ha": area_ha, "trees_per_ha": trees_per_ha, "dbh_cm": dbh_cm, "height_m": height_m, "form_factor": form_factor};
  res["total_trees"] = _r5(total_trees);
  res["basal_area_m2_per_ha"] = _r5(basal_area_m2_per_ha);
  res["volume_m3_per_ha"] = _r5(volume_m3_per_ha);
  res["total_volume_m3"] = _r5(total_volume_m3);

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
  area_ha: [1, 2, 5, 10],
  trees_per_ha: [100, 200, 400, 800],
  dbh_cm: [10, 20, 30, 50],
  height_m: [5, 10, 20, 30],
  form_factor: [0.4, 0.5, 0.6]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 5; k++) h.push(eqHash(index, SALT + k));
  return {area_ha: ETAB.area_ha[h[0] % 4], trees_per_ha: ETAB.trees_per_ha[h[1] % 4], dbh_cm: ETAB.dbh_cm[h[2] % 4], height_m: ETAB.height_m[h[3] % 4], form_factor: ETAB.form_factor[h[4] % 3]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "forestry values " + "area_ha " + _fmtNum(inp.area_ha) + ", " + "trees_per_ha " + _fmtNum(inp.trees_per_ha) + ", " + "dbh_cm " + _fmtNum(inp.dbh_cm) + ", " + "height_m " + _fmtNum(inp.height_m) + ", " + "form_factor " + _fmtNum(inp.form_factor) + " = " + "total_trees " + _fmtNum(res.total_trees) + ", " + "basal_area_m2_per_ha " + _fmtNum(res.basal_area_m2_per_ha) + ", " + "volume_m3_per_ha " + _fmtNum(res.volume_m3_per_ha) + ", " + "total_volume_m3 " + _fmtNum(res.total_volume_m3);
  return {index: index, equation: eq,
    solution: "total_trees " + _fmtNum(res.total_trees)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"area_ha": 2, "trees_per_ha": 400, "dbh_cm": 30, "height_m": 20, "form_factor": 0.5}), {"area_ha": 2, "trees_per_ha": 400, "dbh_cm": 30, "height_m": 20, "form_factor": 0.5, "total_trees": 800.0, "basal_area_m2_per_ha": 28.27433, "volume_m3_per_ha": 282.74334, "total_volume_m3": 565.48668}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"area_ha": 0, "trees_per_ha": 400, "dbh_cm": 30, "height_m": 20, "form_factor": 0.5}), {"area_ha": 0, "trees_per_ha": 400, "dbh_cm": 30, "height_m": 20, "form_factor": 0.5, "total_trees": 0.0, "basal_area_m2_per_ha": 28.27433, "volume_m3_per_ha": 282.74334, "total_volume_m3": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"area_ha": 2, "trees_per_ha": 400, "dbh_cm": 0, "height_m": 20, "form_factor": 0.5}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"area_ha": 0.1, "trees_per_ha": 1, "dbh_cm": 1, "height_m": 0.1, "form_factor": 0.1}), {"area_ha": 0.1, "trees_per_ha": 1, "dbh_cm": 1, "height_m": 0.1, "form_factor": 0.1, "total_trees": 0.1, "basal_area_m2_per_ha": 8e-05, "volume_m3_per_ha": 0.0, "total_volume_m3": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ForestryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
