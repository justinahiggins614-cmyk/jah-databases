"use strict";
/* Working calculator engine for probabilistic-modeling-calculator.
   Formula: P(X=k) = C(n,k) x p^k x (1-p)^(n-k)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {n, k, p} = input;
  var out = null;
  function fact(x) { var f = 1; for (var i = 2; i <= x; i++) f *= i; return f; } var comb = fact(n) / (fact(k) * fact(n - k)); out = {probability: comb * Math.pow(p, k) * Math.pow(1 - p, n - k)};
  return out;
}
function runTests() {
  var cases = [{"input": {"n": 10, "k": 3, "p": 0.5}, "expected": {"probability": 0.1171875}}, {"input": {"n": 5, "k": 2, "p": 0.3}, "expected": {"probability": 0.3086999999999999}}, {"input": {"n": 20, "k": 10, "p": 0.5}, "expected": {"probability": 0.17619705200195312}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
