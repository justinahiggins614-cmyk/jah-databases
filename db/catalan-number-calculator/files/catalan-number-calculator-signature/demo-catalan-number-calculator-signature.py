"""Demo program for the Catalan Number Calculator Database (catalan-number-calculator-signature).
Run: python3 demo-catalan-number-calculator-signature.py
The calculator computes from the numbers given.
"""
# catalan-number-calculator-signature record 1: What A Catalan Number Calculator Is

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

def _catalan(n):
    return math.comb(2 * n, n) // (n + 1)

def _alt_catalan(n):
    if n == 0:
        return 1
    total = 0
    for i in range(n):
        total += _catalan(i) * _catalan(n - 1 - i)
    return total

def calc_compute(inp):
    n = inp.get("n")
    if not _is_whole(n) or n < 0 or n > 25:
        return {"error": "The number must be a whole number from zero to twenty-five."}
    n = int(n)
    central = math.comb(2 * n, n)
    return {"n": n, "catalan": central // (n + 1), "central": central}

def _inputs_phrase(inp):
    return (f"Counting the Catalan ways for {_fmt(inp.get('n'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Counting the Catalan ways for {_fmt(inp.get('n'))} "
            f"gives a Catalan number of {_fmt(res['catalan'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The central count is {_fmt(res['central'])}, choosing {_fmt(inp.get('n'))} from twice that many.",
            f"Dividing the central count by one more than {_fmt(inp.get('n'))} gives the Catalan number.",
            f"The Catalan number is {_fmt(res['catalan'])}."]

def alt_line(inp, res):
    return (f"Count again by the convolution recurrence: "
            f"{_fmt(_alt_catalan(int(inp.get('n'))))} ways.")

def alt_agrees(inp, res):
    return _alt_catalan(int(inp.get("n"))) == res["catalan"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Catalan number {_fmt(res['catalan'])}",
            f"central count {_fmt(res['central'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 13)
        if calc_compute({"n": n})["catalan"] > 100:
            over += 1
    return f"100 seeded counts: {over} with a Catalan number over 100 and {100 - over} at or under it."

inputs = {'n': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

