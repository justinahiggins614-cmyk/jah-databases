"use strict";
/* Working calculator engine for multi-physics-simulation-calculator.
   Formula: total energy = m x c^2 + 1/2 m v^2; expansion = alpha x L x dT
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {mass, velocity, alpha, length, delta_t} = input;
  var out = null;
  var c = 299792458; out = {total_energy_joules: mass * c * c + 0.5 * mass * velocity * velocity, thermal_expansion_m: alpha * length * delta_t};
  return out;
}
function runTests() {
  var cases = [{"input": {"mass": 0.001, "velocity": 10, "alpha": 1.2e-05, "length": 2, "delta_t": 50}, "expected": {"total_energy_joules": 89875517873681.81, "thermal_expansion_m": 0.0012000000000000001}}, {"input": {"mass": 0.01, "velocity": 100, "alpha": 2.3e-05, "length": 1, "delta_t": 100}, "expected": {"total_energy_joules": 898755178736867.6, "thermal_expansion_m": 0.0023}}, {"input": {"mass": 0.005, "velocity": 0, "alpha": 1.2e-05, "length": 5, "delta_t": 20}, "expected": {"total_energy_joules": 449377589368408.8, "thermal_expansion_m": 0.0012000000000000001}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
