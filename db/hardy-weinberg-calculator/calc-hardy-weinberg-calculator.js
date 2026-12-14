"use strict";
/* Working calculator engine for hardy-weinberg-calculator.
   Formula: p^2 + 2pq + q^2 = 1
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {p} = input;
  var out = null;
  var q = 1 - p; out = {p_squared: p * p, two_pq: 2 * p * q, q_squared: q * q};
  return out;
}
function runTests() {
  var cases = [{"input": {"p": 0.6}, "expected": {"p_squared": 0.36, "two_pq": 0.48, "q_squared": 0.16000000000000003}}, {"input": {"p": 0.7}, "expected": {"p_squared": 0.48999999999999994, "two_pq": 0.42000000000000004, "q_squared": 0.09000000000000002}}, {"input": {"p": 0.5}, "expected": {"p_squared": 0.25, "two_pq": 0.5, "q_squared": 0.25}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
