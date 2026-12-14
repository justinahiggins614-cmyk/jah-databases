"use strict";
/* Working calculator engine for medical-imaging-geometry-calculator.
   Formula: magnification = SID / SOD (informational only)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {sid, sod} = input;
  var out = null;
  out = {magnification: sod !== 0 ? sid / sod : null};
  return out;
}
function runTests() {
  var cases = [{"input": {"sid": 100, "sod": 80}, "expected": {"magnification": 1.25}}, {"input": {"sid": 120, "sod": 100}, "expected": {"magnification": 1.2}}, {"input": {"sid": 150, "sod": 75}, "expected": {"magnification": 2.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
