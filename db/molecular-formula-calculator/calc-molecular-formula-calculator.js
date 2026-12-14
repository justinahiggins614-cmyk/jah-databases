"use strict";
/* Working calculator engine for molecular-formula-calculator.
   Formula: molar mass = H x 1.008 + C x 12.011 + N x 14.007 + O x 15.999
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {h, c, n, o} = input;
  var out = null;
  out = {molar_mass: h * 1.008 + c * 12.011 + n * 14.007 + o * 15.999};
  return out;
}
function runTests() {
  var cases = [{"input": {"h": 12, "c": 6, "n": 0, "o": 6}, "expected": {"molar_mass": 180.156}}, {"input": {"h": 2, "c": 0, "n": 0, "o": 1}, "expected": {"molar_mass": 18.015}}, {"input": {"h": 8, "c": 2, "n": 1, "o": 2}, "expected": {"molar_mass": 78.091}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
