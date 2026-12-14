"use strict";
/* Working calculator engine for architecture-calculator.
   Formula: real size = drawing x scale
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {drawing_mm, scale} = input;
  var out = null;
  out = {real_size_m: drawing_mm * scale / 1000};
  return out;
}
function runTests() {
  var cases = [{"input": {"drawing_mm": 100, "scale": 50}, "expected": {"real_size_m": 5.0}}, {"input": {"drawing_mm": 200, "scale": 100}, "expected": {"real_size_m": 20.0}}, {"input": {"drawing_mm": 50, "scale": 20}, "expected": {"real_size_m": 1.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
