"use strict";
/* Working calculator engine for finite-element-analysis-calculator.
   Formula: 1D bar element: k = E x A / L; displacement u = F / k
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {e, area, length, force} = input;
  var out = null;
  var k = e * area / length; out = {stiffness_n_per_m: k, displacement_m: force / k};
  return out;
}
function runTests() {
  var cases = [{"input": {"e": 200000000000.0, "area": 0.001, "length": 2, "force": 10000}, "expected": {"stiffness_n_per_m": 100000000.0, "displacement_m": 0.0001}}, {"input": {"e": 70000000000.0, "area": 0.002, "length": 1, "force": 5000}, "expected": {"stiffness_n_per_m": 140000000.0, "displacement_m": 3.571428571428572e-05}}, {"input": {"e": 110000000000.0, "area": 0.0005, "length": 0.5, "force": 2000}, "expected": {"stiffness_n_per_m": 110000000.0, "displacement_m": 1.8181818181818182e-05}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
