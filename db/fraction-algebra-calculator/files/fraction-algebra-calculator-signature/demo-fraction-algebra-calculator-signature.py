"""Demo program for the Fraction Algebra Calculator Database (fraction-algebra-calculator-signature).
Run: python3 demo-fraction-algebra-calculator-signature.py
The calculator computes from the numbers given.
"""
# fraction-algebra-calculator-signature record 1: What A Fraction Algebra Calculator Is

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
    num = inp.get("num")
    den = inp.get("den")
    x = inp.get("x")
    if not _is_whole(num) or num < 1 or num > 100:
        return {"error": "The numerator must be a whole number from one to one hundred."}
    if not _is_whole(den) or den < 1 or den > 100:
        return {"error": "The denominator must be a whole number from one to one hundred."}
    if not _is_num(x) or x < 0.1 or x > 10:
        return {"error": "The multiplier must be a number from one tenth to ten."}
    value = _r5(num / den)
    scaled = _r5(value * x)
    recip = _r5(den / num)
    pct = _r5(value * 100)
    return {"num": num, "den": den, "x": x,
            "value": value, "scaled": scaled,
            "reciprocal": recip, "percent": pct}
def _inputs_phrase(inp):
    return f"the fraction {_fmt(inp.get('num'))} over {_fmt(inp.get('den'))} times {_fmt(inp.get('x'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The value is {_fmt(inp.get('num'))} over {_fmt(inp.get('den'))}, which is {_fmt(res['value'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The value is {_fmt(inp.get('num'))} over {_fmt(inp.get('den'))}, which is {_fmt(res['value'])}." , f"The scaled is {_fmt(res['value'])} times {_fmt(inp.get('x'))}, which is {_fmt(res['scaled'])}." , f"The reciprocal is {_fmt(inp.get('den'))} over {_fmt(inp.get('num'))}, which is {_fmt(res['reciprocal'])}." ]
def alt_line(inp, res):
    return f"Check the value the other way: the scaled over the multiplier is {_fmt(_r5(res['scaled'] / res['x']))}, which is the value." 
def alt_agrees(inp, res):
    return abs(res["value"] - res["scaled"] / res["x"]) <= 0.01
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"value {_fmt(res['value'])}", f"scaled {_fmt(res['scaled'])}", f"reciprocal {_fmt(res['reciprocal'])}", f"percent {_fmt(res['percent'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {"num": rng.randrange(1, 101), "den": rng.randrange(1, 101), "x": rng.randrange(10, 1001) / 100}
        res = calc_compute(inp)
        if res["percent"] > 50:
            over += 1
    return f'100 seeded fraction algebra calculators: {over} over fifty percent and {100 - over} at or under fifty percent.'

inputs = {'num': 6, 'den': 8, 'x': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

