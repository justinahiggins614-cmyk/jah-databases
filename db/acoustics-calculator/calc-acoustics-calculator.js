"use strict";
/* Working calculator engine for acoustics-calculator.
   Formula: wavelength = 343 / f (speed of sound 343 m/s); period = 1 / f
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {frequency_hz} = input;
  var out = null;
  out = {wavelength_m: 343 / frequency_hz, period_s: 1 / frequency_hz};
  return out;
}
function runTests() {
  var cases = [{"input": {"frequency_hz": 440}, "expected": {"wavelength_m": 0.7795454545454545, "period_s": 0.0022727272727272726}}, {"input": {"frequency_hz": 1000}, "expected": {"wavelength_m": 0.343, "period_s": 0.001}}, {"input": {"frequency_hz": 100}, "expected": {"wavelength_m": 3.43, "period_s": 0.01}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
