"use strict";
/* Working calculator engine for pump-design-calculator.
   Formula: P = rho x g x Q x H
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {rho, flow, head} = input;
  var out = null;
  out = {hydraulic_power_watts: rho * 9.81 * flow * head};
  return out;
}
function runTests() {
  var cases = [{"input": {"rho": 1000, "flow": 0.05, "head": 20}, "expected": {"hydraulic_power_watts": 9810.0}}, {"input": {"rho": 1000, "flow": 0.1, "head": 10}, "expected": {"hydraulic_power_watts": 9810.0}}, {"input": {"rho": 800, "flow": 0.02, "head": 30}, "expected": {"hydraulic_power_watts": 4708.8}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
