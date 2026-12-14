"use strict";
/* Working calculator engine for chemistry-student-calculator.
   Formula: molarity = moles / volume (L)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {moles, volume_l} = input;
  var out = null;
  out = {molarity_mol_per_l: volume_l !== 0 ? moles / volume_l : null};
  return out;
}
function runTests() {
  var cases = [{"input": {"moles": 2, "volume_l": 1}, "expected": {"molarity_mol_per_l": 2.0}}, {"input": {"moles": 0.5, "volume_l": 2}, "expected": {"molarity_mol_per_l": 0.25}}, {"input": {"moles": 1.5, "volume_l": 0.5}, "expected": {"molarity_mol_per_l": 3.0}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
