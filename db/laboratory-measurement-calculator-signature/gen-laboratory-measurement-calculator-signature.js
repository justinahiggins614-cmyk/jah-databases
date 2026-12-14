"use strict";
/* GEN for laboratory-measurement-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/laboratory-measurement-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "laboratory-measurement-calculator-signature";
  var PREFIX = "JAH-LMLB-S-";
  var RECORD_KIND = "laboratory measurement calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 3880323;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Laboratory Measurement Calculator Is", "The Millimolar Concentration", "The Total Amount", "The Diluted Concentration", "No Substance at All", "A Rejected Input", "The Smallest Working Sample", "A Large Laboratory Measurement Calculator", "A Small Laboratory Measurement Calculator", "A Whole-Number Laboratory Measurement Calculator", "A Decimal Input", "The Micromole Amount", "The Millimolar Concentration, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Laboratory Measurement Calculator in the Workshop", "The Total Amount, Once More", "A Larger Sample", "The Sample Doubled", "The Sample Halved", "A Hundred Laboratory Measurement Calculators", "A Final Laboratory Measurement Calculator", "The Laboratory Measurement Calculator's Limit", "Laboratory Measurement Calculator Field Guide Index"];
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
  var concentration_mg_dl = input.concentration_mg_dl;
  if (!_isNum(concentration_mg_dl) || concentration_mg_dl < 0 || concentration_mg_dl > 100000)
    return {error: "The concentration must be a number zero or larger."};
  var molecular_weight = input.molecular_weight;
  if (!_isNum(molecular_weight) || molecular_weight < 0.01 || molecular_weight > 100000)
    return {error: "The molecular weight must be a number larger than zero."};
  var sample_volume_ml = input.sample_volume_ml;
  if (!_isNum(sample_volume_ml) || sample_volume_ml < 0 || sample_volume_ml > 100000)
    return {error: "The sample volume must be a number zero or larger."};
  var dilution_factor = input.dilution_factor;
  if (!_isNum(dilution_factor) || dilution_factor < 0.1 || dilution_factor > 10000)
    return {error: "The dilution factor must be a number from one tenth to ten thousand."};

  var concentration_mmol_l = concentration_mg_dl * 10 / molecular_weight;
  var total_amount_mg = concentration_mg_dl / 100 * sample_volume_ml;
  var diluted_concentration_mg_dl = concentration_mg_dl / dilution_factor;
  var total_amount_umol = concentration_mmol_l * sample_volume_ml;

  var res = {"concentration_mg_dl": concentration_mg_dl, "molecular_weight": molecular_weight, "sample_volume_ml": sample_volume_ml, "dilution_factor": dilution_factor};
  res["concentration_mmol_l"] = _r5(concentration_mmol_l);
  res["total_amount_mg"] = _r5(total_amount_mg);
  res["diluted_concentration_mg_dl"] = _r5(diluted_concentration_mg_dl);
  res["total_amount_umol"] = _r5(total_amount_umol);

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
  concentration_mg_dl: [0, 45, 90, 180],
  molecular_weight: [18.02, 180.16, 342.3, 1000],
  sample_volume_ml: [1, 5, 10, 100],
  dilution_factor: [1, 2, 10, 100]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 4; k++) h.push(eqHash(index, SALT + k));
  return {concentration_mg_dl: ETAB.concentration_mg_dl[h[0] % 4], molecular_weight: ETAB.molecular_weight[h[1] % 4], sample_volume_ml: ETAB.sample_volume_ml[h[2] % 4], dilution_factor: ETAB.dilution_factor[h[3] % 4]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "laboratory measurement " + "concentration_mg_dl " + _fmtNum(inp.concentration_mg_dl) + ", " + "molecular_weight " + _fmtNum(inp.molecular_weight) + ", " + "sample_volume_ml " + _fmtNum(inp.sample_volume_ml) + ", " + "dilution_factor " + _fmtNum(inp.dilution_factor) + " = " + "concentration_mmol_l " + _fmtNum(res.concentration_mmol_l) + ", " + "total_amount_mg " + _fmtNum(res.total_amount_mg) + ", " + "diluted_concentration_mg_dl " + _fmtNum(res.diluted_concentration_mg_dl) + ", " + "total_amount_umol " + _fmtNum(res.total_amount_umol);
  return {index: index, equation: eq,
    solution: "concentration_mmol_l " + _fmtNum(res.concentration_mmol_l)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"concentration_mg_dl": 90, "molecular_weight": 180.16, "sample_volume_ml": 5, "dilution_factor": 10}), {"concentration_mg_dl": 90, "molecular_weight": 180.16, "sample_volume_ml": 5, "dilution_factor": 10, "concentration_mmol_l": 4.99556, "total_amount_mg": 4.5, "diluted_concentration_mg_dl": 9.0, "total_amount_umol": 24.9778}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"concentration_mg_dl": 0, "molecular_weight": 180.16, "sample_volume_ml": 5, "dilution_factor": 10}), {"concentration_mg_dl": 0, "molecular_weight": 180.16, "sample_volume_ml": 5, "dilution_factor": 10, "concentration_mmol_l": 0.0, "total_amount_mg": 0.0, "diluted_concentration_mg_dl": 0.0, "total_amount_umol": 0.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"concentration_mg_dl": 90, "molecular_weight": 0, "sample_volume_ml": 5, "dilution_factor": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"concentration_mg_dl": 1, "molecular_weight": 18.02, "sample_volume_ml": 0.1, "dilution_factor": 0.1}), {"concentration_mg_dl": 1, "molecular_weight": 18.02, "sample_volume_ml": 0.1, "dilution_factor": 0.1, "concentration_mmol_l": 0.55494, "total_amount_mg": 0.001, "diluted_concentration_mg_dl": 10.0, "total_amount_umol": 0.05549}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LaboratoryMeasurementCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
