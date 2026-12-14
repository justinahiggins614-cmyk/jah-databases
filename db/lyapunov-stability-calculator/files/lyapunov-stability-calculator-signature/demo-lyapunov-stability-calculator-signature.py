"""Demo program for the Lyapunov Stability Calculator Database (lyapunov-stability-calculator-signature).
Run: python3 demo-lyapunov-stability-calculator-signature.py
The calculator computes from the numbers given.
"""
# lyapunov-stability-calculator-signature record 1: What A Lyapunov Stability Calculator Is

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
    a = inp.get("a11")
    b = inp.get("a12")
    c = inp.get("a21")
    d = inp.get("a22")
    for k, v in (("top left", a), ("top right", b), ("bottom left", c), ("bottom right", d)):
        if not _is_num(v) or v < -10 or v > 10:
            return {"error": "The " + k + " must be a number from minus ten to ten."}
    tr = _r5(a + d)
    det = _r5(a * d - b * c)
    disc = tr * tr - 4 * det
    if disc >= 0:
        l1 = _r5((tr + math.sqrt(disc)) / 2)
        l2 = _r5((tr - math.sqrt(disc)) / 2)
    else:
        l1 = _r5(tr / 2)
        l2 = _r5(tr / 2)
    return {"a11": a, "a12": b, "a21": c, "a22": d,
            "trace": tr, "determinant": det, "max_real_part": l1, "min_real_part": l2}
def _inputs_phrase(inp):
    return f"a system with rows {_fmt(inp.get('a11'))} and {_fmt(inp.get('a12'))}, and {_fmt(inp.get('a21'))} and {_fmt(inp.get('a22'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The trace is the top left plus the bottom right, which is {_fmt(res['trace'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The trace is the top left plus the bottom right, which is {_fmt(res['trace'])}." , f"The determinant is the top left times the bottom right less the top right times the bottom left, which is {_fmt(res['determinant'])}." , f"The largest real part is the greater eigenvalue, which is {_fmt(res['max_real_part'])}." ]
def alt_line(inp, res):
    return f"Check the trace the other way: the largest real part plus the smallest real part is {_fmt(_r5(res['max_real_part'] + res['min_real_part']))}, which is the trace." 
def alt_agrees(inp, res):
    return abs(_r5(res["max_real_part"] + res["min_real_part"]) - res["trace"]) <= 0.0001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"trace {_fmt(res['trace'])}", f"determinant {_fmt(res['determinant'])}", f"largest real part {_fmt(res['max_real_part'])}", f"smallest real part {_fmt(res['min_real_part'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(-1000, 1001) / 100
        d = rng.randrange(-1000, 1001) / 100
        if a + d < 0:
            over += 1
    return f'100 seeded systems: {over} have a negative trace and {100 - over} do not.'

inputs = {'a11': -1, 'a12': 0, 'a21': 0, 'a22': -2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

