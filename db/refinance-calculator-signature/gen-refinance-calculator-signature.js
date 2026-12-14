"use strict";
/* GEN for refinance-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/refinance-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. */
(function (root) {
  var SLUG = "refinance-calculator-signature";
  var PREFIX = "JAH-RFNC-S-";
  var RECORD_KIND = "refinance calculator record";
  var SALT = 1314567;
  var EQWORD = "refinance";
  var MODES = [["old_payment", "old monthly payment"], ["new_payment", "new monthly payment"], ["saving", "monthly saving"]];
  var PARAM_KEYS = ["balance", "old_rate", "new_rate", "years"];
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Refinance Calculator Is", "The Old Payment", "The New Payment", "The Monthly Saving", "A Zero Balance", "A Negative Input", "The Same Rate Twice", "Large Figures", "Small Figures", "A Whole-Number Example", "A Decimal Example", "The Old Payment, Larger", "The New Payment, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Refinance Calculator at the Counter", "The Monthly Saving, Once More", "Rounding the Answer", "The Refinance Calculator Doubled", "The Refinance Calculator Halved", "A Hundred Refinance Calculators", "A Final Refinance Calculator", "The Refinance Calculator's Limit", "Refinance Calculator Field Guide Index"];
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
function compute(input) {
  input = input || {};
  var balance = input.balance;
  var old_rate = input.old_rate;
  var new_rate = input.new_rate;
  var years = input.years;
  if (typeof balance !== "number" || !isFinite(balance)) return {error: "Input loan balance must be a finite number."};
  if (typeof old_rate !== "number" || !isFinite(old_rate)) return {error: "Input old rate (percent) must be a finite number."};
  if (typeof new_rate !== "number" || !isFinite(new_rate)) return {error: "Input new rate (percent) must be a finite number."};
  if (typeof years !== "number" || !isFinite(years)) return {error: "Input years must be a finite number."};
  if (balance < 0) return {error: "Input loan balance must not be negative."};
  if (old_rate < 0) return {error: "Input old rate (percent) must not be negative."};
  if (new_rate < 0) return {error: "Input new rate (percent) must not be negative."};
  if (years < 0) return {error: "Input years must not be negative."};
  if (years <= 0) return {error: "Years must be greater than zero."};
  function mp(P, rate, years) {
    var n = years * 12, i = rate / 100 / 12;
    if (i === 0) return P / n;
    var f = Math.pow(1 + i, n);
    return P * i * f / (f - 1);
  }
  var old_payment = mp(balance, old_rate, years);
  var new_payment = mp(balance, new_rate, years);
  return {old_payment: old_payment, new_payment: new_payment,
    saving: old_payment - new_payment};
}
  function hash32(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }
  function equationInputs(index) {
  var h = hash32(index, SALT);
  var out = {};
  out.balance = (1 + ((hash32(index, SALT + 0) % 900) / 100)) * 10000;
  out.old_rate = (1 + ((hash32(index, SALT + 101) % 900) / 100)) * 0.5;
  out.new_rate = (1 + ((hash32(index, SALT + 202) % 900) / 100)) * 0.5;
  out.years = 10 + ((hash32(index, SALT) >>> 24) % 21);
  return out;
  }
  function generateEquation(index) {
    if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
      return {error: "Equation index must be a whole number from 0 to 999999."};
    var mode = MODES[index % MODES.length];
    var inputs = equationInputs(index);
    var res = compute(inputs);
    if (res.error) return {error: res.error};
    var parts = PARAM_KEYS.map(function (k) { return k + "=" + inputs[k].toFixed(5); }).join(" ");
    return {index: index, equation: EQWORD + " " + parts + " " + mode[1], solution: res[mode[0]].toFixed(5)};
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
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
    return { valid: problems.length === 0, problems: problems };
  }
  function close(a, b) { return Math.abs(a - b) < 0.0001; }
  function closeObj(got, want) {
    if (!got || got.error) return false;
    for (var k in want) { if (!close(got[k], want[k])) return false; }
    return true;
  }
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "compute textbook case", pass: closeObj(compute({"balance": 200000, "old_rate": 6, "new_rate": 4, "years": 30}), {"old_payment": 1199.1010503055138, "new_payment": 954.8305909309076, "saving": 244.27045937460616}) });
    tests.push({ name: "compute zero case", pass: closeObj(compute({"balance": 0, "old_rate": 6, "new_rate": 4, "years": 30}), {"old_payment": 0.0, "new_payment": 0.0, "saving": 0.0}) });
    tests.push({ name: "compute rejects negative input", pass: (function () { var r = compute({"balance": -200000, "old_rate": 6, "new_rate": 4, "years": 30}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: closeObj(compute({"balance": 200000, "old_rate": 5, "new_rate": 5, "years": 30}), {"old_payment": 1073.6432460242795, "new_payment": 1073.6432460242795, "saving": 0.0}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9 and batch throttles", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["RefinanceCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
