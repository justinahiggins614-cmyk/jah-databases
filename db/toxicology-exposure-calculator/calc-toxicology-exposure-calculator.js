"use strict";
/* Working calculator engine for toxicology-exposure-calculator.
   Formula: estimated dose = concentration x intake / body weight (informational only — not a dosing recommendation)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {conc, intake, weight_kg} = input;
  var out = null;
  out = {estimated_dose_mg_per_kg_day: weight_kg > 0 ? conc * intake / weight_kg : null};
  return out;
}
function runTests() {
  var cases = [{"input": {"conc": 0.5, "intake": 20, "weight_kg": 70}, "expected": {"estimated_dose_mg_per_kg_day": 0.14285714285714285}}, {"input": {"conc": 2, "intake": 15, "weight_kg": 60}, "expected": {"estimated_dose_mg_per_kg_day": 0.5}}, {"input": {"conc": 0.1, "intake": 20, "weight_kg": 80}, "expected": {"estimated_dose_mg_per_kg_day": 0.025}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
