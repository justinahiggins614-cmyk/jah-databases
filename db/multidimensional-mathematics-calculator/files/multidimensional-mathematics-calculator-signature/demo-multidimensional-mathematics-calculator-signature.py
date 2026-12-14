"""Demo program for the Multidimensional Mathematics Calculator Database (multidimensional-mathematics-calculator-signature).
Run: python3 demo-multidimensional-mathematics-calculator-signature.py
The calculator computes from the numbers given.
"""
# multidimensional-mathematics-calculator-signature record 1: What A Multidimensional Mathematics Calculator Is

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

def _binent(p1):
    # Binary entropy in bits of a chance p1 (and its complement).
    t = 0.0
    for p in (p1, 1.0 - p1):
        if p > 0:
            t -= p * math.log2(p)
    return t

def _entropy_list(ps, base):
    tot = 0.0
    lb = math.log(base)
    for p in ps:
        if p > 0:
            tot -= p * math.log(p) / lb
    return tot

def _runs_of(text):
    # Count maximal runs of identical characters, by code point.
    chars = list(text)
    if not chars:
        return 0
    runs = 1
    for i in range(1, len(chars)):
        if chars[i] != chars[i - 1]:
            runs += 1
    return runs

def calc_compute(inp):
    d = inp.get("dimensions")
    s = inp.get("side")
    if not _is_whole(d) or d < 1 or d > 6:
        return {"error": "The dimension count must be a whole number from one to six."}
    if not _is_num(s) or s < 0 or s > 10:
        return {"error": "The side must be a number from zero to ten."}
    vol = _r5(s ** int(d))
    surf = _r5(2 * int(d) * (s ** (int(d) - 1)))
    diag = _r5(s * math.sqrt(int(d)))
    return {"dimensions": int(d), "side": s, "volume": vol,
            "surface": surf, "diagonal": diag}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('dimensions'))} dimensions with side {_fmt(inp.get('side'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"{_fmt(inp.get('side'))} to the power of {_fmt(inp.get('dimensions'))} "
            f"is {_fmt(res['volume'])} volume.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    d = inp.get("dimensions")
    s = inp.get("side")
    return [f"The volume is {_fmt(s)} to the power of {_fmt(d)}, which is {_fmt(res['volume'])}.",
            f"The surface is twice {_fmt(d)} times {_fmt(s)} to the power of {_fmt(d - 1)}, which is {_fmt(res['surface'])}.",
            f"The diagonal is {_fmt(s)} times the square root of {_fmt(d)}, which is {_fmt(res['diagonal'])}."]

def alt_line(inp, res):
    d = inp.get("dimensions")
    s = inp.get("side")
    if s == 0:
        return "With a side of zero the volume stays zero in one fewer dimension too."
    return (f"Work it back: the volume {_fmt(res['volume'])} over the side {_fmt(s)} "
            f"is {_fmt(_r5(res['volume'] / s))}, the volume of one fewer dimension.")

def alt_agrees(inp, res):
    d = inp.get("dimensions")
    s = inp.get("side")
    if s == 0:
        return res["volume"] == 0
    return abs(_r5(res["volume"] / s) - _r5(s ** (d - 1))) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"volume {_fmt(res['volume'])}",
            f"surface {_fmt(res['surface'])}",
            f"diagonal {_fmt(res['diagonal'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 7)
        s = rng.randrange(1, 11)
        res = calc_compute({"dimensions": d, "side": s})
        if "error" not in res and res["volume"] > 100:
            over += 1
    return f"100 seeded hypercubes: {over} hold a volume over 100 and {100 - over} hold 100 or less."

inputs = {'dimensions': 3, 'side': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

