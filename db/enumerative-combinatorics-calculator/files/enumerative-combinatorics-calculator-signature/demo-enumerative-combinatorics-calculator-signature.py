"""Demo program for the Enumerative Combinatorics Calculator Database (enumerative-combinatorics-calculator-signature).
Run: python3 demo-enumerative-combinatorics-calculator-signature.py
The calculator computes from the numbers given.
"""
# enumerative-combinatorics-calculator-signature record 1: What A Enumerative Combinatorics Calculator Is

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

def _comb(n, k):
    if k < 0 or k > n:
        return 0
    return math.comb(n, k)

def _div_round(num, den):
    # Round num/den to the nearest integer, halves away from zero.
    q, r = divmod(abs(num), abs(den))
    if 2 * r >= abs(den):
        q += 1
    return q if (num >= 0) == (den >= 0) else -q

def calc_compute(inp):
    n = inp.get("total")
    k = inp.get("chosen")
    if not _is_whole(n) or n < 0 or n > 30:
        return {"error": "The total must be a whole number from zero to thirty."}
    if not _is_whole(k) or k < 0:
        return {"error": "The chosen must be a whole number that is not negative."}
    n, k = int(n), int(k)
    if k > n:
        return {"error": "The chosen cannot be more than the total."}
    perms = 1
    for i in range(k):
        perms *= (n - i)
    reps = 1 if n == 0 else math.comb(n + k - 1, k)
    return {"total": n, "chosen": k, "combinations": math.comb(n, k),
            "permutations": perms, "repetitions": reps,
            "subsets": 2 ** n}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('chosen'))} chosen from {_fmt(inp.get('total'))}")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The combinations are the count of ways to choose {_fmt(inp.get('chosen'))} "
            f"from {_fmt(inp.get('total'))}, which is {_fmt(res['combinations'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    n = int(inp.get("total"))
    k = int(inp.get("chosen"))
    return [f"The combinations are the count of ways to choose {_fmt(k)} from {_fmt(n)}, which is {_fmt(res['combinations'])}.",
            f"The permutations multiply {_fmt(n)} down by {_fmt(k)} places, which is {_fmt(res['permutations'])}.",
            f"The subsets are two to the power of {_fmt(n)}, which is {_fmt(res['subsets'])}."]

def alt_line(inp, res):
    return (f"Check the permutations the other way: the combinations times the orderings of "
            f"{_fmt(res['chosen'])} are {_fmt(res['combinations'] * math.factorial(res['chosen']))}, the permutations.")

def alt_agrees(inp, res):
    return res["combinations"] * math.factorial(res["chosen"]) == res["permutations"]

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"combinations {_fmt(res['combinations'])}",
            f"permutations {_fmt(res['permutations'])}",
            f"repetitions {_fmt(res['repetitions'])}",
            f"subsets {_fmt(res['subsets'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        n = rng.randrange(0, 11)
        k = rng.randrange(0, n + 1)
        if math.comb(n, k) > 10:
            over += 1
    return f"100 seeded counts: {over} with more than ten combinations and {100 - over} at or under it."

inputs = {'total': 6, 'chosen': 2}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

