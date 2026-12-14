"""Demo program for the Groundwater Calculator Database (groundwater-calculator-signature).
Run: python3 demo-groundwater-calculator-signature.py
The calculator computes from the numbers given.
"""
# groundwater-calculator-signature record 1: What A Groundwater Calculator Is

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
    K = inp.get("K")
    A = inp.get("A")
    i = inp.get("i")
    n = inp.get("n")
    if not _is_num(K):
        return {"error": "The conductivity must be a number."}
    if not _is_num(A):
        return {"error": "The area must be a number."}
    if not _is_num(i):
        return {"error": "The gradient must be a number."}
    if not _is_num(n):
        return {"error": "The porosity must be a number."}
    if K < 0 or i < 0:
        return {"error": "The conductivity and the gradient cannot be negative."}
    if A <= 0:
        return {"error": "The area must be larger than zero."}
    if n <= 0 or n > 1:
        return {"error": "The porosity must lie between zero and one."}
    q = _r5(K * i)
    v = _r5(q / n)
    return {"K": K, "A": A, "i": i, "n": n, "discharge": _r5(q * A),
            "specific": q, "velocity": v, "time": _r5(100 / v) if v != 0 else 0.0}

def _inputs_phrase(inp):
    return (f"A conductivity of {_fmt(inp.get('K'))}, an area of {_fmt(inp.get('A'))}, "
            f"a gradient of {_fmt(inp.get('i'))}, and a porosity of {_fmt(inp.get('n'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The discharge is the specific discharge times the area, "
            f"which is {_fmt(res['discharge'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The specific discharge is the conductivity times the gradient, which is {_fmt(res['specific'])}.",
            f"The discharge is {_fmt(res['discharge'])} and the velocity is {_fmt(res['velocity'])}.",
            f"The time to travel one hundred is {_fmt(res['time'])}."]

def alt_line(inp, res):
    return (f"Work the discharge straight from the inputs: {_fmt(res['specific'])} times "
            f"{_fmt(inp.get('A'))} is {_fmt(res['discharge'])}, the discharge.")

def alt_agrees(inp, res):
    return _r5(res["specific"] * res["A"]) == res["discharge"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"discharge {_fmt(res['discharge'])}",
            f"specific {_fmt(res['specific'])}",
            f"velocity {_fmt(res['velocity'])}",
            f"time {_fmt(res['time'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        K = rng.randrange(1, 20)
        i = rng.randrange(1, 10) / 100
        A = rng.randrange(10, 100)
        if K * i * A > 5:
            over += 1
    return f"100 seeded aquifers: {over} with a discharge above five and {100 - over} at or under it."

inputs = {'K': 10.0, 'A': 50.0, 'i': 0.01, 'n': 0.25}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

