"""Demo program for the Spectral Theory Calculator Database (spectral-theory-calculator-signature).
Run: python3 demo-spectral-theory-calculator-signature.py
The calculator computes from the numbers given.
"""
# spectral-theory-calculator-signature record 1: What A Spectral Theory Calculator Is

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
    a = inp.get("a")
    b = inp.get("b")
    if not _is_num(a) or a < -1000 or a > 1000:
        return {"error": "The diagonal value must be a number from -1000 to 1000."}
    if not _is_num(b) or b < -1000 or b > 1000:
        return {"error": "The off diagonal value must be a number from -1000 to 1000."}
    l1_u = a + b
    l2_u = a - b
    lambda1 = _r5(l1_u)
    lambda2 = _r5(l2_u)
    spectral_radius = _r5(max(abs(l1_u), abs(l2_u)))
    trace = _r5(2 * a)
    return {"a": a, "b": b, "lambda1": lambda1, "lambda2": lambda2, "spectral_radius": spectral_radius, "trace": trace}
def _inputs_phrase(inp):
    return f"a spectral theory calculator with diagonal value {_fmt(inp.get('a'))} and off diagonal value {_fmt(inp.get('b'))}"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The first eigenvalue is {_fmt(res['lambda1'])}."
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The first eigenvalue is {_fmt(res['lambda1'])}.", f"The second eigenvalue is {_fmt(res['lambda2'])}.", f"The spectral radius is {_fmt(res['spectral_radius'])}."]
def alt_line(inp, res):
    return f"Check the eigenvalues the other way: the first eigenvalue plus the second eigenvalue is {_fmt(_r5(res['lambda1'] + res['lambda2']))}, which is the trace."
def alt_agrees(inp, res):
    return abs(res["lambda1"] + res["lambda2"] - res["trace"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"first eigenvalue {_fmt(res['lambda1'])}", f"second eigenvalue {_fmt(res['lambda2'])}", f"spectral radius {_fmt(res['spectral_radius'])}", f"trace {_fmt(res['trace'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {}
        inp['a'] = rng.randrange(-100000, 100000 + 1) / 100
        inp['b'] = rng.randrange(-100000, 100000 + 1) / 100
        res = calc_compute(inp)
        if "error" not in res and res['lambda1'] > 4:
            over += 1
    return f'100 seeded spectral theory calculators: {over} with first eigenvalue over 4 and {100 - over} at or under it.'

inputs = {'a': 3, 'b': 1}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

