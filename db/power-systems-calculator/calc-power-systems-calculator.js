"use strict";
/* Working calculator engine for power-systems-calculator.
   Formula: P = sqrt(3) x V x I x pf
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {voltage, current, pf} = input;
  var out = null;
  out = {power_watts: Math.sqrt(3) * voltage * current * pf};
  return out;
}
function runTests() {
  var cases = [{"input": {"voltage": 400, "current": 10, "pf": 0.9}, "expected": {"power_watts": 6235.382907247958}}, {"input": {"voltage": 230, "current": 5, "pf": 0.85}, "expected": {"power_watts": 1693.0796643985775}}, {"input": {"voltage": 480, "current": 20, "pf": 0.95}, "expected": {"power_watts": 15796.303365028158}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
