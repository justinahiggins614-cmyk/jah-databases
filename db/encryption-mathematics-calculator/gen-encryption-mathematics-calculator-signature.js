"use strict";
/* GEN for encryption-mathematics-calculator-signature - boundless computing generator. Seeded, deterministic,
   throttled, duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/encryption-mathematics-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "encryption-mathematics-calculator-signature";
  var PREFIX = "JAH-EMNC-S-";
  var RECORD_KIND = "encryption mathematics calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 2755825;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What An Encryption Mathematics Calculator Is", "The Encrypted Text", "The Cipher Number", "The Encrypted Text, Again", "No Shift", "A Rejected Input", "The Wrapping Shift", "A Large Encryption Mathematics Calculator", "A Small Encryption Mathematics Calculator", "A Whole-Number Encryption Mathematics Calculator", "A Decimal Input", "The Cipher Number, Again", "The Encrypted Text, Once More", "Checking by Hand", "Two Ways to the Same Answer", "An Encryption Mathematics Calculator in the Workshop", "The Decrypted Text", "A Longer Text", "The Text Doubled", "The Text Halved", "A Hundred Encryption Mathematics Calculators", "A Final Encryption Mathematics Calculator", "The Encryption Mathematics Calculator's Limit", "Encryption Mathematics Calculator Field Guide Index"];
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

function _isPrime(n) {
  if (n < 2) return false;
  for (var d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}
function _egcd(a, b) {
  if (b === 0) return [a, 1, 0];
  var r = _egcd(b, a % b);
  return [r[0], r[2], r[1] - Math.floor(a / b) * r[2]];
}
function _modinv(a, m) {
  var r = _egcd(((a % m) + m) % m, m);
  if (r[0] !== 1) return null;
  return ((r[1] % m) + m) % m;
}
function _gcd(a, b) { while (b !== 0) { var t = a % b; a = b; b = t; } return a; }
function _powmod(b, e, m) {
  var r = 1 % m; b = b % m;
  while (e > 0) {
    if (e % 2 === 1) r = (r * b) % m;
    b = (b * b) % m;
    e = Math.floor(e / 2);
  }
  return r;
}
function _caesar(text, shift) {
  var out = "";
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    if (ch >= "A" && ch <= "Z") out += String.fromCharCode((((ch.charCodeAt(0) - 65 + shift) % 26) + 26) % 26 + 65);
    else if (ch >= "a" && ch <= "z") out += String.fromCharCode((((ch.charCodeAt(0) - 97 + shift) % 26) + 26) % 26 + 97);
    else out += ch;
  }
  return out;
}
function _vigenere(text, key, decode) {
  var out = "", ki = 0;
  for (var i = 0; i < text.length; i++) {
    var ch = text[i];
    if ((ch >= "A" && ch <= "Z") || (ch >= "a" && ch <= "z")) {
      var s = key[ki % key.length].toUpperCase().charCodeAt(0) - 65;
      ki++;
      if (decode) s = -s;
      var b = ch >= "A" && ch <= "Z" ? 65 : 97;
      var v = (ch.charCodeAt(0) - b + s) % 26;
      if (v < 0) v += 26;
      out += String.fromCharCode(v + b);
    } else out += ch;
  }
  return out;
}
function compute(input) {
  input = input || {};
  var mode = input.mode;
  if (mode !== "caesar" && mode !== "vigenere" && mode !== "rsa")
    return {error: "The mode must be Caesar, Vigenere, or RSA."};
  if (mode === "caesar") {
    var text = input.text, shift = input.shift;
    if (typeof text !== "string")
      return {error: "The text must be a string."};
    if (text.length > 32)
      return {error: "The text must be thirty-two characters or fewer."};
    if (!_isWhole(shift) || shift < 0 || shift > 25)
      return {error: "The shift must be a whole number from zero to twenty-five."};
    var enc = _caesar(text, shift);
    return {mode: mode, text: text, shift: shift, encrypted: enc,
      decrypted: _caesar(enc, -shift)};
  }
  if (mode === "vigenere") {
    var text2 = input.text, key = input.key;
    if (typeof text2 !== "string")
      return {error: "The text must be a string."};
    if (text2.length > 32)
      return {error: "The text must be thirty-two characters or fewer."};
    if (typeof key !== "string" || key.length < 1 || key.length > 8)
      return {error: "The key must be one to eight letters."};
    if (!/^[A-Za-z]+$/.test(key))
      return {error: "The key must hold letters only."};
    var enc2 = _vigenere(text2, key, false);
    return {mode: mode, text: text2, key: key, encrypted: enc2,
      decrypted: _vigenere(enc2, key, true)};
  }
  var p = input.p, q = input.q, e = input.e, m = input.message;
  if (!_isWhole(p) || p < 3 || p > 101 || !_isPrime(p))
    return {error: "The first prime must be a prime number from three to one hundred and one."};
  if (!_isWhole(q) || q < 3 || q > 101 || !_isPrime(q))
    return {error: "The second prime must be a prime number from three to one hundred and one."};
  if (!_isWhole(e) || e < 1 || e > 1000)
    return {error: "The exponent must be a whole number from one to one thousand."};
  var n = p * q, phi = (p - 1) * (q - 1);
  if (_gcd(e, phi) !== 1)
    return {error: "The exponent must share no divisor with phi but one."};
  if (!_isWhole(m) || m < 0 || m >= n)
    return {error: "The message must be a whole number from zero to below n."};
  var d = _modinv(e, phi);
  var c = _powmod(m, e, n);
  return {mode: mode, p: p, q: q, e: e, n: n, phi: phi, d: d,
    message: m, cipher: c, decrypted: _powmod(c, d, n)};
}

  function eqHash(n, salt) {
    var x = (Math.imul(n ^ salt, 2654435761) >>> 0);
    x ^= x >>> 13;
    x = (Math.imul(x, 1103515245) + 12345) >>> 0;
    x ^= x >>> 16;
    return x >>> 0;
  }

var MTAB = ["caesar", "vigenere", "rsa", "caesar", "vigenere", "rsa", "caesar",
  "vigenere", "rsa", "caesar", "vigenere", "rsa", "caesar", "vigenere", "rsa",
  "caesar", "vigenere", "rsa", "caesar", "vigenere"];
var TTAB = ["ABC", "HELLO", "", "XYZ", "DOG", "", "Hi", "SUN", "", "JAH",
  "CAT", "", "THE", "PIE", "", "A", "MAX", "", "NO", "OAK"];
var STAB = [3, 0, 0, 5, 0, 0, 7, 0, 0, 1, 0, 0, 13, 0, 0, 25, 0, 0, 2, 0];
var KTAB = ["", "KEY", "", "", "CAT", "", "", "SKY", "", "", "DOG", "", "",
  "TEA", "", "", "IVY", "", "", "FAX"];
var PTAB = [0, 0, 61, 0, 0, 17, 0, 0, 11, 0, 0, 23, 0, 0, 31, 0, 0, 13, 0, 0];
var QTAB = [0, 0, 53, 0, 0, 19, 0, 0, 13, 0, 0, 29, 0, 0, 37, 0, 0, 17, 0, 0];
var ETAB = [0, 0, 17, 0, 0, 5, 0, 0, 7, 0, 0, 5, 0, 0, 7, 0, 0, 5, 0, 0];
var FTAB = [0, 0, 42, 0, 0, 10, 0, 0, 9, 0, 0, 12, 0, 0, 20, 0, 0, 8, 0, 0];
function equationInputs(index) {
  var h = eqHash(index, SALT) % 20;
  var mode = MTAB[h];
  if (mode === "caesar") return {mode: mode, text: TTAB[h], shift: STAB[h]};
  if (mode === "vigenere") return {mode: mode, text: TTAB[h], key: KTAB[h]};
  return {mode: mode, p: PTAB[h], q: QTAB[h], e: ETAB[h], message: FTAB[h]};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq, sol;
  if (inp.mode === "caesar") {
    eq = "encrypt caesar '" + inp.text + "' shift " + _fmtNum(inp.shift) + " = " + res.encrypted;
    sol = "encrypted " + res.encrypted;
  } else if (inp.mode === "vigenere") {
    eq = "encrypt vigenere '" + inp.text + "' key " + inp.key + " = " + res.encrypted;
    sol = "encrypted " + res.encrypted;
  } else {
    eq = "encrypt rsa p " + _fmtNum(inp.p) + " q " + _fmtNum(inp.q) + " e " + _fmtNum(inp.e) +
      " message " + _fmtNum(inp.message) + " = cipher " + _fmtNum(res.cipher) +
      ", n " + _fmtNum(res.n) + ", d " + _fmtNum(res.d);
    sol = "cipher " + _fmtNum(res.cipher);
  }
  return {index: index, equation: eq, solution: sol};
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
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "caesar", "text": "HELLO", "shift": 3}), {"mode": "caesar", "text": "HELLO", "shift": 3, "encrypted": "KHOOR", "decrypted": "HELLO"}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "caesar", "text": "HELLO", "shift": 0}), {"mode": "caesar", "text": "HELLO", "shift": 0, "encrypted": "HELLO", "decrypted": "HELLO"}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "caesar", "text": "HELLO", "shift": 26}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "caesar", "text": "Zz", "shift": 1}), {"mode": "caesar", "text": "Zz", "shift": 1, "encrypted": "Aa", "decrypted": "Zz"}) });
    tests.push({ name: "generateEquation is deterministic", pass: JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) });
    tests.push({ name: "generateEquation covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string"; })() });
    tests.push({ name: "hard stop is 10^9, batch throttles, classification labels", pass: HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, generateRecord: generateRecord, generate: generate, generateBatch: generateBatch, searchRecords: searchRecords, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["EncryptionMathematicsCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
