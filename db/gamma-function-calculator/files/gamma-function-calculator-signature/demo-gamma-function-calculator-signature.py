"""Demo program for the Gamma Function Calculator Database (gamma-function-calculator-signature).
Run: python3 demo-gamma-function-calculator-signature.py
The calculator computes from the numbers given.
"""
# gamma-function-calculator-signature record 1: What A Gamma Function Calculator Is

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

def _letter_sum(v):
    total = 0
    for ch in str(v):
        if "A" <= ch <= "Z":
            total += ord(ch) - 64
        elif "a" <= ch <= "z":
            total += ord(ch) - 96
    return total

def _count_letters(v):
    return sum(1 for ch in str(v) if ("A" <= ch <= "Z") or ("a" <= ch <= "z"))

def _count_vowels(v):
    return sum(1 for ch in str(v) if ch in "aeiouAEIOU")

def calc_compute(inp):
    x = inp.get("x")
    if not _is_num(x):
        return {"error": "The value must be a number."}
    x = float(x)
    if x <= 0 and _is_whole(x):
        return {"error": "The value must not be zero or a negative whole number."}
    if x > 170 or x < -170:
        return {"error": "The value must lie between negative one hundred seventy and one hundred seventy."}
    g = math.gamma(x)
    return {"x": inp.get("x"), "gamma": _r5(g),
            "gamma_plus_one": _r5(math.gamma(x + 1)),
            "reciprocal": _r5(1 / g)}

def _inputs_phrase(inp):
    return (f"Counting the gamma value at {_fmt(inp.get('x'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Counting the gamma value at {_fmt(inp.get('x'))} "
            f"gives {_fmt(res['gamma'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The gamma value at {_fmt(inp.get('x'))} is {_fmt(res['gamma'])}.",
            f"One step up, the gamma value is {_fmt(res['gamma_plus_one'])}.",
            f"The reciprocal is {_fmt(res['reciprocal'])}."]

def alt_line(inp, res):
    x = float(inp.get("x"))
    return (f"Count again from one step up: "
            f"{_fmt(_r5(math.gamma(x + 1) / x))}.")

def alt_agrees(inp, res):
    x = float(inp.get("x"))
    return _r5(math.gamma(x + 1) / x) == res["gamma"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"gamma value {_fmt(res['gamma'])}",
            f"next gamma value {_fmt(res['gamma_plus_one'])}",
            f"reciprocal {_fmt(res['reciprocal'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        x = rng.choice([0.5, 1, 1.5, 2, 2.5, 3, 4, 5])
        if calc_compute({"x": x})["gamma"] > 10:
            over += 1
    return f"100 seeded values: {over} with a gamma value over 10 and {100 - over} at or under it."

inputs = {'x': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

