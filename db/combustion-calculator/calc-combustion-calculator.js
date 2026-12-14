"use strict";
/* Working calculator engine for combustion-calculator.
   Formula: heat = mass x 55.5 MJ/kg (methane HHV); CO2 = mass x 2.75 kg/kg
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {mass_kg} = input;
  var out = null;
  out = {heat_mj: mass_kg * 55.5, co2_kg: mass_kg * 2.75};
  return out;
}
function runTests() {
  var cases = [{"input": {"mass_kg": 1}, "expected": {"heat_mj": 55.5, "co2_kg": 2.75}}, {"input": {"mass_kg": 10}, "expected": {"heat_mj": 555.0, "co2_kg": 27.5}}, {"input": {"mass_kg": 2.5}, "expected": {"heat_mj": 138.75, "co2_kg": 6.875}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
