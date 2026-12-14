"use strict";
/* Working calculator engine for aeronautical-engineering-calculator.
   Formula: lift = 1/2 x rho x v^2 x S x Cl
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {rho, velocity, area, cl} = input;
  var out = null;
  out = {lift_newtons: 0.5 * rho * velocity * velocity * area * cl};
  return out;
}
function runTests() {
  var cases = [{"input": {"rho": 1.225, "velocity": 80, "area": 20, "cl": 1.2}, "expected": {"lift_newtons": 94080.00000000001}}, {"input": {"rho": 1.225, "velocity": 50, "area": 10, "cl": 0.8}, "expected": {"lift_newtons": 12250.0}}, {"input": {"rho": 1.0, "velocity": 100, "area": 30, "cl": 1.0}, "expected": {"lift_newtons": 150000.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
