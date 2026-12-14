"""Demo program for the Computational Astrophysics Calculator Database (computational-astrophysics-calculator-signature).
Run: python3 demo-computational-astrophysics-calculator-signature.py
The calculator computes from the numbers given.
"""
# computational-astrophysics-calculator-signature record 1: What A Computational Astrophysics Calculator Is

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
    if not _is_num(a):
        return {"error": "The distance must be a number."}
    if a <= 0:
        return {"error": "The distance must be larger than zero."}
    T = _r5(a ** 1.5)
    return {"a": a, "period": T, "period_squared": _r5(T * T),
            "a_cubed": _r5(a * a * a), "orbital_speed": _r5(2 * math.pi * a / T)}

def _inputs_phrase(inp):
    return f"A distance of {_fmt(inp.get('a'))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The orbital period is the distance raised to the three-halves power, "
            f"which is {_fmt(res['period'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The period is {_fmt(res['period'])} and the period squared is {_fmt(res['period_squared'])}.",
            f"The distance cubed is {_fmt(res['a_cubed'])}, matching the period squared in exact arithmetic.",
            f"The orbital speed is two pi times the distance over the period, which is {_fmt(res['orbital_speed'])}."]

def alt_line(inp, res):
    return (f"Work the orbital speed straight from the inputs: two pi times {_fmt(inp.get('a'))} over "
            f"{_fmt(res['period'])} is {_fmt(res['orbital_speed'])}, the orbital speed.")

def alt_agrees(inp, res):
    return _r5(2 * math.pi * res["a"] / res["period"]) == res["orbital_speed"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"period {_fmt(res['period'])}",
            f"period squared {_fmt(res['period_squared'])}",
            f"distance cubed {_fmt(res['a_cubed'])}",
            f"orbital speed {_fmt(res['orbital_speed'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(1, 10)
        if a ** 1.5 > 10:
            over += 1
    return f"100 seeded orbits: {over} with a period above ten and {100 - over} at or under it."

inputs = {'a': 1.0}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

