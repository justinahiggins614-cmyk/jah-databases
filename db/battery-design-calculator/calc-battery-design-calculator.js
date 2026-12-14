"use strict";
/* Working calculator engine for battery-design-calculator.
   Formula: energy = V x Ah; runtime = energy / load
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {voltage, capacity_ah, load_w} = input;
  var out = null;
  var wh = voltage * capacity_ah; out = {energy_wh: wh, runtime_hours: load_w > 0 ? wh / load_w : null};
  return out;
}
function runTests() {
  var cases = [{"input": {"voltage": 12, "capacity_ah": 100, "load_w": 60}, "expected": {"energy_wh": 1200, "runtime_hours": 20.0}}, {"input": {"voltage": 24, "capacity_ah": 50, "load_w": 120}, "expected": {"energy_wh": 1200, "runtime_hours": 10.0}}, {"input": {"voltage": 3.7, "capacity_ah": 10, "load_w": 5}, "expected": {"energy_wh": 37.0, "runtime_hours": 7.4}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
