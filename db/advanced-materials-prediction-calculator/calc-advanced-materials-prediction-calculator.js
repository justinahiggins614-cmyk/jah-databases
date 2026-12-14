"use strict";
/* Working calculator engine for advanced-materials-prediction-calculator.
   Formula: E = Vf x Ef + (1 - Vf) x Em (rule of mixtures)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {vf, ef, em} = input;
  var out = null;
  out = {composite_modulus: vf * ef + (1 - vf) * em};
  return out;
}
function runTests() {
  var cases = [{"input": {"vf": 0.6, "ef": 230, "em": 3}, "expected": {"composite_modulus": 139.2}}, {"input": {"vf": 0.5, "ef": 70, "em": 2.5}, "expected": {"composite_modulus": 36.25}}, {"input": {"vf": 0.3, "ef": 400, "em": 4}, "expected": {"composite_modulus": 122.8}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
