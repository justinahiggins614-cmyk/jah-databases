"use strict";
/* Working calculator engine for tolerance-stack-up-calculator.
   Formula: RSS = sqrt(sum of squares); worst case = sum of tolerances
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {tolerances} = input;
  var out = null;
  var rss = Math.sqrt(tolerances.reduce(function (s, t) { return s + t * t; }, 0)); var worst = tolerances.reduce(function (s, t) { return s + Math.abs(t); }, 0); out = {rss_tolerance: rss, worst_case_tolerance: worst};
  return out;
}
function runTests() {
  var cases = [{"input": {"tolerances": [0.1, 0.2, 0.1]}, "expected": {"rss_tolerance": 0.24494897427831783, "worst_case_tolerance": 0.4}}, {"input": {"tolerances": [0.05, 0.05, 0.05, 0.05]}, "expected": {"rss_tolerance": 0.1, "worst_case_tolerance": 0.2}}, {"input": {"tolerances": [0.5, 0.25]}, "expected": {"rss_tolerance": 0.5590169943749475, "worst_case_tolerance": 0.75}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
