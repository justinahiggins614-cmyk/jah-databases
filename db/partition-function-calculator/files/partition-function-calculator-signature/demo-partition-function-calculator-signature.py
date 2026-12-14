"""Demo program for the Partition Function Calculator Database (partition-function-calculator-signature).
Run: python3 demo-partition-function-calculator-signature.py
The calculator computes from the numbers given.
"""
# partition-function-calculator-signature record 1: What A Partition Function Calculator Is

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

def _part_table(n):
    p = [0] * (n + 1)
    p[0] = 1
    for c in range(1, n + 1):
        for s in range(c, n + 1):
            p[s] += p[s - c]
    return p

def _part_rec(n, m, memo):
    if n == 0:
        return 1
    if m == 0 or n < 0:
        return 0
    if m > n:
        m = n
    if (n, m) in memo:
        return memo[(n, m)]
    v = _part_rec(n, m - 1, memo) + _part_rec(n - m, m, memo)
    memo[(n, m)] = v
    return v

def calc_compute(inp):
    n = inp.get("n")
    if not _is_whole(n) or n < 0 or n > 100:
        return {"error": "The number must be a whole number from zero to one hundred."}
    n = int(n)
    p = _part_table(n)
    return {"n": n, "partitions": p[n],
            "previous": p[n - 1] if n >= 1 else 0,
            "small_parts": n // 2 + 1}

def _inputs_phrase(inp):
    return (f"Counting the partitions of {_fmt(inp.get('n'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"Counting the partitions of {_fmt(inp.get('n'))} "
            f"gives {_fmt(res['partitions'])} partitions.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The empty sum counts as one partition, so the table starts from one.",
            f"Each part size is added in turn, and the table grows with every size.",
            f"At {_fmt(inp.get('n'))} the table holds {_fmt(res['partitions'])} partitions, after {_fmt(res['previous'])} for one less."]

def alt_line(inp, res):
    alt = _part_rec(int(inp.get("n")), int(inp.get("n")), {})
    return f"Count again by recursion over the largest part: {alt} partitions."

def alt_agrees(inp, res):
    return _part_rec(int(inp.get("n")), int(inp.get("n")), {}) == res["partitions"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"partitions {_fmt(res['partitions'])}",
            f"previous count {_fmt(res['previous'])}",
            f"small parts {_fmt(res['small_parts'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 31)
        if calc_compute({"n": n})["partitions"] > 100:
            over += 1
    return f"100 seeded counts: {over} with a partition count over 100 and {100 - over} at or under it."

inputs = {'n': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

