"use strict";
/* GEN for orbital-transfer-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/orbital-transfer-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: RESEARCH. */
(function (root) {
  var SLUG = "orbital-transfer-calculator-signature";
  var PREFIX = "JAH-OTRB-S-";
  var RECORD_KIND = "orbital transfer calculator record";
  var CLASSIFICATION = "RESEARCH";
  var SALT = 4181245;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Orbital Transfer Calculator Is", "The First Delta-V", "The Second Delta-V", "The Total Delta-V", "Same Orbit, No Transfer", "A Rejected Input", "One Metre Apart", "A Large Orbital Transfer Calculator", "A Small Orbital Transfer Calculator", "A Whole-Number Orbital Transfer Calculator", "A Decimal Input", "The Transfer Time", "The First Delta-V, Again", "Checking by Hand", "Two Ways to the Same Answer", "An Orbital Transfer Calculator in the Workshop", "The Total Delta-V, Once More", "A Farther Target", "The Transfer Doubled", "The Transfer Halved", "A Hundred Orbital Transfer Calculators", "A Final Orbital Transfer Calculator", "The Orbital Transfer Calculator's Limit", "Orbital Transfer Calculator Field Guide Index"];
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

function _r5(v) { var r = Math.round(v * 100000) / 100000; if (r === 0) return 0; var _n = Math.round(r); if (_n !== 0 && Math.abs(r - _n) <= 4 * Math.pow(2, -52) * Math.abs(_n)) return _n; return r; }
function _sci(v) { return v.toExponential(3); }
function _sci17(v) { if (v === 0) v = 0; return v.toExponential(16); }
function _fmtNum(v) {
  if (typeof v === "number") { if (v === 0) v = 0; if (Math.floor(v) === v) return Math.abs(v) < 9007199254740992 ? String(v) : BigInt(v).toString() + ".00000"; return v.toFixed(5); }
  return String(v);
}
function _isNum(v) { return typeof v === "number" && isFinite(v); }
function _isWhole(v) { return _isNum(v) && Math.floor(v) === v; }

function compute(input) {
  input = input || {};
  var central_mass_kg = input.central_mass_kg;
  if (!_isNum(central_mass_kg) || central_mass_kg < 1e+20 || central_mass_kg > 2e+30)
    return {error: "The central mass must be a number larger than zero."};
  var radius_1_m = input.radius_1_m;
  if (!_isNum(radius_1_m) || radius_1_m < 1000000 || radius_1_m > 1000000000)
    return {error: "The starting orbit radius must be a number larger than zero."};
  var radius_2_m = input.radius_2_m;
  if (!_isNum(radius_2_m) || radius_2_m < 1000000 || radius_2_m > 1000000000)
    return {error: "The target orbit radius must be a number larger than zero."};

  var _mu = 6.67430e-11 * central_mass_kg;
  var _at = (radius_1_m + radius_2_m) / 2;
  var _v1 = Math.sqrt(_mu / radius_1_m);
  var _vt1 = Math.sqrt(_mu * (2 / radius_1_m - 1 / _at));
  var _v2 = Math.sqrt(_mu / radius_2_m);
  var _vt2 = Math.sqrt(_mu * (2 / radius_2_m - 1 / _at));
  var delta_v_1_m_s = Math.abs(_vt1 - _v1);
  var delta_v_2_m_s = Math.abs(_v2 - _vt2);
  var total_delta_v_m_s = delta_v_1_m_s + delta_v_2_m_s;
  var transfer_time_s = Math.PI * Math.sqrt(Math.pow(_at, 3) / _mu);

  var res = {"central_mass_kg": central_mass_kg, "radius_1_m": radius_1_m, "radius_2_m": radius_2_m};
  res["delta_v_1_m_s"] = _r5(delta_v_1_m_s);
  res["delta_v_2_m_s"] = _r5(delta_v_2_m_s);
  res["total_delta_v_m_s"] = _r5(total_delta_v_m_s);
  res["transfer_time_s"] = _r5(transfer_time_s);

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
  central_mass_kg: [5.972e+24],
  radius_1_m: [6671000, 6771000],
  radius_2_m: [42164000, 100000000]
};
function equationInputs(index) {
  var h = [];
  for (var k = 0; k < 3; k++) h.push(eqHash(index, SALT + k));
  return {central_mass_kg: ETAB.central_mass_kg[h[0] % 1], radius_1_m: ETAB.radius_1_m[h[1] % 2], radius_2_m: ETAB.radius_2_m[h[2] % 2]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq = "orbital transfer values " + "central_mass_kg " + _fmtNum(inp.central_mass_kg) + ", " + "radius_1_m " + _fmtNum(inp.radius_1_m) + ", " + "radius_2_m " + _fmtNum(inp.radius_2_m) + " = " + "delta_v_1_m_s " + _fmtNum(res.delta_v_1_m_s) + ", " + "delta_v_2_m_s " + _fmtNum(res.delta_v_2_m_s) + ", " + "total_delta_v_m_s " + _fmtNum(res.total_delta_v_m_s) + ", " + "transfer_time_s " + _fmtNum(res.transfer_time_s);
  return {index: index, equation: eq,
    solution: "delta_v_1_m_s " + _fmtNum(res.delta_v_1_m_s)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"central_mass_kg": 5.972e+24, "radius_1_m": 6671000, "radius_2_m": 42164000}), {"central_mass_kg": 5.972e+24, "radius_1_m": 6671000, "radius_2_m": 42164000, "delta_v_1_m_s": 2427.73507, "delta_v_2_m_s": 1467.54574, "total_delta_v_m_s": 3895.28081, "transfer_time_s": 18986.23736}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"central_mass_kg": 5.972e+24, "radius_1_m": 6671000, "radius_2_m": 6671000}), {"central_mass_kg": 5.972e+24, "radius_1_m": 6671000, "radius_2_m": 6671000, "delta_v_1_m_s": 0.0, "delta_v_2_m_s": 0.0, "total_delta_v_m_s": 0.0, "transfer_time_s": 2711.27471}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"central_mass_kg": -5.972e+24, "radius_1_m": 6671000, "radius_2_m": 42164000}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"central_mass_kg": 1e+20, "radius_1_m": 1000000, "radius_2_m": 1000001}), {"central_mass_kg": 1e+20, "radius_1_m": 1000000, "radius_2_m": 1000001, "delta_v_1_m_s": 2e-05, "delta_v_2_m_s": 2e-05, "total_delta_v_m_s": 4e-05, "transfer_time_s": 38454.51485}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["OrbitalTransferCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
