"""Demo program for the Universal Allowance Algorithm Calculator Database (universal-allowance-algorithm-calculator-signature).
Run: python3 demo-universal-allowance-algorithm-calculator-signature.py
The calculator computes from the numbers given.
"""
# universal-allowance-algorithm-calculator-signature record 1: What A Universal Allowance Algorithm Calculator Is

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

def calc_compute(inp):
    total = inp.get("total")
    wa = inp.get("weight_a")
    wb = inp.get("weight_b")
    wc = inp.get("weight_c")
    people = inp.get("people")
    if not _is_num(total) or total < 0:
        return {"error": "The total must be a number that is not negative."}
    if not _is_num(wa) or wa < 0:
        return {"error": "The first weight must be a number that is not negative."}
    if not _is_num(wb) or wb < 0:
        return {"error": "The second weight must be a number that is not negative."}
    if not _is_num(wc) or wc < 0:
        return {"error": "The third weight must be a number that is not negative."}
    if not _is_whole(people) or people < 1:
        return {"error": "The people must be a whole number of one or more."}
    wt = wa + wb + wc
    if wt == 0:
        return {"error": "At least one weight must be larger than zero."}
    sa = _r5(total * wa / wt)
    sb = _r5(total * wb / wt)
    sc = _r5(total * wc / wt)
    return {"total": total, "weight_a": wa, "weight_b": wb, "weight_c": wc,
            "people": int(people), "weight_total": _r5(wt),
            "share_a": sa, "share_b": sb, "share_c": sc,
            "per_person": _r5(total / int(people)),
            "total_check": _r5(sa + sb + sc)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('total'))} shared by weights {_fmt(inp.get('weight_a'))}, "
            f"{_fmt(inp.get('weight_b'))}, {_fmt(inp.get('weight_c'))} over "
            f"{_fmt(inp.get('people'))} people")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The first share is {_fmt(inp.get('total'))} times {_fmt(inp.get('weight_a'))} "
            f"over {_fmt(res['weight_total'])}, which is {_fmt(res['share_a'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The weight total is {_fmt(inp.get('weight_a'))} plus {_fmt(inp.get('weight_b'))} plus {_fmt(inp.get('weight_c'))}, which is {_fmt(res['weight_total'])}.",
            f"The first share is {_fmt(inp.get('total'))} times {_fmt(inp.get('weight_a'))} over {_fmt(res['weight_total'])}, which is {_fmt(res['share_a'])}.",
            f"The second share is {_fmt(res['share_b'])} and the third share is {_fmt(res['share_c'])}, and the per-person allowance is {_fmt(inp.get('total'))} over {_fmt(inp.get('people'))}, which is {_fmt(res['per_person'])}."]

def alt_line(inp, res):
    return (f"The three shares add to {_fmt(res['total_check'])}, which matches "
            f"the total of {_fmt(res['total'])}.")

def alt_agrees(inp, res):
    return abs(res["total_check"] - res["total"]) <= 0.00002

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"first share {_fmt(res['share_a'])}",
            f"second share {_fmt(res['share_b'])}",
            f"third share {_fmt(res['share_c'])}",
            f"weight total {_fmt(res['weight_total'])}",
            f"per-person allowance {_fmt(res['per_person'])}",
            f"total check {_fmt(res['total_check'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        total = rng.choice([100, 500, 1000])
        wa = rng.randrange(0, 11)
        wb = rng.randrange(0, 11)
        wc = rng.randrange(0, 11)
        wt = wa + wb + wc
        if wt > 0 and total * wa / wt > 100:
            over += 1
    return f"100 seeded allowances: {over} with a first share over 100 and {100 - over} at or under it."

inputs = {'total': 1000, 'weight_a': 2, 'weight_b': 3, 'weight_c': 5, 'people': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

