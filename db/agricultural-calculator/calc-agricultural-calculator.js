"use strict";
/* Working calculator engine for agricultural-calculator.
   Formula: total yield = area x yield per hectare
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {area_ha, yield_per_ha} = input;
  var out = null;
  out = {total_yield: area_ha * yield_per_ha};
  return out;
}
function runTests() {
  var cases = [{"input": {"area_ha": 10, "yield_per_ha": 8}, "expected": {"total_yield": 80}}, {"input": {"area_ha": 25, "yield_per_ha": 6.5}, "expected": {"total_yield": 162.5}}, {"input": {"area_ha": 5, "yield_per_ha": 12}, "expected": {"total_yield": 60}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
