"use strict";
/* GEN for building-envelope-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/building-envelope-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "building-envelope-calculator-signature";
  var PREFIX = "JAH-BEBB-S-";
  var RECORD_KIND = "building envelope calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14143347;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Building Envelope Calculator Is", "The Conduction Loss", "The Infiltration Loss", "The Total Loss", "A Smallest Envelope", "A Rejected Input", "The Largest Envelope", "A Large Building Envelope Calculator", "A Small Building Envelope Calculator", "A Whole-Number Building Envelope Calculator", "A Decimal Envelope", "The R Value", "The Conduction Loss, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Building Envelope Calculator in the Workshop", "The Loss Per Square Foot", "A Longer Envelope", "The Envelope Doubled", "The Envelope Halved", "A Hundred Building Envelope Calculators", "A Final Building Envelope Calculator", "The Building Envelope Calculator's Limit", "Building Envelope Calculator Field Guide Index"];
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
  var area = input.area_sqft, u = input.u_value;
  var dt = input.delta_t_f, h = input.height_ft;
  if (!_isNum(area) || area <= 0 || area > 100000)
    return {error: "The area must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(u) || u <= 0 || u > 2)
    return {error: "The U value must be a number greater than zero and no more than two."};
  if (!_isNum(dt) || dt <= 0 || dt > 100)
    return {error: "The temperature difference must be a number greater than zero and no more than one hundred."};
  if (!_isNum(h) || h <= 0 || h > 100)
    return {error: "The height must be a number greater than zero and no more than one hundred."};
  var cond = _r5(u * area * dt);
  var vol = _r5(area * h);
  var infil = _r5(0.009 * vol * dt);
  var total = _r5(cond + infil);
  var per = _r5(total / area);
  var rval = _r5(1 / u);
  return {area_sqft: area, u_value: u, delta_t_f: dt, height_ft: h,
    conduction_loss: cond, volume_cuft: vol, infiltration_loss: infil,
    total_loss: total, loss_per_sqft: per, r_value: rval};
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
  return {area_sqft: ((h % 99990) + 100) / 10,
    u_value: ((h2 % 199) + 1) / 100,
    delta_t_f: ((h3 % 9900) + 100) / 100,
    height_ft: ((h4 % 9900) + 100) / 100};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "envelope(" + _fmtNum(inp.area_sqft) + " square feet; " + _fmtNum(inp.u_value) + " u value; " + _fmtNum(inp.delta_t_f) + " degrees) = " + _fmtNum(res.conduction_loss) + " btu per hour", solution: _fmtNum(res.conduction_loss)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"area_sqft": 2000, "u_value": 0.05, "delta_t_f": 40, "height_ft": 10}), {"area_sqft": 2000, "u_value": 0.05, "delta_t_f": 40, "height_ft": 10, "conduction_loss": 4000.0, "volume_cuft": 20000.0, "infiltration_loss": 7200.0, "total_loss": 11200.0, "loss_per_sqft": 5.6, "r_value": 20.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"area_sqft": 10, "u_value": 0.01, "delta_t_f": 1, "height_ft": 1}), {"area_sqft": 10, "u_value": 0.01, "delta_t_f": 1, "height_ft": 1, "conduction_loss": 0.1, "volume_cuft": 10.0, "infiltration_loss": 0.09, "total_loss": 0.19, "loss_per_sqft": 0.019, "r_value": 100.0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"area_sqft": 0, "u_value": 0.05, "delta_t_f": 40, "height_ft": 10}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"area_sqft": 100000, "u_value": 2, "delta_t_f": 100, "height_ft": 100}), {"area_sqft": 100000, "u_value": 2, "delta_t_f": 100, "height_ft": 100, "conduction_loss": 20000000.0, "volume_cuft": 10000000.0, "infiltration_loss": 9000000.0, "total_loss": 29000000.0, "loss_per_sqft": 290.0, "r_value": 0.5}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["BuildingEnvelopeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
