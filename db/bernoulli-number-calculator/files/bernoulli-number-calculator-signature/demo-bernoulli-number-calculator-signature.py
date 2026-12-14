"""Demo program for the Bernoulli Number Calculator Database (bernoulli-number-calculator-signature).
Run: python3 demo-bernoulli-number-calculator-signature.py
The calculator computes from the numbers given.
"""
# bernoulli-number-calculator-signature record 1: What A Bernoulli Number Calculator Is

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

def _bern(m):
    A = [Fraction(0)] * (m + 1)
    for mm in range(m + 1):
        A[mm] = Fraction(1, mm + 1)
        for j in range(mm, 0, -1):
            A[j - 1] = j * (A[j - 1] - A[j])
    b = A[0]
    if m == 1:
        b = Fraction(-1, 2)
    return b

def calc_compute(inp):
    n = inp.get("n")
    if not _is_whole(n) or n < 0 or n > 20:
        return {"error": "The index must be a whole number from zero to twenty."}
    n = int(n)
    b = _bern(n)
    check = sum(Fraction(math.comb(n + 1, j)) * _bern(j) for j in range(n + 1))
    dec = _r5(b.numerator / b.denominator)
    return {"n": n, "numerator": b.numerator, "denominator": b.denominator,
            "decimal": dec,
            "sign": 1 if b > 0 else (-1 if b < 0 else 0),
            "absolute_decimal": _r5(abs(b.numerator / b.denominator)),
            "check_sum": int(check)}

def _inputs_phrase(inp):
    return (f"index {_fmt(inp.get('n'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The Bernoulli number at index {_fmt(inp.get('n'))} is "
            f"{_fmt(res['numerator'])} over {_fmt(res['denominator'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The Bernoulli number at index {_fmt(inp.get('n'))} is {_fmt(res['numerator'])} over {_fmt(res['denominator'])}, worth {_fmt(res['decimal'])}.",
            f"The sign is {_fmt(res['sign'])}, and the absolute decimal is {_fmt(res['absolute_decimal'])}.",
            f"The defining sum for this index is {_fmt(res['check_sum'])}, which is zero for every index above zero."]

def alt_line(inp, res):
    return (f"Recompute the fraction: {_fmt(res['numerator'])} over {_fmt(res['denominator'])} "
            f"is the same Bernoulli number, worth {_fmt(res['decimal'])}.")

def alt_agrees(inp, res):
    b = _bern(int(inp.get("n")))
    return (b.numerator, b.denominator) == (res["numerator"], res["denominator"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"numerator {_fmt(res['numerator'])}",
            f"denominator {_fmt(res['denominator'])}",
            f"decimal {_fmt(res['decimal'])}",
            f"sign {_fmt(res['sign'])}",
            f"absolute decimal {_fmt(res['absolute_decimal'])}",
            f"check sum {_fmt(res['check_sum'])}"]

def seeded_hundred():
    rng = random.Random(725)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 21)
        if _bern(n) < 0:
            over += 1
    return f"100 seeded Bernoulli numbers: {over} negative and {100 - over} zero or positive."

inputs = {'n': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

