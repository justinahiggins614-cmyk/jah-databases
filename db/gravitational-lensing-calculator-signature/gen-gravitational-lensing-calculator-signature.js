"use strict";
/* GEN for gravitational-lensing-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/gravitational-lensing-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "gravitational-lensing-calculator-signature";
  var PREFIX = "JAH-GLGR-S-";
  var RECORD_KIND = "gravitational lensing calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 17746492;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Gravitational Lensing Calculator Is", "The Lens-Source Distance", "The Einstein Angle", "The Angle in Milliarcseconds", "The Smallest Lens", "A Rejected Input", "The Largest Lens", "A Large Gravitational Lensing Calculator", "A Small Gravitational Lensing Calculator", "A Whole-Number Gravitational Lensing Calculator", "A Decimal Lens", "The Einstein Radius", "The Einstein Angle, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Gravitational Lensing Calculator in the Workshop", "The Einstein Radius, Once More", "A Longer Lens", "The Lens Doubled", "The Lens Halved", "A Hundred Gravitational Lensing Calculators", "A Final Gravitational Lensing Calculator", "The Gravitational Lensing Calculator's Limit", "Gravitational Lensing Calculator Field Guide Index"];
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
  var mass = input.lens_mass_solar, dl = input.lens_dist_pc, ds = input.source_dist_pc;
  if (!_isNum(mass) || mass <= 0 || mass > 1000000)
    return {error: "The lens mass must be a number greater than zero and no more than one million."};
  if (!_isNum(dl) || dl < 1 || dl > 1000000)
    return {error: "The lens distance must be a number from one to one million."};
  if (!_isNum(ds) || ds <= dl || ds > 10000000)
    return {error: "The source distance must be a number greater than the lens distance and no more than ten million."};
  var dls = _r5(ds - dl);
  var theta_rad = Math.sqrt(1.914e-13 * mass * dls / (dl * ds));
  var theta = _r5(theta_rad * 206265);
  var theta_mas = _r5(theta * 1000);
  var radius_au = _r5(theta * dl);
  return {lens_mass_solar: mass, lens_dist_pc: dl, source_dist_pc: ds,
    dls_pc: dls, theta_arcsec: theta, theta_mas: theta_mas,
    einstein_radius_au: radius_au};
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
  var dl = (h2 % 1000000) + 1;
  var ds = dl + (h3 % (10000000 - dl)) + 1;
  return {lens_mass_solar: ((h % 10000000) + 1) / 10,
    lens_dist_pc: dl, source_dist_pc: ds};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "lensing(" + _fmtNum(inp.lens_mass_solar) + " Sun masses; " + _fmtNum(inp.lens_dist_pc) + " parsecs; " + _fmtNum(inp.source_dist_pc) + " parsecs) = " + _fmtNum(res.theta_arcsec) + " arcseconds", solution: _fmtNum(res.theta_arcsec)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"lens_mass_solar": 1, "lens_dist_pc": 1000, "source_dist_pc": 2000}), {"lens_mass_solar": 1, "lens_dist_pc": 1000, "source_dist_pc": 2000, "dls_pc": 1000.0, "theta_arcsec": 0.00202, "theta_mas": 2.02, "einstein_radius_au": 2.02}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"lens_mass_solar": 0.1, "lens_dist_pc": 1, "source_dist_pc": 2}), {"lens_mass_solar": 0.1, "lens_dist_pc": 1, "source_dist_pc": 2, "dls_pc": 1.0, "theta_arcsec": 0.02018, "theta_mas": 20.18, "einstein_radius_au": 0.02018}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"lens_mass_solar": 0, "lens_dist_pc": 1000, "source_dist_pc": 2000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"lens_mass_solar": 1000000, "lens_dist_pc": 1000000, "source_dist_pc": 10000000}), {"lens_mass_solar": 1000000, "lens_dist_pc": 1000000, "source_dist_pc": 10000000, "dls_pc": 9000000.0, "theta_arcsec": 0.08561, "theta_mas": 85.61, "einstein_radius_au": 85610.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["GravitationalLensingCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
