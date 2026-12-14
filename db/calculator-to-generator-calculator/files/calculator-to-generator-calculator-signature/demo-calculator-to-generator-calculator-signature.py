"""Demo program for the Calculator-to-Generator Calculator Database (calculator-to-generator-calculator-signature).
Run: python3 demo-calculator-to-generator-calculator-signature.py
The calculator computes from the numbers given.
"""
# calculator-to-generator-calculator-signature record 1: What A Calculator-to-Generator Calculator Is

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
    c = inp.get("calculators")
    e = inp.get("equations_per_calculator")
    g = inp.get("generators")
    if not _is_whole(c) or c < 1 or c > 100:
        return {"error": "The calculators must be a whole number from one to one hundred."}
    if not _is_whole(e) or e < 1 or e > 10000:
        return {"error": "The equations per calculator must be a whole number from one to ten thousand."}
    if not _is_whole(g) or g < 1 or g > 100:
        return {"error": "The generators must be a whole number from one to one hundred."}
    c = int(c)
    e = int(e)
    g = int(g)
    total = c * e
    return {"calculators": c, "equations_per_calculator": e, "generators": g,
            "total_equations": total,
            "equations_per_generator": _r5(total / g),
            "generation_ratio": _r5(g / c),
            "calculators_per_generator": _r5(c / g)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('calculators'))} calculators with "
            f"{_fmt(inp.get('equations_per_calculator'))} equations each and {_fmt(inp.get('generators'))} generators")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The total equations are {_fmt(inp.get('calculators'))} times "
            f"{_fmt(inp.get('equations_per_calculator'))}, which is {_fmt(res['total_equations'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The total equations are {_fmt(inp.get('calculators'))} times {_fmt(inp.get('equations_per_calculator'))}, which is {_fmt(res['total_equations'])}.",
            f"The equations per generator are {_fmt(res['total_equations'])} over {_fmt(inp.get('generators'))}, which is {_fmt(res['equations_per_generator'])}.",
            f"The calculators per generator are {_fmt(inp.get('calculators'))} over {_fmt(inp.get('generators'))}, which is {_fmt(res['calculators_per_generator'])}."]

def alt_line(inp, res):
    return (f"Multiply back: the equations per generator times the generators are "
            f"{_fmt(res['equations_per_generator'])} times {_fmt(inp.get('generators'))}, which is "
            f"{_fmt(_r5(res['equations_per_generator'] * int(inp.get('generators'))))}, the total equations.")

def alt_agrees(inp, res):
    return _r5(res["equations_per_generator"] * int(inp.get("generators"))) == _r5(res["total_equations"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"total equations {_fmt(res['total_equations'])}",
            f"equations per generator {_fmt(res['equations_per_generator'])}",
            f"generation ratio {_fmt(res['generation_ratio'])}",
            f"calculators per generator {_fmt(res['calculators_per_generator'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 21)
        e = rng.randrange(1, 2001)
        g = rng.randrange(1, 11)
        if c * e > 10000:
            over += 1
    return f"100 seeded conversions: {over} with more than ten thousand total equations and {100 - over} at or under it."

inputs = {'calculators': 12, 'equations_per_calculator': 1000, 'generators': 4}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

