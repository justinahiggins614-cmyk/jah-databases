"use strict";
/* Working calculator engine for dc-circuit-calculator.
   Formula: I = V / R; P = V x I
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {voltage, resistance} = input;
  var out = null;
  var i = resistance !== 0 ? voltage / resistance : null; out = {current_amps: i, power_watts: i === null ? null : voltage * i};
  return out;
}
function runTests() {
  var cases = [{"input": {"voltage": 24, "resistance": 8}, "expected": {"current_amps": 3.0, "power_watts": 72.0}}, {"input": {"voltage": 5, "resistance": 10}, "expected": {"current_amps": 0.5, "power_watts": 2.5}}, {"input": {"voltage": 48, "resistance": 12}, "expected": {"current_amps": 4.0, "power_watts": 192.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
