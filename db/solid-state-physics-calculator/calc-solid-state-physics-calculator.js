"use strict";
/* Working calculator engine for solid-state-physics-calculator.
   Formula: n x lambda = 2d x sin(theta) (Bragg's law)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {wavelength_nm, d_nm, n} = input;
  var out = null;
  out = {theta_degrees: Math.asin(n * wavelength_nm / (2 * d_nm)) * 180 / Math.PI};
  return out;
}
function runTests() {
  var cases = [{"input": {"wavelength_nm": 0.154, "d_nm": 0.2, "n": 1}, "expected": {"theta_degrees": 22.6437402628851}}, {"input": {"wavelength_nm": 0.1, "d_nm": 0.3, "n": 1}, "expected": {"theta_degrees": 9.594068226860463}}, {"input": {"wavelength_nm": 0.154, "d_nm": 0.25, "n": 2}, "expected": {"theta_degrees": 38.024618054641984}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
