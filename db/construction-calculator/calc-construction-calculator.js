"use strict";
/* Working calculator engine for construction-calculator.
   Formula: volume = length x width x depth
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {length_m, width_m, depth_m} = input;
  var out = null;
  out = {volume_m3: length_m * width_m * depth_m};
  return out;
}
function runTests() {
  var cases = [{"input": {"length_m": 10, "width_m": 5, "depth_m": 0.2}, "expected": {"volume_m3": 10.0}}, {"input": {"length_m": 4, "width_m": 4, "depth_m": 0.5}, "expected": {"volume_m3": 8.0}}, {"input": {"length_m": 20, "width_m": 10, "depth_m": 0.15}, "expected": {"volume_m3": 30.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
