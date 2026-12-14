"""Demo program for the Lucas Number Calculator Database (lucas-number-calculator-signature).
Run: python3 demo-lucas-number-calculator-signature.py
The calculator computes from the numbers given.
"""
# lucas-number-calculator-signature record 1: What A Lucas Number Calculator Is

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

def _fib(n):
    a, b = 0, 1
    for _ in range(n):
        a, b = b, a + b
    return a

def _lucas(n):
    if n == 0:
        return 2
    if n == 1:
        return 1
    a, b = 2, 1
    for _ in range(2, n + 1):
        a, b = b, a + b
    return b

def calc_compute(inp):
    n = inp.get("n")
    if not _is_whole(n) or n < 0 or n > 70:
        return {"error": "The number must be a whole number from zero to seventy."}
    n = int(n)
    return {"n": n, "lucas": _lucas(n),
            "fibonacci": _fib(n), "fibonacci_next": _fib(n + 1)}

def _inputs_phrase(inp):
    return (f"Counting the Lucas number at {_fmt(inp.get('n'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Counting the Lucas number at {_fmt(inp.get('n'))} "
            f"gives {_fmt(res['lucas'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The Lucas numbers start from two and one.",
            f"Each later term adds the two terms before it.",
            f"At {_fmt(inp.get('n'))} the term is {_fmt(res['lucas'])}, beside the Fibonacci numbers {_fmt(res['fibonacci'])} and {_fmt(res['fibonacci_next'])}."]

def alt_line(inp, res):
    n = int(inp.get("n"))
    alt = _fib(n - 1) + _fib(n + 1) if n >= 1 else 2
    return f"Count again from the Fibonacci numbers: {alt}."

def alt_agrees(inp, res):
    n = int(inp.get("n"))
    alt = _fib(n - 1) + _fib(n + 1) if n >= 1 else 2
    return alt == res["lucas"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Lucas number {_fmt(res['lucas'])}",
            f"Fibonacci number {_fmt(res['fibonacci'])}",
            f"next Fibonacci number {_fmt(res['fibonacci_next'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 31)
        if calc_compute({"n": n})["lucas"] > 100:
            over += 1
    return f"100 seeded counts: {over} with a Lucas number over 100 and {100 - over} at or under it."

inputs = {'n': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

