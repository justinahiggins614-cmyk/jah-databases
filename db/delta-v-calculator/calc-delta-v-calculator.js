"use strict";
/* Working calculator engine for delta-v-calculator.
   Formula: delta-v = Isp x g0 x ln(m0/mf) (Tsiolkovsky)
   Every result is computed live in the browser; no data leaves the page. */
function compute(input) {
  var {isp_s, m0, mf} = input;
  var out = null;
  out = {delta_v_m_s: isp_s * 9.80665 * Math.log(m0 / mf)};
  return out;
}
function runTests() {
  var cases = [{"input": {"isp_s": 300, "m0": 10000, "mf": 5000}, "expected": {"delta_v_m_s": 2039.2355394714561}}, {"input": {"isp_s": 450, "m0": 20000, "mf": 15000}, "expected": {"delta_v_m_s": 1269.5388281141652}}, {"input": {"isp_s": 250, "m0": 1000, "mf": 800}, "expected": {"delta_v_m_s": 547.0726768738738}}];
  var tests = cases.map(function (c, i) {
    var got = compute(c.input);
    var ok = JSON.stringify(got) === JSON.stringify(c.expected);
    return { name: "probe case " + (i + 1), pass: ok, got: got, expected: c.expected };
  });
  var passed = tests.filter(function (t) { return t.pass; }).length;
  return { total: tests.length, passed: passed, tests: tests };
}
if (typeof module !== "undefined" && module.exports) module.exports = { compute: compute, runTests: runTests };
