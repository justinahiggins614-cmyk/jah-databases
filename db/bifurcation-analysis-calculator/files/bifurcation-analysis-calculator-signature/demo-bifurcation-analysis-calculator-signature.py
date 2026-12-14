"""Demo program for the Bifurcation Analysis Calculator Database (bifurcation-analysis-calculator-signature).
Run: python3 demo-bifurcation-analysis-calculator-signature.py
The calculator computes from the numbers given.
"""
# bifurcation-analysis-calculator-signature record 1: What A Bifurcation Analysis Calculator Is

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
    r = inp.get("parameter")
    x0 = inp.get("start")
    n = inp.get("steps")
    if not _is_num(r) or r < -2 or r > 10:
        return {"error": "The parameter must be a number from minus two to ten."}
    if not _is_num(x0) or x0 < -3 or x0 > 3:
        return {"error": "The start must be a number from minus three to three."}
    if not _is_whole(n) or n < 1 or n > 200:
        return {"error": "The steps must be a whole number from one to two hundred."}
    fp = _r5(math.sqrt(r)) if r > 0 else 0
    x = x0
    for _ in range(int(n)):
        x = x + 0.05 * (r * x - x ** 3)
    final = _r5(x)
    near = min([0, fp, -fp], key=lambda v: abs(final - v))
    dist = _r5(abs(final - near))
    return {"parameter": r, "start": x0, "steps": int(n),
            "final_value": final, "fixed_positive": fp, "fixed_negative": -fp if r > 0 else 0, "distance": dist}
def _inputs_phrase(inp):
    return f"a pitchfork with parameter {_fmt(inp.get('parameter'))}, start {_fmt(inp.get('start'))}, and {_fmt(inp.get('steps'))} steps" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The positive fixed point is the root of the parameter, which is {_fmt(res['fixed_positive'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The positive fixed point is the root of the parameter, which is {_fmt(res['fixed_positive'])}." , f"The negative fixed point is minus the root of the parameter, which is {_fmt(res['fixed_negative'])}." , f"The final value after the steps is {_fmt(res['final_value'])}, at a distance of {_fmt(res['distance'])} from the nearest fixed point." ]
def alt_line(inp, res):
    return f"Check the fixed point the other way: the positive fixed point squared is {_fmt(_r5(res['fixed_positive'] * res['fixed_positive']))}, which is the parameter when the parameter is positive." 
def alt_agrees(inp, res):
    return abs(_r5(res["fixed_positive"] * res["fixed_positive"]) - max(res["parameter"], 0)) <= 0.0001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"final value {_fmt(res['final_value'])}", f"positive fixed point {_fmt(res['fixed_positive'])}", f"negative fixed point {_fmt(res['fixed_negative'])}", f"distance {_fmt(res['distance'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        r = rng.randrange(-200, 1001) / 100
        if r > 0:
            over += 1
    return f'100 seeded pitchforks: {over} sit past the bifurcation and {100 - over} sit before it.'

inputs = {'parameter': 4, 'start': 0.5, 'steps': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

