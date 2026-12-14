"""Demo program for the Euler Number Calculator Database (euler-number-calculator-signature).
Run: python3 demo-euler-number-calculator-signature.py
The calculator computes from the numbers given.
"""
# euler-number-calculator-signature record 1: What An Euler Number Calculator Is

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

def _euler_all(n):
    E = [0] * (n + 1)
    E[0] = 1
    for m in range(1, n + 1):
        if m % 2 == 1:
            E[m] = 0
        else:
            E[m] = -sum(math.comb(m, k) * E[k] for k in range(0, m, 2))
    return E

def calc_compute(inp):
    n = inp.get("n")
    if not _is_whole(n) or n < 0 or n > 20:
        return {"error": "The index must be a whole number from zero to twenty."}
    n = int(n)
    E = _euler_all(n)
    value = E[n]
    if n % 2 == 0:
        check = sum(math.comb(n, k) * E[k] for k in range(0, n + 1, 2))
    else:
        check = value
    prev = n - 2 if n % 2 == 0 else n - 1
    previous = E[prev] if prev >= 0 else 0
    return {"n": n, "value": value, "absolute": abs(value),
            "sign": 1 if value > 0 else (-1 if value < 0 else 0),
            "check_sum": check, "previous_nonzero": previous,
            "terms_used": n // 2 + 1}

def _inputs_phrase(inp):
    return (f"index {_fmt(inp.get('n'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The Euler number at index {_fmt(inp.get('n'))} is {_fmt(res['value'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The Euler number at index {_fmt(inp.get('n'))} is {_fmt(res['value'])}, with sign {_fmt(res['sign'])}.",
            f"The absolute value is {_fmt(res['absolute'])}, and the defining sum for this index is {_fmt(res['check_sum'])}.",
            f"The previous nonzero Euler number is {_fmt(res['previous_nonzero'])}, from {_fmt(res['terms_used'])} terms."]

def alt_line(inp, res):
    return (f"Recompute the value from the recurrence: the Euler number at index {_fmt(inp.get('n'))} "
            f"is the same {_fmt(res['value'])}.")

def alt_agrees(inp, res):
    E = _euler_all(int(inp.get("n")))
    return E[int(inp.get("n"))] == res["value"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"value {_fmt(res['value'])}",
            f"absolute value {_fmt(res['absolute'])}",
            f"sign {_fmt(res['sign'])}",
            f"check sum {_fmt(res['check_sum'])}",
            f"previous nonzero {_fmt(res['previous_nonzero'])}",
            f"terms used {_fmt(res['terms_used'])}"]

def seeded_hundred():
    rng = random.Random(726)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 21)
        if _euler_all(n)[n] < 0:
            over += 1
    return f"100 seeded Euler numbers: {over} negative and {100 - over} zero or positive."

inputs = {'n': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

