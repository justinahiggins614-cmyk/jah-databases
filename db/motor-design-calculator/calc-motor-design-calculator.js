"use strict";
/* Working calculator engine for motor-design-calculator.
   Formula: synchronous speed = 120 x f / poles
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {frequency_hz, poles} = input;
  var out = null;
  out = {synchronous_speed_rpm: poles > 0 ? 120 * frequency_hz / poles : null};
  return out;
}
function runTests() {
  var cases = [{"input": {"frequency_hz": 50, "poles": 4}, "expected": {"synchronous_speed_rpm": 1500.0}}, {"input": {"frequency_hz": 60, "poles": 2}, "expected": {"synchronous_speed_rpm": 3600.0}}, {"input": {"frequency_hz": 50, "poles": 6}, "expected": {"synchronous_speed_rpm": 1000.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
