"""Demo program for the Mathematical Record Verification Calculator Database (mathematical-record-verification-calculator-signature).
Run: python3 demo-mathematical-record-verification-calculator-signature.py
The calculator computes from the numbers given.
"""
# mathematical-record-verification-calculator-signature record 1: What A Mathematical Record Verification Calculator Is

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
    a = inp.get("a")
    b = inp.get("b")
    c = inp.get("c")
    claimed = inp.get("claimed_total")
    if not _is_num(a):
        return {"error": "The first number must be a number."}
    if not _is_num(b):
        return {"error": "The second number must be a number."}
    if not _is_num(c):
        return {"error": "The third number must be a number."}
    if not _is_num(claimed):
        return {"error": "The claimed total must be a number."}
    computed = _r5(a + b + c)
    difference = _r5(claimed - computed)
    return {"a": a, "b": b, "c": c, "claimed_total": claimed,
            "computed_total": computed, "difference": difference,
            "verified": difference == 0, "fields_checked": 3}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('a'))} plus {_fmt(inp.get('b'))} plus {_fmt(inp.get('c'))} "
            f"against a claimed total of {_fmt(inp.get('claimed_total'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The computed total is {_fmt(inp.get('a'))} plus {_fmt(inp.get('b'))} plus "
            f"{_fmt(inp.get('c'))}, which is {_fmt(res['computed_total'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The first two numbers add to {_fmt(_r5(inp.get('a') + inp.get('b')))}.",
            f"Adding the third number gives the computed total of {_fmt(res['computed_total'])}.",
            f"The claimed total is {_fmt(res['claimed_total'])}, so the difference is {_fmt(res['difference'])} and the record is verified {_fmt(res['verified'])}."]

def alt_line(inp, res):
    return (f"Work it back: the claimed total minus the difference is "
            f"{_fmt(_r5(res['claimed_total'] - res['difference']))}, the same computed total.")

def alt_agrees(inp, res):
    return abs(res["claimed_total"] - res["difference"] - res["computed_total"]) <= 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"computed total {_fmt(res['computed_total'])}",
            f"difference {_fmt(res['difference'])}",
            f"verified {_fmt(res['verified'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 100)
        b = rng.randrange(0, 100)
        c = rng.randrange(0, 100)
        claimed = a + b + c + rng.choice([-1, 0, 0, 1])
        if claimed - (a + b + c) == 0:
            over += 1
    return f"100 seeded record checks: {over} verified and {100 - over} not verified."

inputs = {'a': 12, 'b': 23, 'c': 45, 'claimed_total': 80}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

