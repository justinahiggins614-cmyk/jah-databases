"""Demo program for the Fibonacci Calculator Database (fibonacci-calculator-signature).
Run: python3 demo-fibonacci-calculator-signature.py
The calculator computes from the numbers given.
"""
# fibonacci-calculator-signature record 1: What A Fibonacci Calculator Is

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

def _fib_pair(n):
    if n == 0:
        return (0, 1)
    a, b = _fib_pair(n // 2)
    c = a * (2 * b - a)
    d = a * a + b * b
    if n % 2 == 0:
        return (c, d)
    return (d, c + d)

def _fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a

def calc_compute(inp):
    n = inp.get("n")
    if not _is_whole(n) or n < 0 or n > 70:
        return {"error": "The number must be a whole number from zero to seventy."}
    n = int(n)
    return {"n": n, "fibonacci": _fib(n),
            "previous": _fib(n - 1) if n >= 1 else 0,
            "next": _fib(n + 1)}

def _inputs_phrase(inp):
    return (f"Counting the Fibonacci number at {_fmt(inp.get('n'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Counting the Fibonacci number at {_fmt(inp.get('n'))} "
            f"gives {_fmt(res['fibonacci'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The Fibonacci numbers start from nothing and one.",
            f"Each later term adds the two terms before it.",
            f"At {_fmt(inp.get('n'))} the term is {_fmt(res['fibonacci'])}, after {_fmt(res['previous'])} and before {_fmt(res['next'])}."]

def alt_line(inp, res):
    return (f"Count again by fast doubling: "
            f"{_fmt(_fib_pair(int(inp.get('n')))[0])}.")

def alt_agrees(inp, res):
    return _fib_pair(int(inp.get("n")))[0] == res["fibonacci"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Fibonacci number {_fmt(res['fibonacci'])}",
            f"previous number {_fmt(res['previous'])}",
            f"next number {_fmt(res['next'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 31)
        if calc_compute({"n": n})["fibonacci"] > 100:
            over += 1
    return f"100 seeded counts: {over} with a Fibonacci number over 100 and {100 - over} at or under it."

inputs = {'n': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

