"use strict";
/* Working calculator engine for quantum-state-calculator.
   Formula: P(0) = |alpha|^2; P(1) = |beta|^2
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {alpha, beta} = input;
  var out = null;
  out = {prob_0: alpha * alpha, prob_1: beta * beta};
  return out;
}
function runTests() {
  var cases = [{"input": {"alpha": 0.6, "beta": 0.8}, "expected": {"prob_0": 0.36, "prob_1": 0.6400000000000001}}, {"input": {"alpha": 0.7071067811865476, "beta": 0.7071067811865476}, "expected": {"prob_0": 0.5000000000000001, "prob_1": 0.5000000000000001}}, {"input": {"alpha": 1, "beta": 0}, "expected": {"prob_0": 1, "prob_1": 0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
