"""Demo program for the Functional Data Analysis Calculator Database (functional-data-analysis-calculator-signature).
Run: python3 demo-functional-data-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# functional-data-analysis-calculator-signature record 1: What A Functional Data Analysis Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    curves = inp.get("curves")
    points = inp.get("points")
    amplitude = inp.get("amplitude")
    if not _is_whole(curves) or curves < 2 or curves > 100:
        return {"error": "The curves must be a whole number in its working range."}
    if not _is_whole(points) or points < 10 or points > 1000:
        return {"error": "The points per curve must be a whole number in its working range."}
    if not _is_num(amplitude) or amplitude < 0.1 or amplitude > 100:
        return {"error": "The amplitude must be a number in its working range."}
    total_points = _r5(curves * points)
    mean_curve = _r5(amplitude * points / 10)
    variation = _r5(amplitude / math.sqrt(points))
    smoothness = _r5(points / curves)
    return {"curves": int(curves), "points": int(points), "amplitude": amplitude, "total_points": total_points, "mean_curve": mean_curve, "variation": variation, "smoothness": smoothness}
def _inputs_phrase(inp):
    return f"a functional data analysis of {_fmt(inp.get('curves'))} curves, {_fmt(inp.get('points'))} points and {_fmt(inp.get('amplitude'))} units" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The smoothness from these inputs is {_fmt(res['smoothness'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total points are {_fmt(inp.get('curves'))} times {_fmt(inp.get('points'))}, which is {_fmt(res['total_points'])}." , f"The mean curve value is {_fmt(inp.get('amplitude'))} times {_fmt(inp.get('points'))} over ten, which is {_fmt(res['mean_curve'])}." , f"The variation is {_fmt(inp.get('amplitude'))} over the square root of {_fmt(inp.get('points'))}, which is {_fmt(res['variation'])}." ]
def alt_line(inp, res):
    return f"Check the smoothness the other way: {_fmt(_r5(res['points'] / res['curves']))} from the rounded measures, which is the smoothness." 
def alt_agrees(inp, res):
    return abs(res["smoothness"] - _r5(res['points'] / res['curves'])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total points {_fmt(res['total_points'])}", f"mean curve value {_fmt(res['mean_curve'])}", f"variation {_fmt(res['variation'])}", f"smoothness {_fmt(res['smoothness'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        v0 = rng.randrange(2, 101)
        v1 = rng.randrange(10, 1001)
        v2 = rng.randrange(10, 10001) / 100
        r = calc_compute({"curves": v0, "points": v1, "amplitude": v2})
        if 'total_points' in r and r['total_points'] > 500:
            over += 1
    return f'100 seeded functional data analysis calculators: {over} with more than five hundred points and {100 - over} at or under it.'

inputs = {'curves': 10, 'points': 100, 'amplitude': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

