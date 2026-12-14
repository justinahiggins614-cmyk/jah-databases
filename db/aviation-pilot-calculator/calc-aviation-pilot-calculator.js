"use strict";
/* Working calculator engine for aviation-pilot-calculator.
   Formula: time = distance / speed; fuel = time x burn rate
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {distance_km, speed_kmh, burn_lph} = input;
  var out = null;
  var time_h = distance_km / speed_kmh; out = {time_hours: time_h, fuel_litres: time_h * burn_lph};
  return out;
}
function runTests() {
  var cases = [{"input": {"distance_km": 500, "speed_kmh": 250, "burn_lph": 40}, "expected": {"time_hours": 2.0, "fuel_litres": 80.0}}, {"input": {"distance_km": 1000, "speed_kmh": 400, "burn_lph": 100}, "expected": {"time_hours": 2.5, "fuel_litres": 250.0}}, {"input": {"distance_km": 200, "speed_kmh": 180, "burn_lph": 30}, "expected": {"time_hours": 1.1111111111111112, "fuel_litres": 33.333333333333336}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
