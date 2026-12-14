"use strict";
/* Working calculator engine for phase-diagram-calculator.
   Formula: fraction beta = (C0 - Calpha) / (Cbeta - Calpha) (lever rule)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {c0, c_alpha, c_beta} = input;
  var out = null;
  out = {fraction_beta: (c0 - c_alpha) / (c_beta - c_alpha), fraction_alpha: (c_beta - c0) / (c_beta - c_alpha)};
  return out;
}
function runTests() {
  var cases = [{"input": {"c0": 30, "c_alpha": 10, "c_beta": 90}, "expected": {"fraction_beta": 0.25, "fraction_alpha": 0.75}}, {"input": {"c0": 50, "c_alpha": 20, "c_beta": 80}, "expected": {"fraction_beta": 0.5, "fraction_alpha": 0.5}}, {"input": {"c0": 15, "c_alpha": 5, "c_beta": 45}, "expected": {"fraction_beta": 0.25, "fraction_alpha": 0.75}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
