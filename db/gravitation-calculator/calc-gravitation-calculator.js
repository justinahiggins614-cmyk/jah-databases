"use strict";
/* Working calculator engine for gravitation-calculator.
   Formula: F = G x m1 x m2 / r^2, G = 6.67430e-11
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {m1_kg, m2_kg, r_m} = input;
  var out = null;
  out = {force_newtons: 6.67430e-11 * m1_kg * m2_kg / (r_m * r_m)};
  return out;
}
function runTests() {
  var cases = [{"input": {"m1_kg": 5.972e+24, "m2_kg": 70, "r_m": 6371000}, "expected": {"force_newtons": 687.398139835728}}, {"input": {"m1_kg": 10, "m2_kg": 5, "r_m": 2}, "expected": {"force_newtons": 8.342874999999999e-10}}, {"input": {"m1_kg": 1000, "m2_kg": 1000, "r_m": 10}, "expected": {"force_newtons": 6.674299999999999e-07}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
