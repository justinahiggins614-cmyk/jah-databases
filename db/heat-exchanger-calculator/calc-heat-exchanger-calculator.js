"use strict";
/* Working calculator engine for heat-exchanger-calculator.
   Formula: Q = U x A x LMTD; LMTD = (dT1 - dT2) / ln(dT1/dT2)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {u, area, th_in, th_out, tc_in, tc_out} = input;
  var out = null;
  var d1 = th_in - tc_out, d2 = th_out - tc_in; var lmtd = (d1 - d2) / Math.log(d1 / d2); out = {lmtd: lmtd, heat_watts: u * area * lmtd};
  return out;
}
function runTests() {
  var cases = [{"input": {"u": 500, "area": 10, "th_in": 90, "th_out": 60, "tc_in": 20, "tc_out": 40}, "expected": {"lmtd": 44.814201177245494, "heat_watts": 224071.00588622747}}, {"input": {"u": 300, "area": 5, "th_in": 80, "th_out": 50, "tc_in": 10, "tc_out": 30}, "expected": {"lmtd": 44.814201177245494, "heat_watts": 67221.30176586825}}, {"input": {"u": 800, "area": 2, "th_in": 120, "th_out": 80, "tc_in": 30, "tc_out": 50}, "expected": {"lmtd": 59.44026823976924, "heat_watts": 95104.42918363078}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
