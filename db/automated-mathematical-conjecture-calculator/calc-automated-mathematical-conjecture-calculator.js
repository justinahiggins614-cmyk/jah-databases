"use strict";
/* Working calculator engine for automated-mathematical-conjecture-calculator.
   Formula: Goldbach: every even n > 2 is the sum of two primes (verified for this n by search)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {n} = input;
  var out = null;
  function isPrime(x) { if (x < 2) return false; for (var i = 2; i * i <= x; i++) if (x % i === 0) return false; return true; } var found = {p: null, q: null}; for (var p = 2; p < n; p++) { if (isPrime(p) && isPrime(n - p)) { found = {p: p, q: n - p}; break; } } out = found;
  return out;
}
function runTests() {
  var cases = [{"input": {"n": 28}, "expected": {"p": 5, "q": 23}}, {"input": {"n": 100}, "expected": {"p": 3, "q": 97}}, {"input": {"n": 10}, "expected": {"p": 3, "q": 7}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
