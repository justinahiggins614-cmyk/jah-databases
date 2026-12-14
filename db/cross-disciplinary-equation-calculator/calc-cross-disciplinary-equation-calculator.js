"use strict";
/* Working calculator engine for cross-disciplinary-equation-calculator.
   Formula: total energy = m x c^2 + 1/2 m v^2
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {mass, velocity} = input;
  var out = null;
  var c = 299792458; out = {total_energy_joules: mass * c * c + 0.5 * mass * velocity * velocity};
  return out;
}
function runTests() {
  var cases = [{"input": {"mass": 0.001, "velocity": 10}, "expected": {"total_energy_joules": 89875517873681.81}}, {"input": {"mass": 0.01, "velocity": 100}, "expected": {"total_energy_joules": 898755178736867.6}}, {"input": {"mass": 0.005, "velocity": 0}, "expected": {"total_energy_joules": 449377589368408.8}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
