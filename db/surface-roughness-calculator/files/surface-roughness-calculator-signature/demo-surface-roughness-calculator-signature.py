"""Demo program for the Surface Roughness Calculator Database (surface-roughness-calculator-signature).
Run: python3 demo-surface-roughness-calculator-signature.py
The calculator computes from the numbers given.
"""
# surface-roughness-calculator-signature record 1: What A Surface Roughness Calculator Is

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
    sa = inp.get("sum_abs_dev")
    ss = inp.get("sum_sq_dev")
    n = inp.get("points")
    mx = inp.get("max_dev")
    mn = inp.get("min_dev")
    if not _is_num(sa) or sa < 0 or sa > 100000:
        return {"error": "The sum of the absolute deviations must be a number from zero to one hundred thousand."}
    if not _is_num(ss) or ss < 0 or ss > 10000000:
        return {"error": "The sum of the squared deviations must be a number from zero to ten million."}
    if not _is_whole(n) or n < 1 or n > 10000:
        return {"error": "The points must be a whole number from one to ten thousand."}
    if not _is_num(mx) or mx < -10000 or mx > 10000:
        return {"error": "The maximum deviation must be a number from minus ten thousand to ten thousand."}
    if not _is_num(mn) or mn < -10000 or mn > 10000 or mn > mx:
        return {"error": "The minimum deviation must be a number from minus ten thousand to the maximum."}
    ra = _r5(sa / n)
    rq = _r5(math.sqrt(ss / n))
    rz = _r5(mx - mn)
    return {"sum_abs_dev": sa, "sum_sq_dev": ss, "points": int(n), "max_dev": mx, "min_dev": mn,
            "ra": ra, "rq": rq, "rz": rz}
def _inputs_phrase(inp):
    return f"a surface with {_fmt(inp.get('sum_abs_dev'))} absolute deviation over {_fmt(inp.get('points'))} points, squared {_fmt(inp.get('sum_sq_dev'))}, highest {_fmt(inp.get('max_dev'))} and lowest {_fmt(inp.get('min_dev'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The average roughness is the sum of the absolute deviations over the points, which is {_fmt(res['ra'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The average roughness is the sum of the absolute deviations {_fmt(inp.get('sum_abs_dev'))} over the points {_fmt(inp.get('points'))}, which is {_fmt(res['ra'])}." , f"The root mean square roughness is the square root of the sum of the squared deviations {_fmt(inp.get('sum_sq_dev'))} over the points {_fmt(inp.get('points'))}, which is {_fmt(res['rq'])}." , f"The peak to valley roughness is the maximum {_fmt(inp.get('max_dev'))} minus the minimum {_fmt(inp.get('min_dev'))}, which is {_fmt(res['rz'])}." ]
def alt_line(inp, res):
    return f"Check the roughness the other way: the maximum minus the minimum is {_fmt(_r5(res['max_dev'] - res['min_dev']))}, which is the peak to valley roughness." 
def alt_agrees(inp, res):
    return abs(res["rz"] - _r5(res["max_dev"] - res["min_dev"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"average roughness {_fmt(res['ra'])}", f"root mean square roughness {_fmt(res['rq'])}", f"peak to valley roughness {_fmt(res['rz'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        sa = rng.randrange(0, 10000001) / 100
        ss = rng.randrange(0, 1000000001) / 100
        n = rng.randrange(1, 10001)
        mx = rng.randrange(-1000000, 1000001) / 100
        mn = rng.randrange(-1000000, int(mx * 100) + 1) / 100
        ra = _r5(sa / n)
        if ra > 5:
            over += 1
    return f'100 seeded samples: {over} over five average roughness and {100 - over} at or under five.'

inputs = {'sum_abs_dev': 50, 'sum_sq_dev': 300, 'points': 10, 'max_dev': 8, 'min_dev': -7}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

