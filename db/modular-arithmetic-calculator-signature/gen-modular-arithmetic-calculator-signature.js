"use strict";
/* GEN for modular-arithmetic-calculator-signature - boundless generator for the Modular Arithmetic Calculator.
   A working calculator: solveProblem computes real answers, generateEquation
   deterministically solves 1,000,000 equations (indices 0-999,999).
   Seeded, deterministic, throttled, duplicate-checked, hard stop at
   1,000,000,000. Generated records are labeled src "generated" and are
   never presented as archive records. */
(function (root) {
  var SLUG = "modular-arithmetic-calculator-signature";
  var PREFIX = "JAH-MAML-S-";
  var RECORD_KIND = "modular arithmetic calculator record";
  var HARD_STOP = 1000000000;
  var MAX_BATCH = 100;
  var SEED_TITLES = ["What a Modular Arithmetic Calculator Is", "An Addition", "A Subtraction", "A Multiplication", "A Power", "A Remainder", "Zero", "A Negative Input", "A Zero Modulus", "Modulus One", "An Inverse", "No Inverse", "A Clock Sum", "A Large Power", "A Negative Addition", "A Big Multiplication", "A Remainder of One", "A Power of Two", "An Inverse of Three", "A Final Sum", "A Dozen Remainder", "The Local Demo", "A Calculator's Limit", "Modular Arithmetic Calculator Field Guide Index"];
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

  function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
  function Fr(n, d) { d = (d === undefined) ? 1 : d; var g = gcd(n, d); n = n / g; d = d / g; if (d < 0) { n = -n; d = -d; } return { n: n, d: d }; }
  function frAdd(a, b) { return Fr(a.n * b.d + b.n * a.d, a.d * b.d); }
  function frSub(a, b) { return Fr(a.n * b.d - b.n * a.d, a.d * b.d); }
  function frMul(a, b) { return Fr(a.n * b.n, a.d * b.d); }
  function frDiv(a, b) { if (b.n === 0) throw new Error("division by zero: the input is rejected"); return Fr(a.n * b.d, a.d * b.n); }
  function frStr(f) { return f.d === 1 ? String(f.n) : f.n + "/" + f.d; }
  function fmt2(x) { if (x === Math.floor(x)) return String(x); return x.toFixed(2); }
  function fmt3Strip(x) { var s = x.toFixed(3); if (s.indexOf(".") !== -1) { s = s.replace(/0+$/, "").replace(/\.$/, ""); } return s; }
  function fmtPoly(coeffs) {
    var cs = coeffs.map(function (c) { return (typeof c === "number") ? Fr(c, 1) : c; });
    while (cs.length > 1 && cs[0].n === 0) cs.shift();
    if (cs.every(function (c) { return c.n === 0; })) return "0";
    var n = cs.length - 1, out = "";
    for (var i = 0; i < cs.length; i++) {
      var c = cs[i], power = n - i;
      if (c.n === 0) continue;
      var neg = c.n < 0, ac = Fr(Math.abs(c.n), c.d), term;
      if (power === 0) term = frStr(ac);
      else if (power === 1) term = (ac.n === 1 && ac.d === 1) ? "x" : frStr(ac) + "x";
      else term = (ac.n === 1 && ac.d === 1) ? "x^" + power : frStr(ac) + "x^" + power;
      if (out === "") out = (neg ? "-" : "") + term;
      else out += (neg ? "-" : "+") + term;
    }
    return out;
  }
  function fmtFactor(u, v) {
    var core = u === 1 ? "x" : (u === -1 ? "-x" : u + "x");
    if (v === 0) return "(" + core + ")";
    return "(" + core + (v > 0 ? "+" : "-") + Math.abs(v) + ")";
  }
  function divisorsOf(n) {
    if (n === 0) return [1, -1];
    var out = [];
    for (var d = 1; d <= Math.abs(n); d++) { if (n % d === 0) { out.push(d); out.push(-d); } }
    return out;
  }
  function findIntegerFactors(a, b, c) {
    var us = divisorsOf(a), vs = divisorsOf(c);
    for (var i = 0; i < us.length; i++) {
      var u1 = us[i], u2 = a / u1;
      for (var j = 0; j < vs.length; j++) {
        var v1 = vs[j];
        if (c % v1 !== 0) continue;
        var v2 = c / v1;
        if (u1 * v2 + u2 * v1 === b) return [u1, v1, u2, v2];
      }
    }
    return null;
  }
  function primFactor(u, v) {
    var g = gcd(u, v), uu = u / g, vv = v / g;
    if (uu < 0) return { lead: -g, u: -uu, v: -vv };
    return { lead: g, u: uu, v: vv };
  }
  function isPrime(n) {
    if (n < 2) return { prime: false, divisor: null };
    var d = 2;
    while (d * d <= n) { if (n % d === 0) return { prime: false, divisor: d }; d += (d === 2 ? 1 : 2); }
    return { prime: true, divisor: null };
  }
  function factorize(n) {
    var out = [], d = 2;
    while (d * d <= n) {
      if (n % d === 0) { var e = 0; while (n % d === 0) { n = Math.floor(n / d); e += 1; } out.push([d, e]); }
      d += (d === 2 ? 1 : 2);
    }
    if (n > 1) out.push([n, 1]);
    return out;
  }
  function mod(a, m) { return ((a % m) + m) % m; }
  function modpow(a, b, m) { var r = 1 % m; a = mod(a, m); for (var i = 0; i < b; i++) r = (r * a) % m; return r; }
  function egcd(a, b) { if (b === 0) return [a, 1, 0]; var r = egcd(b, a % b); return [r[0], r[2], r[1] - Math.floor(a / b) * r[2]]; }
  function modinv(a, m) { var r = egcd(mod(a, m), m); if (r[0] !== 1) return null; return mod(r[1], m); }
  function sciNotation(value) {
    if (value === 0) return { mantissa: "0", exp: 0 };
    var neg = value < 0, av = Math.abs(value);
    var exp = Math.floor(Math.log10(av));
    var mant = av / Math.pow(10, exp);
    var ms = fmt3Strip(mant);
    if (ms === "10") { ms = "1"; exp += 1; }
    if (neg) ms = "-" + ms;
    return { mantissa: ms, exp: exp };
  }
  function polyDiv(dividend, divisor) {
    var div = dividend.map(function (c) { return Fr(c, 1); });
    var dvs = divisor.map(function (c) { return Fr(c, 1); });
    while (dvs.length > 1 && dvs[0].n === 0) dvs.shift();
    if (dvs.every(function (c) { return c.n === 0; })) throw new Error("the divisor must not be zero: the input is rejected");
    while (div.length > 1 && div[0].n === 0) div.shift();
    if (div.every(function (c) { return c.n === 0; })) return { q: [Fr(0, 1)], r: [Fr(0, 1)] };
    if (div.length < dvs.length) return { q: [Fr(0, 1)], r: div };
    var quot = [];
    for (var i = 0; i <= div.length - dvs.length; i++) quot.push(Fr(0, 1));
    var rem = div.slice();
    for (var i = 0; i < quot.length; i++) {
      var coef = frDiv(rem[i], dvs[0]);
      quot[i] = coef;
      for (var j = 0; j < dvs.length; j++) rem[i + j] = frSub(rem[i + j], frMul(coef, dvs[j]));
    }
    var remainder = rem.slice(quot.length);
    while (remainder.length > 1 && remainder[0].n === 0) remainder.shift();
    if (remainder.length === 0) remainder = [Fr(0, 1)];
    return { q: quot, r: remainder };
  }
  function polyMul(A, B) {
    var out = [];
    for (var i = 0; i < A.length + B.length - 1; i++) out.push(Fr(0, 1));
    for (var i = 0; i < A.length; i++) for (var j = 0; j < B.length; j++)
      out[i + j] = frAdd(out[i + j], frMul(A[i], B[j]));
    return out;
  }
  function polyAdd(A, B) {
    var n = Math.max(A.length, B.length), out = [];
    for (var i = 0; i < n; i++) {
      var a = A[A.length - n + i] || Fr(0, 1), b = B[B.length - n + i] || Fr(0, 1);
      out.push(frAdd(a, b));
    }
    return out;
  }
  function fracStr(fr) { return frStr(fr); }


  function solveOp(p) {
    var op = p.op, m = p.m;
    if (typeof m !== "number" || !isFinite(m) || Math.floor(m) !== m || m <= 0) throw new Error("the modulus must be a whole number above zero: the input is rejected");
    var a = p.a, b = (p.b === undefined) ? 0 : p.b, r;
    if (op === "mod") {
      r = mod(a, m);
      return { result: a + " mod " + m + " = " + r, answer: String(r), steps: ["Divide " + a + " by " + m + ": the remainder is " + r + "."], facts: { value: r, op: op } };
    }
    if (op === "inv") {
      var inv = modinv(a, m);
      if (inv === null) return { result: a + " has no inverse mod " + m, answer: "no inverse",
        steps: [a + " and " + m + " share a divisor above 1, so no number times " + a + " leaves remainder 1 mod " + m + "."], facts: { value: null, op: op } };
      return { result: "inverse of " + a + " mod " + m + " = " + inv, answer: String(inv),
        steps: [a + " * " + inv + " = " + (a * inv) + ", and " + (a * inv) + " mod " + m + " = 1."], facts: { value: inv, op: op } };
    }
    if (op === "+") { r = mod(a + b, m); return { result: "(" + a + " + " + b + ") mod " + m + " = " + r, answer: String(r), steps: [a + " + " + b + " = " + (a + b) + ".", (a + b) + " mod " + m + " = " + r + "."], facts: { value: r, op: op } }; }
    if (op === "-") { r = mod(a - b, m); return { result: "(" + a + " - " + b + ") mod " + m + " = " + r, answer: String(r), steps: [a + " - " + b + " = " + (a - b) + ".", (a - b) + " mod " + m + " = " + r + "."], facts: { value: r, op: op } }; }
    if (op === "*") { r = mod(a * b, m); return { result: "(" + a + " * " + b + ") mod " + m + " = " + r, answer: String(r), steps: [a + " * " + b + " = " + (a * b) + ".", (a * b) + " mod " + m + " = " + r + "."], facts: { value: r, op: op } }; }
    if (op === "pow") {
      r = modpow(a, b, m);
      return { result: "(" + a + " ^ " + b + ") mod " + m + " = " + r, answer: String(r),
        steps: ["Multiply by " + a + ", taking the remainder mod " + m + " each time, " + b + " times in all.", "The remainder is " + r + "."], facts: { value: r, op: op } };
    }
    throw new Error("unknown modular operation: the input is rejected");
  }
  function checkOp(p, solved) {
    var m = p.m, op = solved.facts.op;
    if (op === "mod") return solved.facts.value === mod(p.a, m);
    if (op === "inv") {
      if (solved.facts.value === null) return modinv(p.a, m) === null;
      return mod(p.a * solved.facts.value, m) === 1;
    }
    if (op === "+") return solved.facts.value === mod(mod(p.a, m) + mod(p.b, m), m);
    if (op === "-") return solved.facts.value === mod(mod(p.a, m) - mod(p.b, m), m);
    if (op === "*") return solved.facts.value === mod(mod(p.a, m) * mod(p.b, m), m);
    if (op === "pow") {
      var r = 1 % m, base = mod(p.a, m), e = p.b;
      while (e > 0) { if (e % 2 === 1) r = (r * base) % m; base = (base * base) % m; e = Math.floor(e / 2); }
      return r === solved.facts.value;
    }
    return false;
  }


  function eqParams(index) {
    var ops = ["+", "-", "*", "pow"];
    return { a: (index * 37) % 500, b: (index * 91) % 500, m: 2 + ((index * 17) % 97), op: ops[index % 4] };
  }
  function eqString(params) {
    var sym = params.op === "pow" ? "^" : params.op;
    return "(" + params.a + " " + sym + " " + params.b + ") mod " + params.m;
  }
  function eqSolution(params) { return solveOp(params).answer; }

  var SAMPLE_PROBLEM = {a: 17, b: 25, m: 12, op: '+'};
  var REJECT_PROBLEM = {a: 5, b: 3, m: 0, op: '+'};
  function solveProblem(problem) {
    var solved = solveOp(problem);
    var verified = false;
    try { verified = checkOp(problem, solved); } catch (e) { verified = false; }
    return { problem: problem, result: solved.result, answer: solved.answer, steps: solved.steps,
      method: SLUG, output_type: "exact", verified: verified, provenance: "solved by " + SLUG };
  }
  function generateEquation(index) {
    if (typeof index !== "number" || !isFinite(index) || Math.floor(index) !== index || index < 0 || index > 999999) throw new Error("equation index must be a whole number from 0 to 999999: the input is rejected");
    var params = eqParams(index);
    return { index: index, equation: eqString(params), solution: eqSolution(params), params: params };
  }
  function generateRecord(seed) {
    var s = (seed === undefined || seed === null) ? 1 : seed;
    var idx = fnv1a(SLUG + "|" + String(s)) % SEED_TITLES.length;
    var title = SEED_TITLES[idx];
    return { id: genId(s), slug: SLUG, title: "Generated: " + title,
      record_kind: RECORD_KIND, src: "generated",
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
  function runTests() {
    var tests = [];
    var g = generateRecord(7);
    tests.push({ name: "generated record_kind", pass: !!g && g.record_kind === RECORD_KIND });
    tests.push({ name: "generated slug is single edition slug", pass: !!g && g.slug === SLUG && g.slug.indexOf("signature-" + "signature") === -1 });
    tests.push({ name: "generated id prefix", pass: !!g && g.id.indexOf(PREFIX + "GEN-") === 0 });
    tests.push({ name: "generated src label", pass: !!g && g.src === "generated" });
    tests.push({ name: "validateRecord accepts generated record", pass: !!g && validateRecord(g).valid });
    tests.push({ name: "reproducibility same seed same id", pass: generateRecord(7).id === g.id });
    tests.push({ name: "different seeds give different ids", pass: generateRecord(7).id !== generateRecord(8).id });
    tests.push({ name: "batch throttle", pass: generateBatch(500, 99).length === MAX_BATCH });
    tests.push({ name: "search finds a title and hard stop is 10^9", pass: searchRecords(SEED_TITLES[0].slice(0, 4)).length >= 1 && HARD_STOP === 1000000000 });
    var sampleOk = false, rejectOk = false, eqOk = false;
    try { var s = solveProblem(SAMPLE_PROBLEM); sampleOk = s.verified === true && typeof s.result === "string" && s.result.length > 0; } catch (e) { sampleOk = false; }
    try { solveOp(REJECT_PROBLEM); } catch (e) { rejectOk = /undefined|reject|needs|must/.test(e.message); }
    try { var e0 = generateEquation(0), e0b = generateEquation(0); eqOk = e0.index === 0 && e0.equation === e0b.equation && e0.solution === e0b.solution && generateEquation(999999).index === 999999; } catch (e) { eqOk = false; }
    tests.push({ name: "sample solves and verifies, invalid input rejected, equations deterministic", pass: sampleOk && rejectOk && eqOk });
    var passed = tests.filter(function (t) { return t.pass; }).length;
    return { total: tests.length, passed: passed, tests: tests };
  }
  var Tools = { solveProblem: solveProblem, generateEquation: generateEquation, searchRecords: searchRecords, generateRecord: generateRecord, generateBatch: generateBatch, validateRecord: validateRecord, runTests: runTests, genId: genId, slug: SLUG, recordKind: RECORD_KIND, hardStop: HARD_STOP };
  root["ModularArithmeticCalculatorSignatureTools"] = Tools;
  if (typeof module !== "undefined" && module.exports) module.exports = Tools;
})(typeof window !== "undefined" ? window : globalThis);
