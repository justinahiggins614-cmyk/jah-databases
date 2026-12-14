"""Demo program for the Mission Reliability Calculator Database (mission-reliability-calculator-signature).
Run: python3 demo-mission-reliability-calculator-signature.py
The calculator computes from the numbers given.
"""
# mission-reliability-calculator-signature record 1: What A Mission Reliability Calculator Is

import math, re, random
from fractions import Fraction

def _fmt(v):
    if isinstance(v, bool):
        return str(v)
    if isinstance(v, int):
        return str(v)
    if isinstance(v, float):
        if v == 0:
            v = 0.0
        if v == int(v):
            return str(int(v))
        return f"{v:.5f}"
    if isinstance(v, str):
        return v
    if v is None:
        return "none"
    if isinstance(v, list):
        return ", ".join(_fmt(x) for x in v) if v else "none"
    return str(v)

def _r5(v):
    # JS Math.round semantics (round half up, toward +infinity on a tie) so
    # Python and the Node generators agree exactly; Python round() is
    # banker's rounding and diverges on exact .5 boundaries. Non-finite
    # values raise honestly instead of flooring infinity.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    r = math.floor(float(v) * 100000 + 0.5) / 100000
    return 0.0 if r == 0 else r

def _is_num(v):
    return isinstance(v, (int, float)) and not isinstance(v, bool) and math.isfinite(v)

def _is_whole(v):
    if isinstance(v, bool):
        return False
    if isinstance(v, int):
        return True
    if isinstance(v, float):
        return math.isfinite(v) and v == int(v)
    return False

def _is_str(v):
    return isinstance(v, str)

def _norm_text(v):
    return " ".join(str(v).strip().lower().split())

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    components = inp.get("components")
    if not _is_whole(components) or components < 1 or components > 100:
        return {"error": "The components must be a whole number from one to one hundred."}
    reliability = inp.get("reliability")
    if not _is_num(reliability) or reliability < 0.01 or reliability > 1:
        return {"error": "The reliability must be a number from one hundredth to one."}
    redundancy = inp.get("redundancy")
    if not _is_whole(redundancy) or redundancy < 1 or redundancy > 10:
        return {"error": "The redundancy must be a whole number from one to ten."}
    series = _r5(reliability ** components)
    parallel = _r5(1 - (1 - reliability) ** redundancy)
    system = _r5(series * parallel)
    expected_failures = _r5(components * (1 - reliability))
    return {"components": int(components), "reliability": reliability, "redundancy": int(redundancy), "series": series, "parallel": parallel, "system": system, "expected_failures": expected_failures}
def _inputs_phrase(inp):
    return f"a mission reliability calculator with components {_fmt(inp.get('components'))} components, reliability {_fmt(inp.get('reliability'))} reliability and redundancy {_fmt(inp.get('redundancy'))} units"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The series reliability is the reliability to the power of the components, which is {_fmt(res['series'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The series reliability is the reliability to the power of the components, which is {_fmt(res['series'])}.", f"The parallel reliability is one minus one minus the reliability to the power of the redundancy, which is {_fmt(res['parallel'])}.", f"The system reliability is the series reliability times the parallel reliability, which is {_fmt(res['system'])}."]
def alt_line(inp, res):
    return f"Check the system reliability the other way: the series reliability times the parallel reliability, which is {_fmt(_r5(res['series'] * res['parallel']))}."
def alt_agrees(inp, res):
    return abs(res['system'] - (_r5(res['series'] * res['parallel']))) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"series reliability {_fmt(res['series'])}", f"parallel reliability {_fmt(res['parallel'])}", f"system reliability {_fmt(res['system'])}", f"expected failures {_fmt(res['expected_failures'])}"]
def seeded_hundred():
    rng = random.Random(1368)
    over = 0
    for _ in range(100):
        components = rng.randrange(1, 101)
        reliability = rng.randrange(1, 101) / 100
        redundancy = rng.randrange(1, 11)
        s = calc_compute({'components': components, 'reliability': reliability, 'redundancy': redundancy})
        if s['series'] > 0.0005:
            over += 1
    return f'100 seeded mission reliability calculators: {over} with series reliability over five ten-thousandths and {100 - over} at or under it.'

inputs = {'components': 10, 'reliability': 0.5, 'redundancy': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

