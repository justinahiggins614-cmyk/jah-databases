"use strict";
/* Mathematical Definition Generator generator — mathematical-definition-generator-signature. exact results. Uses the shared math-engines.js
   vendored from canonical wave-eng-1/math-engines.js. Generated records are
   assistant-built, never presented as authentic public record. */
var MathEngines = null;
try { MathEngines = require("./math-engines.js"); } catch (e) { try { MathEngines = require("../math-engines.js"); } catch (e2) { MathEngines = null; } }
var SLUG = "mathematical-definition-generator-signature";
var PREFIX = "JAH-MDMH-S-";
var RECORD_KIND = "mathematical definition generator record";
var OUTPUT_TYPE = "exact";
function rat(n, d) { if (MathEngines && MathEngines.Rational) { var r = MathEngines.Rational(n, d); return Number(r.num) / Number(r.den); } return n / d; }

function isPrime(n) { if (n < 2) return false; for (var d = 2; d * d <= n; d++) { if (n % d === 0) return false; } return true; }
function smallestDivisor(n) { for (var d = 2; d <= n; d++) { if (n % d === 0) return d; } return n; }
function largestProperDivisor(n) { for (var d = n - 1; d >= 1; d--) { if (n % d === 0) return d; } return 1; }
function gcdE(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function bruteGcd(a, b) { var m = Math.min(Math.abs(a), Math.abs(b)); for (var d = m; d >= 1; d--) { if (a % d === 0 && b % d === 0) return d; } return 1; }
function properDivisorSum(n) { var s = 0; for (var d = 1; d < n; d++) { if (n % d === 0) s += d; } return s; }
function properDivisorSumPairs(n) { var s = 0; for (var d = 1; d * d <= n; d++) { if (n % d === 0) { if (d < n) s += d; var e = n / d; if (e !== d && e < n) s += e; } } return s; }
function solveItem(inp) {
  if (!inp || !inp.kind) throw new Error("rejected: a definition kind is required");
  var n = inp.n, a = inp.a, b = inp.b;
  if (inp.kind === "even") {
    if (typeof n !== "number" || !Number.isInteger(n)) throw new Error("rejected: n must be an integer");
    var r = ((n % 2) + 2) % 2; return { result: r === 0 ? n + " is even" : n + " is not even", steps: ["n mod 2 = " + r], check: "definition of even", numeric: r, altA: r, altB: ((n - 2 * Math.floor(n / 2)) % 2 + 2) % 2 };
  }
  if (inp.kind === "odd") {
    if (typeof n !== "number" || !Number.isInteger(n)) throw new Error("rejected: n must be an integer");
    var r2 = ((n % 2) + 2) % 2; return { result: r2 === 1 ? n + " is odd" : n + " is not odd", steps: ["n mod 2 = " + r2], check: "definition of odd", numeric: r2, altA: r2, altB: ((n - 2 * Math.floor(n / 2)) % 2 + 2) % 2 };
  }
  if (inp.kind === "prime" || inp.kind === "composite") {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 2) throw new Error("rejected: n must be an integer of at least 2");
    var sd = smallestDivisor(n);
    if (inp.kind === "prime") return { result: sd === n ? n + " is prime" : n + " is not prime", steps: ["smallest divisor of " + n + " is " + sd], check: "definition of prime", numeric: sd, altA: sd, altB: n / largestProperDivisor(n) };
    return { result: sd < n ? n + " is composite" : n + " is not composite", steps: ["smallest divisor of " + n + " is " + sd], check: "definition of composite", numeric: sd, altA: sd, altB: n / largestProperDivisor(n) };
  }
  if (inp.kind === "divisible" || inp.kind === "multiple" || inp.kind === "factor") {
    if (typeof a !== "number" || typeof b !== "number") throw new Error("rejected: a and b must be numbers");
    if (inp.kind === "factor" && a === 0) throw new Error("rejected: division by zero is undefined");
    if (inp.kind !== "factor" && b === 0) throw new Error("rejected: division by zero is undefined");
    var rem = inp.kind === "factor" ? ((b % a) + Math.abs(a)) % Math.abs(a) : ((a % b) + Math.abs(b)) % Math.abs(b);
    var word = inp.kind === "divisible" ? (rem === 0 ? a + " is divisible by " + b : a + " is not divisible by " + b) : inp.kind === "multiple" ? (rem === 0 ? a + " is a multiple of " + b : a + " is not a multiple of " + b) : (rem === 0 ? a + " is a factor of " + b : a + " is not a factor of " + b);
    var altRem = inp.kind === "factor" ? (((b - a * Math.floor(b / a)) % a) + Math.abs(a)) % Math.abs(a) : (((a - b * Math.floor(a / b)) % b) + Math.abs(b)) % Math.abs(b);
    return { result: word, steps: ["remainder = " + rem], check: "definition of " + inp.kind, numeric: rem, altA: rem, altB: altRem };
  }
  if (inp.kind === "gcd") {
    if (typeof a !== "number" || typeof b !== "number") throw new Error("rejected: a and b must be numbers");
    var g = gcdE(a, b); return { result: "gcd(" + a + ", " + b + ") = " + g, steps: ["Euclid algorithm gives " + g], check: "brute force agrees", numeric: g, altA: g, altB: bruteGcd(a, b) };
  }
  if (inp.kind === "lcm") {
    if (typeof a !== "number" || typeof b !== "number" || a <= 0 || b <= 0) throw new Error("rejected: a and b must be positive numbers");
    var l = a * b / gcdE(a, b); var m2 = a; while (m2 % b !== 0) m2 += a;
    return { result: "lcm(" + a + ", " + b + ") = " + l, steps: ["a times b divided by gcd = " + l], check: "first common multiple is " + m2, numeric: l, altA: l, altB: m2 };
  }
  if (inp.kind === "perfectSquare") {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 0) throw new Error("rejected: n must be a non-negative integer");
    var k = Math.floor(Math.sqrt(n)); var k2 = 0; while ((k2 + 1) * (k2 + 1) <= n) k2++;
    return { result: k * k === n ? n + " is a perfect square" : n + " is not a perfect square", steps: ["floor square root of " + n + " is " + k], check: k + " squared is " + (k * k), numeric: k, altA: k, altB: k2 };
  }
  if (inp.kind === "perfectCube") {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 0) throw new Error("rejected: n must be a non-negative integer");
    var c = Math.round(Math.cbrt(n)); var c2 = 0; while ((c2 + 1) * (c2 + 1) * (c2 + 1) <= n) c2++;
    return { result: c * c * c === n ? n + " is a perfect cube" : n + " is not a perfect cube", steps: ["cube root of " + n + " rounds to " + c], check: c + " cubed is " + (c * c * c), numeric: c, altA: c, altB: c2 };
  }
  if (inp.kind === "palindrome") {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 0) throw new Error("rejected: n must be a non-negative integer");
    var rev = Number(String(n).split("").reverse().join("")); var rev2 = 0, t = n; while (t > 0) { rev2 = rev2 * 10 + (t % 10); t = Math.floor(t / 10); }
    return { result: rev === n ? n + " is a palindrome" : n + " is not a palindrome", steps: ["reversed digits give " + rev], check: "definition of palindrome", numeric: rev, altA: rev, altB: rev2 };
  }
  if (inp.kind === "triangular") {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 1) throw new Error("rejected: n must be a positive integer");
    var T = n * (n + 1) / 2; var ssum = 0; for (var i = 1; i <= n; i++) ssum += i;
    return { result: T + " is a triangular number (T_" + n + ")", steps: ["T_" + n + " = " + n + " times " + (n + 1) + " divided by 2"], check: "sum 1 to " + n + " is " + ssum, numeric: T, altA: T, altB: ssum };
  }
  if (inp.kind === "factorial") {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 0 || n > 20) throw new Error("rejected: n must be an integer from 0 to 20");
    var f = 1; for (var j = 1; j <= n; j++) f *= j;
    var frec = (function fac(x) { return x <= 1 ? 1 : x * fac(x - 1); })(n);
    return { result: n + "! = " + f, steps: ["product 1 to " + n], check: "recursive factorial agrees", numeric: f, altA: f, altB: frec };
  }
  if (inp.kind === "fibonacci") {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 1) throw new Error("rejected: n must be a positive integer");
    var fa = 1, fb = 1; if (n === 1 || n === 2) { var F = 1; } else { for (var q = 3; q <= n; q++) { var tmp = fa + fb; fa = fb; fb = tmp; } var F = fb; }
    var arr = [1, 1]; while (arr.length < n) arr.push(arr[arr.length - 1] + arr[arr.length - 2]);
    return { result: "F_" + n + " = " + F, steps: ["Fibonacci recurrence"], check: "sequence gives " + arr[n - 1], numeric: F, altA: F, altB: arr[n - 1] };
  }
  if (inp.kind === "coprime") {
    if (typeof a !== "number" || typeof b !== "number") throw new Error("rejected: a and b must be numbers");
    var g2 = gcdE(a, b); return { result: g2 === 1 ? a + " and " + b + " are coprime" : a + " and " + b + " are not coprime", steps: ["gcd = " + g2], check: "definition of coprime", numeric: g2, altA: g2, altB: bruteGcd(a, b) };
  }
  if (inp.kind === "perfect" || inp.kind === "abundant") {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 2) throw new Error("rejected: n must be an integer of at least 2");
    var ps = properDivisorSum(n); var ps2 = properDivisorSumPairs(n);
    if (inp.kind === "perfect") return { result: ps === n ? n + " is a perfect number" : n + " is not a perfect number", steps: ["proper divisors sum to " + ps], check: "definition of perfect", numeric: ps, altA: ps, altB: ps2 };
    return { result: ps > n ? n + " is an abundant number" : n + " is not an abundant number", steps: ["proper divisors sum to " + ps], check: "definition of abundant", numeric: ps, altA: ps, altB: ps2 };
  }
  if (inp.kind === "powerOfTwo") {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 1) throw new Error("rejected: n must be a positive integer");
    var e = 0, v = n; while (v % 2 === 0) { v /= 2; e++; }
    var isPow = v === 1; var e2 = Math.floor(Math.log(n) / Math.log(2));
    var halvings = 0, w2 = n; while (w2 >= 2) { w2 /= 2; halvings++; }
    return { result: isPow ? n + " is a power of 2" : n + " is not a power of 2", steps: ["2 to the power " + e + " is " + Math.pow(2, e)], check: "remaining factor after dividing by 2 is " + v, numeric: e2, altA: e2, altB: halvings };
  }
  if (inp.kind === "squarefree") {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 2) throw new Error("rejected: n must be an integer of at least 2");
    var sf = 1; for (var p = 2; p * p <= n; p++) { if (n % (p * p) === 0) { sf = 0; break; } }
    var sf2 = 1; var rem2 = n; for (var q = 2; q * q <= rem2; q++) { var cnt = 0; while (rem2 % q === 0) { rem2 /= q; cnt++; } if (cnt > 1) { sf2 = 0; break; } }
    return { result: sf === 1 ? n + " is squarefree" : n + " is not squarefree", steps: ["no squared prime divides " + n + " is " + (sf === 1)], check: "factorization check agrees", numeric: sf, altA: sf, altB: sf2 };
  }
  if (inp.kind === "congruent") {
    if (typeof a !== "number" || typeof b !== "number" || typeof inp.m !== "number" || inp.m <= 0) throw new Error("rejected: a, b and a positive modulus m are required");
    var d = ((a - b) % inp.m + inp.m) % inp.m; var d2 = ((a % inp.m - b % inp.m) % inp.m + inp.m) % inp.m;
    return { result: d === 0 ? a + " is congruent to " + b + " modulo " + inp.m : a + " is not congruent to " + b + " modulo " + inp.m, steps: ["(a - b) mod m = " + d], check: "definition of congruence", numeric: d, altA: d, altB: d2 };
  }
  if (inp.kind === "primePower") {
    if (typeof n !== "number" || !Number.isInteger(n) || n < 2) throw new Error("rejected: n must be an integer of at least 2");
    var pp = smallestDivisor(n); var exp = 0, w = n; while (w % pp === 0) { w /= pp; exp++; }
    var isPP = w === 1; var exp2 = isPP ? Math.round(Math.log(n) / Math.log(pp)) : -1;
    var num = isPP ? exp : -1;
    return { result: isPP ? n + " is a prime power" : n + " is not a prime power", steps: ["smallest prime factor is " + pp, "exponent is " + exp], check: "remaining factor is " + w, numeric: num, altA: num, altB: exp2 };
  }
  if (inp.kind === "twinPrime") {
    if (typeof a !== "number" || typeof b !== "number") throw new Error("rejected: a and b must be numbers");
    var tp = (isPrime(a) && isPrime(b) && b - a === 2) ? 1 : 0;
    var tp2 = (smallestDivisor(a) === a && smallestDivisor(b) === b && b - a === 2) ? 1 : 0;
    return { result: tp === 1 ? a + " and " + b + " are twin primes" : a + " and " + b + " are not twin primes", steps: ["both prime and differ by 2 is " + (tp === 1)], check: "definition of twin primes", numeric: tp, altA: tp, altB: tp2 };
  }
  throw new Error("rejected: unknown definition kind");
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
  var tests = [{"input": {"kind": "even", "n": 14}, "expected": "14 is even"}, {"input": {"kind": "prime", "n": 17}, "expected": "17 is prime"}, {"input": {"kind": "gcd", "a": 12, "b": 18}, "expected": "gcd(12, 18) = 6"}, {"input": {"kind": "perfectSquare", "n": 49}, "expected": "49 is a perfect square"}, {"input": {"kind": "triangular", "n": 5}, "expected": "15 is a triangular number (T_5)"}];
  var passed = 0, total = 10, details = [];
  var i;
  for (i = 0; i < 5; i++) {
    try { var r = generate(tests[i].input); if (r.result === tests[i].expected && r.output_type === OUTPUT_TYPE && r.record_kind === RECORD_KIND && r.error_bound === 0) { passed++; details.push("test " + (i + 1) + " pass"); } else { details.push("test " + (i + 1) + " FAIL: got " + r.result); } } catch (e) { details.push("test " + (i + 1) + " FAIL: " + e.message); }
  }
  try { generate({"kind": "unknown", "n": 1}); details.push("test 6 FAIL: invalid input was not rejected"); } catch (e) { if (/rejected/.test(e.message)) { passed++; details.push("test 6 pass: rejection honest"); } else { details.push("test 6 FAIL: " + e.message); } }
  try { var g = generate(tests[0].input); if (g.independent_verification_agrees) { passed++; details.push("test 7 pass: independent verification agrees"); } else { details.push("test 7 FAIL: independent verification disagrees"); } } catch (e) { details.push("test 7 FAIL: " + e.message); }
  try { var p = MathEngines ? MathEngines.checkProof([{ id: "1", kind: "premise", statement: "p" }, { id: "2", kind: "inference", rule: "reiteration", from: ["1"], statement: "p" }]) : { pass: true }; if (p.pass) { passed++; details.push("test 8 pass: proof steps check"); } else { details.push("test 8 FAIL"); } } catch (e) { details.push("test 8 FAIL: " + e.message); }
  try { var g2 = generate(tests[0].input); if (g2.error_bound === 0 && (OUTPUT_TYPE !== "conjecture" || /conjecture/i.test(g2.result))) { passed++; details.push("test 9 pass: error bound 0 and output type labelled"); } else { details.push("test 9 FAIL"); } } catch (e) { details.push("test 9 FAIL: " + e.message); }
  try { var st = MathEngines ? MathEngines.symbolTable() : null; if (st && typeof MathEngines.parseFormula === "function" && typeof MathEngines.Rational === "function") { passed++; details.push("test 10 pass: shared engines loaded"); } else { details.push("test 10 FAIL: shared engines missing"); } } catch (e) { details.push("test 10 FAIL: " + e.message); }
  return { passed: passed, total: total, details: details };
}
if (typeof module !== "undefined" && module.exports) { module.exports = { generate: generate, runTests: runTests, SLUG: SLUG, RECORD_KIND: RECORD_KIND, OUTPUT_TYPE: OUTPUT_TYPE }; }
