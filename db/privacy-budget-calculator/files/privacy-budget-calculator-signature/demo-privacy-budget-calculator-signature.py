"""Demo program for the Privacy Budget Calculator Database (privacy-budget-calculator-signature).
Run: python3 demo-privacy-budget-calculator-signature.py
The calculator computes from the numbers given.
"""
# privacy-budget-calculator-signature record 1: What A Privacy Budget Calculator Is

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
    # NOTE: floor(x*100000+0.5) is NOT Math.round once x*100000 reaches
    # 2**52: the scaled value is then an exact integer, and adding 0.5
    # rounds it up by ties-to-even, so Python would overshoot JS by one
    # unit in the last place (caught by the wave-106 probe on a difficulty
    # of 2**55 hashes). Compare the fraction instead.
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    m = float(v) * 100000
    fl = math.floor(m)
    r = (fl if (m - fl) < 0.5 else math.ceil(m)) / 100000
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
    budget = inp.get("total_budget")
    cost = inp.get("per_query_cost")
    q = inp.get("queries")
    if not _is_num(budget) or budget < 0.1 or budget > 1000:
        return {"error": "The total budget must be a number from one tenth to one thousand."}
    if not _is_num(cost) or cost < 0.01 or cost > 100:
        return {"error": "The cost of each query must be a number from one hundredth to one hundred."}
    if not _is_whole(q) or q < 0 or q > 10000:
        return {"error": "The number of queries must be a whole number from zero to ten thousand."}
    used = _r5(q * cost)
    remaining = _r5(budget - used)
    left = int(math.floor(remaining / cost)) if remaining >= 0 else 0
    return {"total_budget": budget, "per_query_cost": cost, "queries": int(q),
            "used": used, "remaining": remaining, "queries_left": left}

def _inputs_phrase(inp):
    return (f"a total budget of {_fmt(inp.get('total_budget'))} with {_fmt(inp.get('per_query_cost'))} "
            f"a query and {_fmt(inp.get('queries'))} queries")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The budget used is {_fmt(inp.get('queries'))} queries times {_fmt(inp.get('per_query_cost'))} "
            f"a query, which is {_fmt(res['used'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The budget used is {_fmt(inp.get('queries'))} queries times {_fmt(inp.get('per_query_cost'))} a query, which is {_fmt(res['used'])}.",
            f"The budget left is {_fmt(inp.get('total_budget'))} minus {_fmt(res['used'])}, which is {_fmt(res['remaining'])}.",
            f"The queries left are the whole number of further queries the remaining budget can pay for, which is {_fmt(res['queries_left'])}."]

def alt_line(inp, res):
    return ("Work the budget the other way, by adding what is used to what is left, "
            "and the sum agrees with the total budget.")

def alt_agrees(inp, res):
    return abs(res["used"] + res["remaining"] - float(inp.get("total_budget"))) < 0.00001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"budget used {_fmt(res['used'])}",
            f"budget left {_fmt(res['remaining'])}",
            f"queries left {_fmt(res['queries_left'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        budget = (10 + rng.randrange(99991)) / 100
        cost = (1 + rng.randrange(10000)) / 100
        q = rng.randrange(0, 10001)
        res = calc_compute({"total_budget": budget, "per_query_cost": cost, "queries": q})
        if "error" not in res and res["remaining"] < 0:
            over += 1
    return f"100 seeded budgets: {over} over budget and {100 - over} inside it."

inputs = {'total_budget': 100, 'per_query_cost': 2.5, 'queries': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

