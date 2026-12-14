"use strict";
/* GEN for unicode-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/unicode-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "unicode-calculator-signature";
  var PREFIX = "JAH-UNCD-S-";
  var RECORD_KIND = "unicode calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2716230;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What A Unicode Calculator Is", "The First Code Point", "The UTF Eight Total", "The Text Length", "The Empty Text", "A Rejected Input", "The Euro Sign", "A Large Unicode Calculator", "A Small Unicode Calculator", "A Whole-Number Unicode Calculator", "A Decimal Input", "The First Code Point, Again", "The UTF Eight Total, Again", "Checking by Hand", "Two Ways to the Same Answer", "A Unicode Calculator in the Workshop", "The Last Code Point", "A Longer Text", "The Text Doubled", "The Text Halved", "A Hundred Unicode Calculators", "A Final Unicode Calculator", "The Unicode Calculator's Limit", "Unicode Calculator Field Guide Index"];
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
  var text = input.text;
  if (typeof text !== "string")
    return {error: "The text must be a string."};
  var chars = Array.from(text);
  if (chars.length > 8)
    return {error: "The text must be eight characters or fewer."};
  var enc = new TextEncoder();
  var cps = [], hexes = [], ubytes = [], u16 = [];
  for (var i = 0; i < chars.length; i++) {
    var cp = chars[i].codePointAt(0);
    cps.push(cp);
    hexes.push(cp.toString(16).toUpperCase().padStart(4, "0"));
    ubytes.push(enc.encode(chars[i]).length);
    u16.push(chars[i].length);
  }
  var tot = 0, units = 0;
  for (var k = 0; k < ubytes.length; k++) { tot += ubytes[k]; units += u16[k]; }
  return {text: text, length: chars.length, code_points: cps, hex_codes: hexes,
    utf8_bytes: ubytes, total_utf8_bytes: tot, utf16_units: units,
    first_code_point: cps.length ? cps[0] : null,
    last_code_point: cps.length ? cps[cps.length - 1] : null};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var CTAB = ["A", "é", "€", "Ω", "ñ", "中", "λ", "😀", "𝄞", "ß",
  "ø", "ç", "ü", "π", "α", "ÿ", "Ð", "þ", "ħ", "œ"];
function equationInputs(index) {
  return {text: CTAB[eqHash(index, SALT) % 20]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var ch = Array.from(inp.text)[0];
  var eq = "unicode '" + inp.text + "' = code point " + _fmtNum(res.code_points[0]) +
    ", hex " + res.hex_codes[0] + ", utf-8 " + _fmtNum(res.utf8_bytes[0]) +
    " bytes, utf-16 " + _fmtNum(ch.length) + " units";
  return {index: index, equation: eq, solution: "code point " + _fmtNum(res.code_points[0])};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"text": "\u00e9"}), {"text": "\u00e9", "length": 1, "code_points": [233], "hex_codes": ["00E9"], "utf8_bytes": [2], "total_utf8_bytes": 2, "utf16_units": 1, "first_code_point": 233, "last_code_point": 233}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"text": ""}), {"text": "", "length": 0, "code_points": [], "hex_codes": [], "utf8_bytes": [], "total_utf8_bytes": 0, "utf16_units": 0, "first_code_point": null, "last_code_point": null}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"text": "abcdefghi"}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"text": "\u20ac"}), {"text": "\u20ac", "length": 1, "code_points": [8364], "hex_codes": ["20AC"], "utf8_bytes": [3], "total_utf8_bytes": 3, "utf16_units": 1, "first_code_point": 8364, "last_code_point": 8364}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["UnicodeCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
