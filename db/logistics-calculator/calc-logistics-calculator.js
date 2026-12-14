"use strict";
/* Working calculator engine for logistics-calculator.
   Formula: cost = weight x rate/kg + distance x rate/km
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {weight_kg, rate_per_kg, distance_km, rate_per_km} = input;
  var out = null;
  out = {cost: weight_kg * rate_per_kg + distance_km * rate_per_km};
  return out;
}
function runTests() {
  var cases = [{"input": {"weight_kg": 100, "rate_per_kg": 2, "distance_km": 500, "rate_per_km": 0.5}, "expected": {"cost": 450.0}}, {"input": {"weight_kg": 10, "rate_per_kg": 5, "distance_km": 100, "rate_per_km": 1}, "expected": {"cost": 150}}, {"input": {"weight_kg": 1000, "rate_per_kg": 1, "distance_km": 2000, "rate_per_km": 0.2}, "expected": {"cost": 1400.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
