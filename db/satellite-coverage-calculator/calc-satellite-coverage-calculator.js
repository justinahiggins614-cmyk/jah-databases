"use strict";
/* Working calculator engine for satellite-coverage-calculator.
   Formula: age = 2026 - birth year (reference year 2026)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {birth_year} = input;
  var out = null;
  out = {age: 2026 - birth_year};
  return out;
}
function runTests() {
  var cases = [{"input": {"birth_year": 1990}, "expected": {"age": 36}}, {"input": {"birth_year": 2000}, "expected": {"age": 26}}, {"input": {"birth_year": 1985}, "expected": {"age": 41}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
