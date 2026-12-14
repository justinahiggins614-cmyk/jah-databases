"use strict";
/* Working calculator engine for vapor-pressure-calculator.
   Formula: ln(P2/P1) = -dHvap/R x (1/T2 - 1/T1) (Clausius-Clapeyron)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {p1, t1_c, dhvap_kjmol, t2_c} = input;
  var out = null;
  var T1 = t1_c + 273.15, T2 = t2_c + 273.15; out = {p2: p1 * Math.exp(-(dhvap_kjmol * 1000 / 8.314) * (1 / T2 - 1 / T1))};
  return out;
}
function runTests() {
  var cases = [{"input": {"p1": 1, "t1_c": 100, "dhvap_kjmol": 40.65, "t2_c": 80}, "expected": {"p2": 0.4761330106255582}}, {"input": {"p1": 0.5, "t1_c": 50, "dhvap_kjmol": 35, "t2_c": 70}, "expected": {"p2": 1.0683646778963076}}, {"input": {"p1": 1, "t1_c": 25, "dhvap_kjmol": 44, "t2_c": 50}, "expected": {"p2": 3.9480875280289376}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
