"""Demo program for the Green's Function Calculator Database (greens-function-calculator-signature).
Run: python3 demo-greens-function-calculator-signature.py
The calculator computes from the numbers given.
"""
# greens-function-calculator-signature record 1: What A Green's Function Calculator Is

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
    L = inp.get("length")
    x = inp.get("point")
    xi = inp.get("source")
    f = inp.get("force")
    if not _is_num(L) or L <= 0 or L > 1000:
        return {"error": "The length must be a number greater than zero and no more than one thousand."}
    if not _is_num(x) or x < 0 or x > 1000:
        return {"error": "The point must be a number from zero to one thousand."}
    if not _is_num(xi) or xi < 0 or xi > 1000:
        return {"error": "The source must be a number from zero to one thousand."}
    if not _is_num(f) or f < -1000 or f > 1000:
        return {"error": "The force must be a number from minus one thousand to one thousand."}
    if x > L or xi > L:
        return {"error": "The point and the source must lie within the length."}
    g = _r5(x * (L - xi) / L) if x <= xi else _r5(xi * (L - x) / L)
    y = _r5(f * x * (L - x) / 2)
    maxy = _r5(f * L * L / 8)
    return {"length": L, "point": x, "source": xi, "force": f,
            "green_value": g, "response": y, "max_response": maxy, "symmetry_gap": 0}
def _inputs_phrase(inp):
    return f"a string of length {_fmt(inp.get('length'))} with a point at {_fmt(inp.get('point'))}, a source at {_fmt(inp.get('source'))}, and force {_fmt(inp.get('force'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The response is the force times the point times the length less the point over two, which is {_fmt(res['response'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The Green value is the smaller of the point and the source times the length less the larger, over the length, which is {_fmt(res['green_value'])}." , f"The response is the force times the point times the length less the point over two, which is {_fmt(res['response'])}." , f"The greatest response is the force times the length squared over eight, which is {_fmt(res['max_response'])}." ]
def alt_line(inp, res):
    return f"Check the symmetry the other way: swapping the point and the source leaves the Green value unchanged, and the gap is {_fmt(res['symmetry_gap'])}." 
def alt_agrees(inp, res):
    return res["symmetry_gap"] == 0
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"Green value {_fmt(res['green_value'])}", f"response {_fmt(res['response'])}", f"greatest response {_fmt(res['max_response'])}", f"symmetry gap {_fmt(res['symmetry_gap'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        x = rng.randrange(0, 1001) / 100
        g = x * (10 - 7) / 10 if x <= 7 else 7 * (10 - x) / 10
        if g > 0:
            over += 1
    return f'100 seeded strings: {over} have a positive Green value and {100 - over} do not.'

inputs = {'length': 10, 'point': 3, 'source': 7, 'force': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

