"""Demo program for the Stirling Number Calculator Database (stirling-number-calculator-signature).
Run: python3 demo-stirling-number-calculator-signature.py
The calculator computes from the numbers given.
"""
# stirling-number-calculator-signature record 1: What A Stirling Number Calculator Is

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

def _stirling_table(n, k):
    d = [[0] * (k + 1) for _ in range(n + 1)]
    d[0][0] = 1
    for i in range(1, n + 1):
        for j in range(1, min(i, k) + 1):
            d[i][j] = j * d[i - 1][j] + d[i - 1][j - 1]
    return d

def _alt_stirling(n, k):
    if k == 0:
        return 1 if n == 0 else 0
    total = 0
    for j in range(k + 1):
        total += ((-1) ** j) * math.comb(k, j) * ((k - j) ** n)
    return total // math.factorial(k)

def calc_compute(inp):
    n = inp.get("n")
    k = inp.get("k")
    if not _is_whole(n) or n < 0 or n > 20:
        return {"error": "The first number must be a whole number from zero to twenty."}
    if not _is_whole(k) or k < 0 or k > n:
        return {"error": "The second number must be a whole number from zero to the first number."}
    n = int(n)
    k = int(k)
    d = _stirling_table(n, k)
    below = d[n - 1][k] if n >= 1 else 0
    return {"n": n, "k": k, "stirling": d[n][k],
            "stirling_below": below, "parts": k}

def _inputs_phrase(inp):
    return (f"Splitting {_fmt(inp.get('n'))} into {_fmt(inp.get('k'))} parts")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Splitting {_fmt(inp.get('n'))} into {_fmt(inp.get('k'))} parts "
            f"gives a Stirling number of {_fmt(res['stirling'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"One way splits nothing into nothing, so the table starts from one.",
            f"Each new thing either joins one of the {_fmt(inp.get('k'))} parts or starts a part of its own.",
            f"The table builds up to {_fmt(res['stirling'])} ways to split {_fmt(inp.get('n'))} into {_fmt(inp.get('k'))} parts."]

def alt_line(inp, res):
    return (f"Count again by the sum formula: "
            f"{_fmt(_alt_stirling(int(inp.get('n')), int(inp.get('k'))))} ways.")

def alt_agrees(inp, res):
    return _alt_stirling(int(inp.get("n")), int(inp.get("k"))) == res["stirling"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Stirling number {_fmt(res['stirling'])}",
            f"Stirling number below {_fmt(res['stirling_below'])}",
            f"parts {_fmt(res['parts'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 13)
        k = rng.randrange(0, n + 1)
        if calc_compute({"n": n, "k": k})["stirling"] > 100:
            over += 1
    return f"100 seeded splits: {over} with a Stirling number over 100 and {100 - over} at or under it."

inputs = {'n': 6, 'k': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

