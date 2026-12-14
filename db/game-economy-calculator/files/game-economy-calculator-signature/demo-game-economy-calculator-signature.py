"""Demo program for the Game Economy Calculator Database (game-economy-calculator-signature).
Run: python3 demo-game-economy-calculator-signature.py
The calculator computes from the numbers given.
"""
# game-economy-calculator-signature record 1: What A Game Economy Calculator Is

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

def _fdiv(a, b):
    return a // b

def _pow(a, b):
    return pow(a, b)

def _isqrt(n):
    return math.isqrt(n)

def _sind(d):
    return math.sin(math.radians(d))

def _cosd(d):
    return math.cos(math.radians(d))

def _ceil_log2(n):
    return (n - 1).bit_length() if n > 1 else 0

def calc_compute(inp):
    gold_earned = inp.get("gold_earned")
    if not _is_whole(gold_earned) or gold_earned < 0 or gold_earned > 1000000:
        return {"error": "The gold earned must be a whole number from zero to one million."}
    gold_earned = int(gold_earned)
    gold_spent = inp.get("gold_spent")
    if not _is_whole(gold_spent) or gold_spent < 0 or gold_spent > 1000000:
        return {"error": "The gold spent must be a whole number from zero to one million."}
    gold_spent = int(gold_spent)
    items_bought = inp.get("items_bought")
    if not _is_whole(items_bought) or items_bought < 0 or items_bought > 10000:
        return {"error": "The items bought must be a whole number from zero to ten thousand."}
    items_bought = int(items_bought)
    net_gold = gold_earned - gold_spent
    gold_per_item = _r5(gold_spent / items_bought) if items_bought > 0 else 0.0
    savings_percent = _r5(100 * net_gold / gold_earned) if gold_earned > 0 else 0.0
    spent_percent = _r5(100 * gold_spent / gold_earned) if gold_earned > 0 else 0.0
    return {"gold_earned": gold_earned, "gold_spent": gold_spent, "items_bought": items_bought, "net_gold": net_gold, "gold_per_item": gold_per_item, "savings_percent": savings_percent, "spent_percent": spent_percent}

def _inputs_phrase(inp):
    return f"{_fmt(inp.get('gold_earned'))} gold earned, {_fmt(inp.get('gold_spent'))} gold spent, {_fmt(inp.get('items_bought'))} items bought"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return f"The net gold is {_fmt(inp.get('gold_earned'))} minus {_fmt(inp.get('gold_spent'))}, which is {_fmt(res['net_gold'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The net gold is {_fmt(inp.get('gold_earned'))} minus {_fmt(inp.get('gold_spent'))}, which is {_fmt(res['net_gold'])}.",
            f"The gold per item is {_fmt(inp.get('gold_spent'))} over {_fmt(inp.get('items_bought'))}, which is {_fmt(res['gold_per_item'])}.",
            f"The savings percent is the net gold over {_fmt(inp.get('gold_earned'))}, times one hundred, which is {_fmt(res['savings_percent'])}."]

def alt_line(inp, res):
    return f"Add them back: the net gold plus the gold spent are {_fmt(inp.get('gold_earned'))} gold earned in all."

def alt_agrees(inp, res):
    return res["net_gold"] + int(inp.get("gold_spent")) == int(inp.get("gold_earned"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"net gold {_fmt(res['net_gold'])}",
            f"gold per item {_fmt(res['gold_per_item'])}",
            f"savings percent {_fmt(res['savings_percent'])}",
            f"spent percent {_fmt(res['spent_percent'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        e = rng.randrange(100, 1001)
        s = rng.randrange(0, e + 1)
        if (e - s) * 100 // e > 50:
            over += 1
    return f"100 seeded purses: {over} over fifty percent saved and {100 - over} at or under it."

inputs = {'gold_earned': 1000, 'gold_spent': 600, 'items_bought': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

