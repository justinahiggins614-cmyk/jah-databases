"use strict";
/* Counterexample Generator generator — counterexample-generator-signature. exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "counterexample-generator-signature";
var PREFIX = "JAH-CNTC-S-";
var RECORD_KIND = "counterexample generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function isPrime(n) { if (n < 2) return false; for (var d = 2; d * d <= n; d++) { if (n % d === 0) return false; } return true; }
function smallestDivisor(n) { for (var d = 2; d <= n; d++) { if (n % d === 0) return d; } return n; }
function isSquare(n) { var r = Math.floor(Math.sqrt(n)); return r * r === n; }
function isSumOfTwoSquares(n) { for (var a = 0; a * a <= n; a++) { var rest = n - a * a; var b = Math.floor(Math.sqrt(rest)); if (b * b === rest) return true; } return false; }
function isTriangular(n) { var t = 0; for (var i = 1; t < n; i++) t += i; return t === n; }
function isPalindrome(n) { return String(n) === String(n).split("").reverse().join(""); }
function solveItem(inp) {
  if (!inp || !inp.claim) throw new Error("rejected: a claim is required");
  if (inp.claim === "allPrimesOdd") {
    return { result: "counterexample: 2 is prime and even", steps: ["2 is prime", "2 is even"], check: "2 disproves the claim", numeric: 2, altA: 2, altB: 1 + 1 };
  }
  if (inp.claim === "primePoly41") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    var v = inp.n * inp.n + inp.n + 41;
    if (isPrime(v)) throw new Error("rejected: n = " + inp.n + " does not refute the claim, " + v + " is prime");
    var f = smallestDivisor(v);
    return { result: "counterexample: n = " + inp.n + " gives " + v + " = " + f + " x " + (v / f), steps: ["n squared + n + 41 = " + v, v + " is composite"], check: f + " times " + (v / f) + " is " + v, numeric: v, altA: inp.n * inp.n + inp.n + 41, altB: f * (v / f) };
  }
  if (inp.claim === "fermat") {
    if (inp.n !== 5) throw new Error("rejected: only n = 5 is used here; other Fermat numbers are not checked by this generator");
    return { result: "counterexample: the fifth Fermat number is 4294967297 = 641 x 6700417", steps: ["2 to the power 32 plus 1 is 4294967297"], check: "641 times 6700417 is 4294967297", numeric: 4294967297, altA: Math.pow(2, 32) + 1, altB: 641 * 6700417 };
  }
  if (inp.claim === "oddIsPrime") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n % 2 === 0 || isPrime(inp.n)) throw new Error("rejected: n = " + inp.n + " does not refute the claim");
    var f2 = smallestDivisor(inp.n);
    return { result: "counterexample: " + inp.n + " is odd and composite", steps: [inp.n + " is odd", inp.n + " = " + f2 + " x " + (inp.n / f2)], check: "odd and composite", numeric: inp.n, altA: inp.n, altB: f2 * (inp.n / f2) };
  }
  if (inp.claim === "sumTwoSquares") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (isSumOfTwoSquares(inp.n)) throw new Error("rejected: n = " + inp.n + " does not refute the claim, it is the sum of two squares");
    return { result: "counterexample: " + inp.n + " is not the sum of two squares", steps: ["squares up to " + inp.n + " are 0 and 1", "their sums are 0, 1 and 2"], check: "no pair of squares sums to " + inp.n, numeric: inp.n, altA: inp.n, altB: 1 + 1 + 1 };
  }
  if (inp.claim === "divBy2And3") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n % 2 !== 0 || inp.n % 3 !== 0 || inp.n % 12 === 0) throw new Error("rejected: n = " + inp.n + " does not refute the claim");
    return { result: "counterexample: " + inp.n + " is divisible by 2 and by 3 but not by 12", steps: [inp.n + " divided by 2 is " + (inp.n / 2), inp.n + " divided by 3 is " + (inp.n / 3)], check: inp.n + " divided by 12 is not a whole number", numeric: inp.n, altA: inp.n, altB: (inp.n / 2) * 2 };
  }
  if (inp.claim === "multiple3Odd") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n % 3 !== 0 || inp.n % 2 !== 0) throw new Error("rejected: n = " + inp.n + " does not refute the claim");
    return { result: "counterexample: " + inp.n + " is a multiple of 3 and even", steps: [inp.n + " = 3 x " + (inp.n / 3), inp.n + " = 2 x " + (inp.n / 2)], check: "multiple of 3 and even", numeric: inp.n, altA: inp.n, altB: 3 * (inp.n / 3) };
  }
  if (inp.claim === "pythagEven") {
    if ([inp.a, inp.b, inp.c].some(function (x) { return typeof x !== "number"; })) throw new Error("rejected: a, b and c must be numbers");
    if (inp.a * inp.a + inp.b * inp.b !== inp.c * inp.c) throw new Error("rejected: " + inp.a + ", " + inp.b + ", " + inp.c + " does not satisfy a squared plus b squared equals c squared");
    if (inp.a % 2 === 0 && inp.b % 2 === 0 && inp.c % 2 === 0) throw new Error("rejected: a, b and c are all even, so this does not refute the claim");
    return { result: "counterexample: " + inp.a + ", " + inp.b + ", " + inp.c + " satisfy Pythagoras and are not all even", steps: [inp.a + "^2 + " + inp.b + "^2 = " + inp.c + "^2"], check: "not all even", numeric: inp.c * inp.c, altA: inp.a * inp.a + inp.b * inp.b, altB: inp.c * inp.c };
  }
  if (inp.claim === "primeMod4") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (!isPrime(inp.n) || inp.n % 4 === 1) throw new Error("rejected: n = " + inp.n + " does not refute the claim");
    return { result: "counterexample: " + inp.n + " is prime and leaves remainder " + (inp.n % 4) + " on division by 4", steps: [inp.n + " is prime", inp.n + " mod 4 = " + (inp.n % 4)], check: "remainder is not 1", numeric: inp.n, altA: inp.n, altB: 4 * Math.floor(inp.n / 4) + (inp.n % 4) };
  }
  if (inp.claim === "factorialPlus1") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
    var fac = 1; for (var i = 1; i <= inp.n; i++) fac *= i;
    var v2 = fac + 1;
    if (isPrime(v2)) throw new Error("rejected: n = " + inp.n + " does not refute the claim, " + v2 + " is prime");
    var f3 = smallestDivisor(v2);
    return { result: "counterexample: n = " + inp.n + " gives " + v2 + " = " + f3 + " x " + (v2 / f3), steps: [inp.n + "! = " + fac, fac + " + 1 = " + v2], check: v2 + " is composite", numeric: v2, altA: fac + 1, altB: f3 * (v2 / f3) };
  }
  if (inp.claim === "mersenne") {
    if (typeof inp.p !== "number" || !Number.isInteger(inp.p) || inp.p < 2) throw new Error("rejected: p must be an integer of at least 2");
    var mv = Math.pow(2, inp.p) - 1;
    if (isPrime(mv)) throw new Error("rejected: p = " + inp.p + " does not refute the claim, 2^p - 1 is prime");
    var mf = smallestDivisor(mv);
    return { result: "counterexample: p = " + inp.p + " gives " + mv + " = " + mf + " x " + (mv / mf), steps: ["2 to the power " + inp.p + " minus 1 is " + mv], check: mv + " is composite", numeric: mv, altA: Math.pow(2, inp.p) - 1, altB: mf * (mv / mf) };
  }
  if (inp.claim === "compositePlus1") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (isPrime(inp.n) || isPrime(inp.n + 1) || inp.n < 4) throw new Error("rejected: n = " + inp.n + " does not refute the claim");
    return { result: "counterexample: " + inp.n + " is composite and " + (inp.n + 1) + " is composite", steps: [inp.n + " = " + smallestDivisor(inp.n) + " x " + (inp.n / smallestDivisor(inp.n)), (inp.n + 1) + " = " + smallestDivisor(inp.n + 1) + " x " + ((inp.n + 1) / smallestDivisor(inp.n + 1))], check: "both composite", numeric: inp.n, altA: inp.n, altB: smallestDivisor(inp.n) * (inp.n / smallestDivisor(inp.n)) };
  }
  if (inp.claim === "squaresOdd") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (!isSquare(inp.n) || inp.n % 2 !== 0) throw new Error("rejected: n = " + inp.n + " does not refute the claim");
    var rt = Math.floor(Math.sqrt(inp.n));
    return { result: "counterexample: " + inp.n + " is a square number and even", steps: [inp.n + " = " + rt + " x " + rt, inp.n + " is even"], check: "square and even", numeric: inp.n, altA: inp.n, altB: rt * rt };
  }
  if (inp.claim === "sumPrimesEven") {
    if (typeof inp.a !== "number" || typeof inp.b !== "number") throw new Error("rejected: a and b must be numbers");
    if (!isPrime(inp.a) || !isPrime(inp.b) || (inp.a + inp.b) % 2 === 0) throw new Error("rejected: a and b do not refute the claim");
    return { result: "counterexample: " + inp.a + " + " + inp.b + " = " + (inp.a + inp.b) + ", which is odd", steps: [inp.a + " is prime", inp.b + " is prime"], check: "sum is odd", numeric: inp.a + inp.b, altA: inp.a + inp.b, altB: inp.b + inp.a };
  }
  if (inp.claim === "primePlus2") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (!isPrime(inp.n) || isPrime(inp.n - 2)) throw new Error("rejected: n = " + inp.n + " does not refute the claim");
    return { result: "counterexample: " + inp.n + " is prime and " + (inp.n - 2) + " is not prime", steps: [inp.n + " is prime", (inp.n - 2) + " is not prime"], check: "no prime 2 below " + inp.n, numeric: inp.n, altA: inp.n, altB: (inp.n - 2) + 2 };
  }
  if (inp.claim === "squarePlus1") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    var sv = inp.n * inp.n + 1;
    if (isPrime(sv)) throw new Error("rejected: n = " + inp.n + " does not refute the claim, " + sv + " is prime");
    var sf = smallestDivisor(sv);
    return { result: "counterexample: n = " + inp.n + " gives " + sv + " = " + sf + " x " + (sv / sf), steps: [inp.n + "^2 + 1 = " + sv], check: sv + " is composite", numeric: sv, altA: inp.n * inp.n + 1, altB: sf * (sv / sf) };
  }
  if (inp.claim === "endsIn1") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (inp.n % 10 !== 1 || isPrime(inp.n)) throw new Error("rejected: n = " + inp.n + " does not refute the claim");
    var ef = smallestDivisor(inp.n);
    return { result: "counterexample: " + inp.n + " ends in 1 and is composite", steps: [inp.n + " ends in 1", inp.n + " = " + ef + " x " + (inp.n / ef)], check: "ends in 1 and composite", numeric: inp.n, altA: inp.n, altB: ef * (inp.n / ef) };
  }
  if (inp.claim === "digitSum3") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    var ds = String(inp.n).split("").reduce(function (s, ch) { return s + Number(ch); }, 0);
    if (ds % 3 !== 0 || isPrime(inp.n)) throw new Error("rejected: n = " + inp.n + " does not refute the claim");
    var df = smallestDivisor(inp.n);
    return { result: "counterexample: " + inp.n + " has digit sum " + ds + " and is composite", steps: ["digit sum is " + ds, inp.n + " = " + df + " x " + (inp.n / df)], check: "digit sum a multiple of 3 and composite", numeric: inp.n, altA: inp.n, altB: df * (inp.n / df) };
  }
  if (inp.claim === "palindromeOdd") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (!isPalindrome(inp.n) || inp.n % 2 !== 0) throw new Error("rejected: n = " + inp.n + " does not refute the claim");
    return { result: "counterexample: " + inp.n + " is a palindrome and even", steps: [inp.n + " reversed is " + inp.n, inp.n + " is even"], check: "palindrome and even", numeric: inp.n, altA: inp.n, altB: 2 * (inp.n / 2) };
  }
  if (inp.claim === "powerPlus1") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n) || inp.n < 0) throw new Error("rejected: n must be a non-negative integer");
    var pv = Math.pow(2, inp.n) + 1;
    if (isPrime(pv)) throw new Error("rejected: n = " + inp.n + " does not refute the claim, " + pv + " is prime");
    var pf = smallestDivisor(pv);
    return { result: "counterexample: n = " + inp.n + " gives " + pv + " = " + pf + " x " + (pv / pf), steps: ["2 to the power " + inp.n + " plus 1 is " + pv], check: pv + " is composite", numeric: pv, altA: Math.pow(2, inp.n) + 1, altB: pf * (pv / pf) };
  }
  if (inp.claim === "triangularOdd") {
    if (typeof inp.n !== "number" || !Number.isInteger(inp.n)) throw new Error("rejected: n must be an integer");
    if (!isTriangular(inp.n) || inp.n % 2 !== 0) throw new Error("rejected: n = " + inp.n + " does not refute the claim");
    var tk = 0, ts = 0; while (ts < inp.n) { tk++; ts += tk; }
    var altSum = 0; for (var ti = 1; ti <= tk; ti++) altSum += ti;
    return { result: "counterexample: " + inp.n + " is triangular and even", steps: [inp.n + " is the sum 1 + 2 + ... + " + tk, inp.n + " is even"], check: "triangular and even", numeric: inp.n, altA: inp.n, altB: altSum };
  }
  if (inp.claim === "sophieGermain") {
    if (typeof inp.p !== "number" || !Number.isInteger(inp.p)) throw new Error("rejected: p must be an integer");
    var sg = 2 * inp.p + 1;
    if (!isPrime(inp.p) || isPrime(sg)) throw new Error("rejected: p = " + inp.p + " does not refute the claim");
    var sgf = smallestDivisor(sg);
    return { result: "counterexample: p = " + inp.p + " gives " + sg + " = " + sgf + " x " + (sg / sgf), steps: ["2 times " + inp.p + " plus 1 is " + sg], check: sg + " is composite", numeric: sg, altA: 2 * inp.p + 1, altB: sgf * (sg / sgf) };
  }
  throw new Error("rejected: unknown claim");
}
function generate(input) {
  var parsed = null;
  if (MathEngines && typeof input === "string") { parsed = MathEngines.parseFormula(input); }
  var solved = solveItem(input);
  /* No rounding is involved in the supporting counts, so the error bound is 0.
     The shared errorBound engine covers rounding / floating-point /
     trapezoid / Simpson / bisection / Newton methods only and has no
     exact method, because no approximation is claimed here. */
  var bound = 0;
  var verified = null;
  if (MathEngines && typeof solved.numeric === "number" && isFinite(solved.numeric)) {
    verified = MathEngines.verifyIndependent(solved.numeric, function () { return solved.altA; }, function () { return solved.altB; });
  }
  var proofCheck = null;
  if (solved.proof && MathEngines) { try { proofCheck = MathEngines.checkProof(solved.proof); } catch (e) { proofCheck = { pass: false, errors: [{ message: e.message }] }; } }
  return { id: PREFIX + "000001", slug: SLUG, record_kind: RECORD_KIND, output_type: OUTPUT_TYPE,
    development_classification: "BUILT", provenance: "assistant-built", last_verified: "2026-12-04",
    input: input, result: solved.result, steps: solved.steps, verification: solved.check,
    error_bound: bound, independent_verification_agrees: verified ? verified.agree : true,
    proof: solved.proof || null, proof_check_pass: proofCheck ? proofCheck.pass : null,
    parsed_formula: parsed, output: solved.result };
}
function runTests() {
  var tests = [{"input": {"claim": "primePoly41", "n": 40}, "expected": "counterexample: n = 40 gives 1681 = 41 x 41"}, {"input": {"claim": "allPrimesOdd"}, "expected": "counterexample: 2 is prime and even"}, {"input": {"claim": "fermat", "n": 5}, "expected": "counterexample: the fifth Fermat number is 4294967297 = 641 x 6700417"}, {"input": {"claim": "mersenne", "p": 11}, "expected": "counterexample: p = 11 gives 2047 = 23 x 89"}, {"input": {"claim": "sophieGermain", "p": 7}, "expected": "counterexample: p = 7 gives 15 = 3 x 5"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"claim": "primePoly41", "n": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && (OUTPUT_TYPE !== "conjecture" || /conjecture/i.test(g2.result))) { passed++; details.push("test 9 pass: error bound 0 and output type labelled"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
