"use strict";
/* Working calculator engine for astronautical-engineering-calculator.
   Formula: v = sqrt(GM / r), GM Earth = 398600.4418 km^3/s^2
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {r_km} = input;
  var out = null;
  out = {velocity_km_s: Math.sqrt(398600.4418 / r_km)};
  return out;
}
function runTests() {
  var cases = [{"input": {"r_km": 6771}, "expected": {"velocity_km_s": 7.672598648385013}}, {"input": {"r_km": 42164}, "expected": {"velocity_km_s": 3.074666284127684}}, {"input": {"r_km": 7000}, "expected": {"velocity_km_s": 7.546053290107541}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
