"""Demo program for the Hydrological Modeling Calculator Database (hydrological-modeling-calculator-signature).
Run: python3 demo-hydrological-modeling-calculator-signature.py
The calculator computes from the numbers given.
"""
# hydrological-modeling-calculator-signature record 1: What A Hydrological Modeling Calculator Is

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
    C = inp.get("C")
    i = inp.get("i")
    A = inp.get("A")
    if not _is_num(C):
        return {"error": "The coefficient must be a number."}
    if not _is_num(i):
        return {"error": "The intensity must be a number."}
    if not _is_num(A):
        return {"error": "The area must be a number."}
    if C < 0 or C > 1:
        return {"error": "The coefficient must lie between zero and one."}
    if i < 0:
        return {"error": "The intensity cannot be negative."}
    if A <= 0:
        return {"error": "The area must be larger than zero."}
    depth = _r5(C * i)
    return {"C": C, "i": i, "A": A, "discharge": _r5(C * i * A / 360),
            "volume": _r5(depth * A * 10), "depth": depth,
            "effective_area": _r5(C * A)}

def _inputs_phrase(inp):
    return (f"A coefficient of {_fmt(inp.get('C'))}, an intensity of {_fmt(inp.get('i'))}, "
            f"and an area of {_fmt(inp.get('A'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The discharge is the coefficient times the intensity times the area over three hundred and sixty, "
            f"which is {_fmt(res['discharge'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The depth is the coefficient times the intensity, which is {_fmt(res['depth'])}.",
            f"The volume is the depth times the area times ten, which is {_fmt(res['volume'])}.",
            f"The discharge is {_fmt(res['discharge'])} and the effective area is {_fmt(res['effective_area'])}."]

def alt_line(inp, res):
    return (f"Work the effective area straight from the inputs: {_fmt(inp.get('C'))} times "
            f"{_fmt(inp.get('A'))} is {_fmt(res['effective_area'])}, the effective area.")

def alt_agrees(inp, res):
    return _r5(res["C"] * res["A"]) == res["effective_area"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"discharge {_fmt(res['discharge'])}",
            f"volume {_fmt(res['volume'])}",
            f"depth {_fmt(res['depth'])}",
            f"effective area {_fmt(res['effective_area'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        C = rng.randrange(0, 10) / 10
        i = rng.randrange(10, 100)
        A = rng.randrange(1, 10)
        if C * i * A / 360 > 0.5:
            over += 1
    return f"100 seeded catchments: {over} with a discharge above one half and {100 - over} at or under it."

inputs = {'C': 0.5, 'i': 50.0, 'A': 2.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

