"""Demo program for the Bell Number Calculator Database (bell-number-calculator-signature).
Run: python3 demo-bell-number-calculator-signature.py
The calculator computes from the numbers given.
"""
# bell-number-calculator-signature record 1: What A Bell Number Calculator Is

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

def _stirling_row(n):
    d = [[0] * (n + 1) for _ in range(n + 1)]
    d[0][0] = 1
    for i in range(1, n + 1):
        for j in range(1, i + 1):
            d[i][j] = j * d[i - 1][j] + d[i - 1][j - 1]
    return d[n]

def _bell_triangle(n):
    t = [[1]]
    for i in range(1, n + 1):
        row = [t[i - 1][-1]]
        for j in range(1, i + 1):
            row.append(row[j - 1] + t[i - 1][j - 1])
        t.append(row)
    return t[n][0]

def calc_compute(inp):
    n = inp.get("n")
    if not _is_whole(n) or n < 0 or n > 20:
        return {"error": "The number must be a whole number from zero to twenty."}
    n = int(n)
    row = _stirling_row(n)
    bell = sum(row)
    return {"n": n, "bell": bell, "terms": n + 1,
            "largest_part": max(row)}

def _inputs_phrase(inp):
    return (f"Splitting {_fmt(inp.get('n'))} into any number of parts")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Splitting {_fmt(inp.get('n'))} into any number of parts "
            f"gives a Bell number of {_fmt(res['bell'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The Bell number adds the Stirling numbers for every part count.",
            f"There are {_fmt(res['terms'])} part counts, from none up to {_fmt(inp.get('n'))}.",
            f"The largest Stirling number in the sum is {_fmt(res['largest_part'])}, and the total is {_fmt(res['bell'])}."]

def alt_line(inp, res):
    return (f"The Bell triangle gives the same total of "
            f"{_fmt(_bell_triangle(int(inp.get('n'))))}.")

def alt_agrees(inp, res):
    return _bell_triangle(int(inp.get("n"))) == res["bell"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"Bell number {_fmt(res['bell'])}",
            f"part counts {_fmt(res['terms'])}",
            f"largest part count {_fmt(res['largest_part'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 13)
        if calc_compute({"n": n})["bell"] > 100:
            over += 1
    return f"100 seeded splits: {over} with a Bell number over 100 and {100 - over} at or under it."

inputs = {'n': 6}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

