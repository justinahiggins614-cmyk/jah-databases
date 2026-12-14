"use strict";
/* Working calculator engine for protein-structure-analysis-calculator.
   Formula: approx MW = residues x 110 Da (average residue weight)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {residues} = input;
  var out = null;
  out = {approx_molecular_weight_da: residues * 110};
  return out;
}
function runTests() {
  var cases = [{"input": {"residues": 100}, "expected": {"approx_molecular_weight_da": 11000}}, {"input": {"residues": 250}, "expected": {"approx_molecular_weight_da": 27500}}, {"input": {"residues": 50}, "expected": {"approx_molecular_weight_da": 5500}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
