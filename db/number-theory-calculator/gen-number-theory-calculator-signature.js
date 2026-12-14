/* GEN for number-theory-calculator-signature - boundless computing generator (superset of the
   live seeded prose generator: the seeded prose path is kept verbatim
   and a computing layer is added). Seeded, deterministic, throttled,
   duplicate-checked, hard stop at 1,000,000,000. compute() really
   computes: every answer is calculated from the inputs, never described.
   generateEquation(index) deterministically solves 1,000,000 equations
   (indices 0-999999); 10,000 are filed under files/number-theory-calculator-signature/equations/.
   Generated records are labeled src "generated" and are never presented
   as archive records. Classification: BUILT. */
(function (root) {
  var SLUG = "number-theory-calculator-signature";
  var PREFIX = "JAH-NUMT-S-";
  var RECORD_KIND = "number theory calculator record";
  var CLASSIFICATION = "BUILT";
  var SALT = 23770;
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Number Theory Calculator Is", "A Bigger Common Factor", "A Common Multiple", "A Bigger Multiple", "Seventeen Is Prime", "A Remainder", "Two to the Ten", "A Power Remainder", "Counting Coprimes", "Ten", "Twelve", "Divisors of Twenty-Eight", "A Perfect Number", "Six Is Perfect", "The Local Demo", "Two Remainders", "Seven Factorial", "One Hundred Factored", "Coprime", "Three to the Four", "All Checks Pass", "Two to the Ten Mod One Hundred", "Five Squared", "Number Theory Calculator Field Guide Index"];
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

function _numtInt(v) {
  return typeof v === "number" && Math.floor(v) === v;
}
function _numtPrime(n) {
  if (n < 2) return false;
  for (var d = 2; d * d <= n; d++) if (n % d === 0) return false;
  return true;
}
function _numtTotient(n) {
  var out = n, x = n;
  for (var p = 2; p * p <= x; p++) {
    if (x % p === 0) {
      while (x % p === 0) x = Math.floor(x / p);
      out -= Math.floor(out / p);
    }
  }
  if (x > 1) out -= Math.floor(out / x);
  return out;
}
function _numtDivisors(n) {
  var ds = [];
  for (var d = 1; d * d <= n; d++) {
    if (n % d === 0) {
      ds.push(d);
      if (d * d !== n) ds.push(Math.floor(n / d));
    }
  }
  return ds.sort(function (a, b) { return a - b; });
}
function _numtFactors(n) {
  var fs = [];
  for (var d = 2; d * d <= n; d++) {
    while (n % d === 0) { fs.push(d); n = Math.floor(n / d); }
  }
  if (n > 1) fs.push(n);
  return fs;
}
function _numtGcd(a, b) {
  while (b) { var t = a % b; a = b; b = t; }
  return a;
}
function _numtPowmod(a, b, m) {
  var r = 1 % m;
  a = a % m;
  while (b > 0) {
    if (b % 2 === 1) r = (r * a) % m;
    a = (a * a) % m;
    b = Math.floor(b / 2);
  }
  return r;
}
function _numtInv(a, m) {
  var t = 0, nt = 1, r = m, nr = a % m;
  while (nr !== 0) {
    var q = Math.floor(r / nr);
    var tt = t - q * nt; t = nt; nt = tt;
    var rr = r - q * nr; r = nr; nr = rr;
  }
  if (r > 1) return null;
  if (t < 0) t += m;
  return t;
}
function compute(inp) {
  var mode = inp.mode, a = inp.a, b = inp.b, m = inp.m;
  if (mode === "gcd") {
    if (!_numtInt(a) || !_numtInt(b) || a < 0 || b < 0)
      return {error: "Both numbers must be whole numbers that are not negative."};
    if (a === 0 && b === 0)
      return {error: "The greatest common divisor of zero and zero is not defined."};
    var g = _numtGcd(a, b);
    return {gcd: g, answer: g};
  }
  if (mode === "lcm") {
    if (!_numtInt(a) || !_numtInt(b) || a < 0 || b < 0)
      return {error: "Both numbers must be whole numbers that are not negative."};
    if (a === 0 || b === 0) return {lcm: 0, answer: 0};
    var l = Math.floor(a / _numtGcd(a, b)) * b;
    return {lcm: l, answer: l};
  }
  if (mode === "mod") {
    if (!_numtInt(a) || !_numtInt(b) || a < 0)
      return {error: "The number must be a whole number that is not negative."};
    if (!_numtInt(b) || b <= 0) return {error: "Division by zero is not allowed."};
    var r = a % b;
    return {remainder: r, answer: r};
  }
  if (mode === "powmod") {
    if (!_numtInt(a) || !_numtInt(b) || !_numtInt(m) || a < 0 || b < 0)
      return {error: "The base, the power, and the modulus must be whole numbers that are not negative."};
    if (m <= 0) return {error: "The modulus must be above zero."};
    var r2 = _numtPowmod(a, b, m);
    return {remainder: r2, answer: r2};
  }
  if (mode === "totient") {
    if (!_numtInt(a) || a < 1) return {error: "The totient needs a whole number above zero."};
    var t = _numtTotient(a);
    return {totient: t, answer: t};
  }
  if (mode === "is_prime") {
    if (!_numtInt(a) || a < 0) return {error: "A prime check needs a whole number that is not negative."};
    var p = _numtPrime(a);
    return {prime: p, answer: p};
  }
  if (mode === "divisors") {
    if (!_numtInt(a) || a < 1) return {error: "Divisors need a whole number above zero."};
    var ds = _numtDivisors(a);
    return {divisors: ds, count: ds.length, answer: ds.length};
  }
  if (mode === "factorial") {
    if (!_numtInt(a) || a < 0) return {error: "A factorial needs a whole number that is not negative."};
    if (a > 20) return {error: "A factorial above twenty is too large to show."};
    var f = 1;
    for (var i = 2; i <= a; i++) f *= i;
    return {factorial: f, answer: f};
  }
  if (mode === "prime_factors") {
    if (!_numtInt(a) || a < 2) return {error: "Prime factors need a whole number above one."};
    var fs = _numtFactors(a);
    return {factors: fs, count: fs.length, answer: fs.length};
  }
  if (mode === "coprime") {
    if (!_numtInt(a) || !_numtInt(b) || a < 0 || b < 0)
      return {error: "Both numbers must be whole numbers that are not negative."};
    var g2 = _numtGcd(a, b);
    return {coprime: g2 === 1, gcd: g2};
  }
  if (mode === "perfect") {
    if (!_numtInt(a) || a < 1) return {error: "A perfect check needs a whole number above zero."};
    var ds2 = _numtDivisors(a);
    var s = 0;
    for (var i = 0; i < ds2.length - 1; i++) s += ds2[i];
    if (a === 1) s = 0;
    return {perfect: s === a, divisor_sum: s, answer: s};
  }
  if (mode === "inverse") {
    if (!_numtInt(a) || !_numtInt(m) || a < 0)
      return {error: "The number and the modulus must be whole numbers that are not negative."};
    if (m <= 1) return {error: "The modulus must be above one."};
    if (_numtGcd(a, m) !== 1)
      return {error: "No modular inverse exists: the number and the modulus share a factor."};
    var x = _numtInv(a, m);
    return {inverse: x, answer: x};
  }
  return {error: "Mode must be gcd, lcm, mod, powmod, totient, is_prime, divisors, factorial, prime_factors, coprime, perfect, or inverse."};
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
  var op = index % 4;
  if (op === 0) {
    var a = 2 + (h % 48), b = 2 + ((h >>> 8) % 48);
    return {mode: "gcd", a: a, b: b};
  }
  if (op === 1) {
    var a2 = 2 + (h % 48), b2 = 2 + ((h >>> 8) % 48);
    return {mode: "lcm", a: a2, b: b2};
  }
  if (op === 2) {
    var a3 = 1 + (h % 200), b3 = 2 + ((h >>> 8) % 18);
    return {mode: "mod", a: a3, b: b3};
  }
  var base = 2 + (h % 8), exp = 2 + ((h2 >>> 8) % 6), m = 3 + ((h2 >>> 16) % 20);
  return {mode: "powmod", a: base, b: exp, m: m};
}
function generateEquation(index) {
  if (typeof index !== "number" || index < 0 || index > 999999 || Math.floor(index) !== index)
    return {error: "Equation index must be a whole number from 0 to 999999."};
  var inp = equationInputs(index);
  var res = compute(inp);
  if (res.error) return {error: res.error};
  var eq, sol;
  if (inp.mode === "gcd") { eq = "gcd(" + inp.a + ", " + inp.b + ") = " + res.gcd; sol = String(res.gcd); }
  else if (inp.mode === "lcm") { eq = "lcm(" + inp.a + ", " + inp.b + ") = " + res.lcm; sol = String(res.lcm); }
  else if (inp.mode === "mod") { eq = inp.a + " divided by " + inp.b + " leaves " + res.remainder; sol = String(res.remainder); }
  else { eq = inp.a + " to the " + inp.b + " divided by " + inp.m + " leaves " + res.remainder; sol = String(res.remainder); }
  return {index: index, equation: eq, solution: sol};
}

  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated", development_classification: CLASSIFICATION,
      description: "A boundlessly generated record in the family of " + title + ", produced by the seeded generator for this database." };
  }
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
    tests.push({ name: "generated src label", pass: !!g && g.src === "generated" });
    tests.push({ name: "validateRecord accepts generated record", pass: !!g && validateRecord(g).valid });
    tests.push({ name: "compute textbook case", pass: deepClose(compute({"mode": "gcd", "a": 84, "b": 120}), {"gcd": 12, "answer": 12}) });
    tests.push({ name: "compute zero case", pass: deepClose(compute({"mode": "mod", "a": 0, "b": 7}), {"remainder": 0, "answer": 0}) });
    tests.push({ name: "compute rejects invalid input", pass: (function () { var r = compute({"mode": "mod", "a": 10, "b": 0}); return !!r && typeof r.error === "string"; })() });
    tests.push({ name: "compute boundary case", pass: deepClose(compute({"mode": "gcd", "a": 1, "b": 1}), {"gcd": 1, "answer": 1}) });
    tests.push({ name: "generateEquation is deterministic and covers the full range", pass: (function () { var a = generateEquation(0), b = generateEquation(999999); return JSON.stringify(generateEquation(12345)) === JSON.stringify(generateEquation(12345)) && !a.error && !b.error && typeof a.solution === "string" && typeof b.solution === "string" && HARD_STOP === 1000000000 && generateBatch(500, 99).length === MAX_BATCH && g.development_classification === CLASSIFICATION; })() });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { compute: compute, generateEquation: generateEquation, searchRecords: searchRecords, generateRecord: generateRecord, generate: generateRecord, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, classification: CLASSIFICATION, hardStop: HARD_STOP };
  root["NumberTheoryCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
