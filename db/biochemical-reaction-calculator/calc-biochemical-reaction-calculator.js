"use strict";
/* Working calculator engine for biochemical-reaction-calculator.
   Formula: v = Vmax x [S] / (Km + [S]) (Michaelis-Menten)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {vmax, s, km} = input;
  var out = null;
  out = {velocity: vmax * s / (km + s)};
  return out;
}
function runTests() {
  var cases = [{"input": {"vmax": 100, "s": 5, "km": 2}, "expected": {"velocity": 71.42857142857143}}, {"input": {"vmax": 50, "s": 10, "km": 10}, "expected": {"velocity": 25.0}}, {"input": {"vmax": 200, "s": 1, "km": 4}, "expected": {"velocity": 40.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
