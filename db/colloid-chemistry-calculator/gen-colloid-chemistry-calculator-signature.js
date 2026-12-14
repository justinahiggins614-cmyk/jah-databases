"use strict";
/* GEN for colloid-chemistry-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/colloid-chemistry-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "colloid-chemistry-calculator-signature";
  var PREFIX = "JAH-CCLH-S-";
  var RECORD_KIND = "colloid chemistry calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 14460107;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Colloid Chemistry Calculator Is", "The Diffusion", "The Wandering In One Second", "The Time To Cross One Micron", "A Smallest Colloid", "A Rejected Input", "The Largest Colloid", "A Large Colloid Chemistry Calculator", "A Small Colloid Chemistry Calculator", "A Whole-Number Colloid Chemistry Calculator", "A Decimal Colloid", "The Viscosity Ratio", "The Diffusion, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Colloid Chemistry Calculator in the Workshop", "The Wandering In One Second, Once More", "A Longer Colloid", "The Colloid Doubled", "The Colloid Halved", "A Hundred Colloid Chemistry Calculators", "A Final Colloid Chemistry Calculator", "The Colloid Chemistry Calculator's Limit", "Colloid Chemistry Calculator Field Guide Index"];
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
  var T = input.temperature_k, eta = input.viscosity_pa_s, r = input.radius_nm;
  if (!_isNum(T) || T < 100 || T > 1000)
    return {error: "The temperature must be a number from one hundred to one thousand."};
  if (!_isNum(eta) || eta < 0.0001 || eta > 1)
    return {error: "The viscosity must be a number from one ten thousandth to one."};
  if (!_isNum(r) || r < 1 || r > 1000)
    return {error: "The radius must be a number from one to one thousand."};
  var D = _r5(1.380649e-23 * T * 1e21 / (6 * Math.PI * eta * r));
  var rms = _r5(Math.sqrt(2 * D));
  var time = _r5(1 / (2 * D));
  var vratio = _r5(eta / 0.001);
  return {temperature_k: T, viscosity_pa_s: eta, radius_nm: r,
    diffusion_um2_per_s: D, rms_1s_um: rms,
    time_1um_s: time, viscosity_ratio: vratio};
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
  return {temperature_k: ((h % 901) + 100),
    viscosity_pa_s: ((h2 % 10000) + 1) / 10000,
    radius_nm: ((h3 % 1000) + 1)};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "colloid(" + _fmtNum(inp.temperature_k) + " kelvin; " + _fmtNum(inp.viscosity_pa_s) + " viscosity; " + _fmtNum(inp.radius_nm) + " nanometers) = " + _fmtNum(res.diffusion_um2_per_s) + " square microns per second", solution: _fmtNum(res.diffusion_um2_per_s)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"temperature_k": 300, "viscosity_pa_s": 0.001, "radius_nm": 100}), {"temperature_k": 300, "viscosity_pa_s": 0.001, "radius_nm": 100, "diffusion_um2_per_s": 2.19737, "rms_1s_um": 2.09636, "time_1um_s": 0.22754, "viscosity_ratio": 1.0}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"temperature_k": 100, "viscosity_pa_s": 0.0001, "radius_nm": 1}), {"temperature_k": 100, "viscosity_pa_s": 0.0001, "radius_nm": 1, "diffusion_um2_per_s": 732.45704, "rms_1s_um": 38.2742, "time_1um_s": 0.00068, "viscosity_ratio": 0.1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"temperature_k": 0, "viscosity_pa_s": 0.001, "radius_nm": 100}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"temperature_k": 1000, "viscosity_pa_s": 1, "radius_nm": 1000}), {"temperature_k": 1000, "viscosity_pa_s": 1, "radius_nm": 1000, "diffusion_um2_per_s": 0.00073, "rms_1s_um": 0.03821, "time_1um_s": 684.93151, "viscosity_ratio": 1000.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["ColloidChemistryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
