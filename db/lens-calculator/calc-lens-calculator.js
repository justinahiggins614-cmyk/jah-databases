"use strict";
/* Working calculator engine for lens-calculator.
   Formula: 1/f = 1/do + 1/di; magnification = -di/do
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {focal_length, object_distance} = input;
  var out = null;
  var denom = (1 / focal_length) - (1 / object_distance); var di = denom !== 0 ? 1 / denom : null; out = {image_distance: di, magnification: di === null ? null : -di / object_distance};
  return out;
}
function runTests() {
  var cases = [{"input": {"focal_length": 10, "object_distance": 30}, "expected": {"image_distance": 14.999999999999996, "magnification": -0.4999999999999999}}, {"input": {"focal_length": 5, "object_distance": 15}, "expected": {"image_distance": 7.499999999999998, "magnification": -0.4999999999999999}}, {"input": {"focal_length": 20, "object_distance": 25}, "expected": {"image_distance": 99.99999999999999, "magnification": -3.9999999999999996}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
