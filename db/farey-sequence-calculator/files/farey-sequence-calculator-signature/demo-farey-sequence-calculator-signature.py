"""Demo program for the Farey Sequence Calculator Database (farey-sequence-calculator-signature).
Run: python3 demo-farey-sequence-calculator-signature.py
The calculator computes from the numbers given.
"""
# farey-sequence-calculator-signature record 1: What A Farey Sequence Calculator Is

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

def _phi(n):
    r = n
    p = 2
    x = n
    while p * p <= x:
        if x % p == 0:
            while x % p == 0:
                x //= p
            r -= r // p
        p += 1
    if x > 1:
        r -= r // x
    return r

def _gcd(a, b):
    while b:
        a, b = b, a % b
    return a

def calc_compute(inp):
    order = inp.get("order")
    a = inp.get("a")
    b = inp.get("b")
    c = inp.get("c")
    d = inp.get("d")
    if not _is_whole(order) or order < 1 or order > 30:
        return {"error": "The order must be a whole number from one to thirty."}
    if not _is_whole(a) or a < 0 or a > 100:
        return {"error": "The first numerator must be a whole number from zero to one hundred."}
    if not _is_whole(b) or b < 1 or b > 100:
        return {"error": "The first denominator must be a whole number from one to one hundred."}
    if not _is_whole(c) or c < 0 or c > 100:
        return {"error": "The second numerator must be a whole number from zero to one hundred."}
    if not _is_whole(d) or d < 1 or d > 100:
        return {"error": "The second denominator must be a whole number from one to one hundred."}
    if a > b or c > d:
        return {"error": "Each fraction must be one or less."}
    count = 1 + sum(_phi(m) for m in range(1, int(order) + 1))
    mn, md = int(a) + int(c), int(b) + int(d)
    g = _gcd(mn, md)
    return {"order": int(order), "a": int(a), "b": int(b), "c": int(c), "d": int(d),
            "farey_count": count, "mediant_num": mn, "mediant_den": md,
            "mediant_value": _r5(mn / md), "reduced_num": mn // g, "reduced_den": md // g}

def _inputs_phrase(inp):
    return (f"order {_fmt(inp.get('order'))} with mediant {_fmt(inp.get('a'))}/{_fmt(inp.get('b'))} and {_fmt(inp.get('c'))}/{_fmt(inp.get('d'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The Farey sequence of order {_fmt(inp.get('order'))} holds {_fmt(res['farey_count'])} terms, "
            f"and the mediant is {_fmt(res['mediant_num'])} over {_fmt(res['mediant_den'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The count is one plus the sum of totients to order {_fmt(inp.get('order'))}, which is {_fmt(res['farey_count'])}.",
            f"The mediant numerator is {_fmt(inp.get('a'))} plus {_fmt(inp.get('c'))}, which is {_fmt(res['mediant_num'])}, and the denominator is {_fmt(inp.get('b'))} plus {_fmt(inp.get('d'))}, which is {_fmt(res['mediant_den'])}.",
            f"The reduced mediant is {_fmt(res['reduced_num'])} over {_fmt(res['reduced_den'])}, worth {_fmt(res['mediant_value'])}."]

def alt_line(inp, res):
    return (f"Reduce the mediant again: {_fmt(res['mediant_num'])} over {_fmt(res['mediant_den'])} "
            f"reduces to the same {_fmt(res['reduced_num'])} over {_fmt(res['reduced_den'])}.")

def alt_agrees(inp, res):
    mn = int(inp.get("a")) + int(inp.get("c"))
    md = int(inp.get("b")) + int(inp.get("d"))
    g = _gcd(mn, md)
    return (mn // g, md // g) == (res["reduced_num"], res["reduced_den"])

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"farey count {_fmt(res['farey_count'])}",
            f"mediant numerator {_fmt(res['mediant_num'])}",
            f"mediant denominator {_fmt(res['mediant_den'])}",
            f"mediant value {_fmt(res['mediant_value'])}",
            f"reduced numerator {_fmt(res['reduced_num'])}",
            f"reduced denominator {_fmt(res['reduced_den'])}"]

def seeded_hundred():
    rng = random.Random(724)
    over = 0
    for _ in range(100):
        a = rng.randrange(0, 11)
        b = rng.randrange(1, 11)
        c = rng.randrange(0, 11)
        d = rng.randrange(1, 11)
        if a <= b and c <= d:
            mn, md = a + c, b + d
            if _gcd(mn, md) == 1:
                over += 1
    return f"100 seeded mediants: {over} already reduced and {100 - over} not reduced or out of range."

inputs = {'order': 6, 'a': 2, 'b': 4, 'c': 2, 'd': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

