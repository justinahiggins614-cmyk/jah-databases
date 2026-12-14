"use strict";
/* Working calculator engine for metrology-calculator.
   Formula: combined uncertainty = sqrt(sum of squares)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {uncertainties} = input;
  var out = null;
  out = {combined_uncertainty: Math.sqrt(uncertainties.reduce(function (s, u) { return s + u * u; }, 0))};
  return out;
}
function runTests() {
  var cases = [{"input": {"uncertainties": [0.1, 0.2, 0.1]}, "expected": {"combined_uncertainty": 0.24494897427831783}}, {"input": {"uncertainties": [0.05, 0.05]}, "expected": {"combined_uncertainty": 0.07071067811865477}}, {"input": {"uncertainties": [1, 2, 2]}, "expected": {"combined_uncertainty": 3.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
