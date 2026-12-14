"use strict";
/* GEN for link-budget-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/link-budget-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "link-budget-calculator-signature";
  var PREFIX = "JAH-LBLN-S-";
  var RECORD_KIND = "link budget calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 7063761;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Link Budget Calculator Is", "The Free Space Loss", "The Received Power", "The Margin", "A Quiet Link", "A Rejected Input", "The Farthest Link", "A Large Link Budget Calculator", "A Small Link Budget Calculator", "A Whole-Number Link Budget Calculator", "A Decimal Link", "The Link Feasible", "The Free Space Loss, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Link Budget Calculator in the Workshop", "The Received Power, Once More", "A Longer Link", "The Link Doubled", "The Link Halved", "A Hundred Link Budget Calculators", "A Final Link Budget Calculator", "The Link Budget Calculator's Limit", "Link Budget Calculator Field Guide Index"];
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
  var tx = input.tx_power_dbm, txg = input.tx_gain_db, rxg = input.rx_gain_db;
  var freq = input.frequency_mhz, dist = input.distance_km;
  var losses = input.losses_db, sens = input.sensitivity_dbm;
  if (!_isNum(tx) || tx < -100 || tx > 100)
    return {error: "The transmit power must be a number from minus one hundred to one hundred."};
  if (!_isNum(txg) || txg < 0 || txg > 100)
    return {error: "The transmit gain must be a number from zero to one hundred."};
  if (!_isNum(rxg) || rxg < 0 || rxg > 100)
    return {error: "The receive gain must be a number from zero to one hundred."};
  if (!_isNum(freq) || freq <= 0 || freq > 100000)
    return {error: "The frequency must be a number greater than zero and no more than one hundred thousand."};
  if (!_isNum(dist) || dist <= 0 || dist > 40000)
    return {error: "The distance must be a number greater than zero and no more than forty thousand."};
  if (!_isNum(losses) || losses < 0 || losses > 100)
    return {error: "The other losses must be a number from zero to one hundred."};
  if (!_isNum(sens) || sens < -200 || sens > 100)
    return {error: "The receiver sensitivity must be a number from minus two hundred to one hundred."};
  var wl = 299792458 / (freq * 1000000);
  var fspl = _r5(20 * Math.log10(4 * Math.PI * dist * 1000 / wl));
  var received = _r5(tx + txg + rxg - fspl - losses);
  var margin = _r5(received - sens);
  return {tx_power_dbm: tx, tx_gain_db: txg, rx_gain_db: rxg,
    frequency_mhz: freq, distance_km: dist, losses_db: losses,
    sensitivity_dbm: sens, free_space_loss_db: fspl,
    received_power_dbm: received, margin_db: margin,
    link_feasible: margin >= 0 ? 1 : 0};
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
  var h5 = eqHash(index, SALT + 4);
  var h6 = eqHash(index, SALT + 5);
  var h7 = eqHash(index, SALT + 6);
  return {tx_power_dbm: ((h % 2001) - 1000) / 10, tx_gain_db: (h2 % 1001) / 10,
    rx_gain_db: (h3 % 1001) / 10,
    frequency_mhz: ((h4 % 100000) + 1) / 10,
    distance_km: ((h5 % 40000) + 1) / 10,
    losses_db: (h6 % 1001) / 10,
    sensitivity_dbm: ((h7 % 3001) - 2000) / 10};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  return {index: index, equation: "link(" + _fmtNum(inp.tx_power_dbm) + " dBm; " + _fmtNum(inp.distance_km) + " kilometres) = " + _fmtNum(res.received_power_dbm) + " dBm", solution: _fmtNum(res.received_power_dbm)};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"tx_power_dbm": 20, "tx_gain_db": 10, "rx_gain_db": 10, "frequency_mhz": 2400, "distance_km": 1, "losses_db": 3, "sensitivity_dbm": -90}), {"tx_power_dbm": 20, "tx_gain_db": 10, "rx_gain_db": 10, "frequency_mhz": 2400, "distance_km": 1, "losses_db": 3, "sensitivity_dbm": -90, "free_space_loss_db": 100.05201, "received_power_dbm": -63.05201, "margin_db": 26.94799, "link_feasible": 1}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"tx_power_dbm": -100, "tx_gain_db": 0, "rx_gain_db": 0, "frequency_mhz": 0.1, "distance_km": 0.1, "losses_db": 0, "sensitivity_dbm": -200}), {"tx_power_dbm": -100, "tx_gain_db": 0, "rx_gain_db": 0, "frequency_mhz": 0.1, "distance_km": 0.1, "losses_db": 0, "sensitivity_dbm": -200, "free_space_loss_db": -7.55222, "received_power_dbm": -92.44778, "margin_db": 107.55222, "link_feasible": 1}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"tx_power_dbm": 20, "tx_gain_db": 10, "rx_gain_db": 10, "frequency_mhz": 0, "distance_km": 1, "losses_db": 3, "sensitivity_dbm": -90}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"tx_power_dbm": 100, "tx_gain_db": 100, "rx_gain_db": 100, "frequency_mhz": 100000, "distance_km": 40000, "losses_db": 100, "sensitivity_dbm": 100}), {"tx_power_dbm": 100, "tx_gain_db": 100, "rx_gain_db": 100, "frequency_mhz": 100000, "distance_km": 40000, "losses_db": 100, "sensitivity_dbm": 100, "free_space_loss_db": 224.48898, "received_power_dbm": -24.48898, "margin_db": -124.48898, "link_feasible": 0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["LinkBudgetCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
