"use strict";
/* Working calculator engine for astrophotography-calculator.
   Formula: field of view = 2 x arctan(sensor / 2f)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {sensor_mm, focal_mm} = input;
  var out = null;
  out = {fov_degrees: 2 * Math.atan(sensor_mm / (2 * focal_mm)) * 180 / Math.PI};
  return out;
}
function runTests() {
  var cases = [{"input": {"sensor_mm": 36, "focal_mm": 50}, "expected": {"fov_degrees": 39.597752709049864}}, {"input": {"sensor_mm": 22.3, "focal_mm": 200}, "expected": {"fov_degrees": 6.381873133214926}}, {"input": {"sensor_mm": 36, "focal_mm": 24}, "expected": {"fov_degrees": 73.73979529168804}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
