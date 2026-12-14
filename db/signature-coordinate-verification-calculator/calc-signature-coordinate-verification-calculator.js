"use strict";
/* Working calculator engine for signature-coordinate-verification-calculator.
   Formula: distance = sqrt((x2-x1)^2 + (y2-y1)^2)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {x1, y1, x2, y2} = input;
  var out = null;
  out = {distance: Math.sqrt((x2 - x1) * (x2 - x1) + (y2 - y1) * (y2 - y1))};
  return out;
}
function runTests() {
  var cases = [{"input": {"x1": 0, "y1": 0, "x2": 3, "y2": 4}, "expected": {"distance": 5.0}}, {"input": {"x1": 1, "y1": 1, "x2": 4, "y2": 5}, "expected": {"distance": 5.0}}, {"input": {"x1": 0, "y1": 0, "x2": 5, "y2": 12}, "expected": {"distance": 13.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
