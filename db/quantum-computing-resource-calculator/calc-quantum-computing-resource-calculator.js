"use strict";
/* Working calculator engine for quantum-computing-resource-calculator.
   Formula: states = 2^n for n qubits
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {qubits} = input;
  var out = null;
  out = {states: Math.pow(2, qubits), classical_bits_equivalent: qubits};
  return out;
}
function runTests() {
  var cases = [{"input": {"qubits": 3}, "expected": {"states": 8, "classical_bits_equivalent": 3}}, {"input": {"qubits": 10}, "expected": {"states": 1024, "classical_bits_equivalent": 10}}, {"input": {"qubits": 1}, "expected": {"states": 2, "classical_bits_equivalent": 1}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
