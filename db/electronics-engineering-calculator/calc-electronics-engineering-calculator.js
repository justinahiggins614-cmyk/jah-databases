"use strict";
/* Working calculator engine for electronics-engineering-calculator.
   Formula: I = V / R; P = V x I
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {voltage, resistance} = input;
  var out = null;
  var i = resistance !== 0 ? voltage / resistance : null; out = {current_amps: i, power_watts: i === null ? null : voltage * i};
  return out;
}
function runTests() {
  var cases = [{"input": {"voltage": 12, "resistance": 4}, "expected": {"current_amps": 3.0, "power_watts": 36.0}}, {"input": {"voltage": 120, "resistance": 60}, "expected": {"current_amps": 2.0, "power_watts": 240.0}}, {"input": {"voltage": 9, "resistance": 3}, "expected": {"current_amps": 3.0, "power_watts": 27.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
