"""Demo program for the Database Growth Projection Calculator Database (database-growth-projection-calculator-signature).
Run: python3 demo-database-growth-projection-calculator-signature.py
The calculator computes from the numbers given.
"""
# database-growth-projection-calculator-signature record 1: What A Database Growth Projection Calculator Is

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
    c = inp.get("current_records")
    r = inp.get("monthly_rate")
    m = inp.get("months")
    if not _is_whole(c) or c < 1 or c > 100000:
        return {"error": "The current records must be a whole number from one to one hundred thousand."}
    if not _is_num(r) or r <= 0 or r > 0.5:
        return {"error": "The monthly rate must be a number more than zero and no more than one half."}
    if not _is_whole(m) or m < 1 or m > 24:
        return {"error": "The months must be a whole number from one to twenty-four."}
    c = int(c)
    r = float(r)
    m = int(m)
    future = _r5(c * ((1 + r) ** m))
    added = _r5(future - c)
    return {"current_records": c, "monthly_rate": r, "months": m,
            "future_records": future,
            "added_records": added,
            "monthly_growth": _r5(added / m),
            "doubling_months": _r5(math.log(2) / math.log(1 + r))}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('current_records'))} current records growing by {_fmt(inp.get('monthly_rate'))} "
            f"a month over {_fmt(inp.get('months'))} months")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The future records are {_fmt(inp.get('current_records'))} times one plus "
            f"{_fmt(inp.get('monthly_rate'))} to the power of {_fmt(inp.get('months'))}, which is {_fmt(res['future_records'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The future records are {_fmt(inp.get('current_records'))} times one plus {_fmt(inp.get('monthly_rate'))} to the power of {_fmt(inp.get('months'))}, which is {_fmt(res['future_records'])}.",
            f"The added records are {_fmt(res['future_records'])} minus {_fmt(inp.get('current_records'))}, which is {_fmt(res['added_records'])}.",
            f"The monthly growth is {_fmt(res['added_records'])} over {_fmt(inp.get('months'))}, which is {_fmt(res['monthly_growth'])}."]

def alt_line(inp, res):
    return (f"Take them away: the future records minus the added records are "
            f"{_fmt(res['future_records'])} minus {_fmt(res['added_records'])}, which is "
            f"{_fmt(_r5(res['future_records'] - res['added_records']))}, the current records.")

def alt_agrees(inp, res):
    return _r5(res["future_records"] - res["added_records"]) == _r5(inp.get("current_records"))

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"future records {_fmt(res['future_records'])}",
            f"added records {_fmt(res['added_records'])}",
            f"monthly growth {_fmt(res['monthly_growth'])}",
            f"doubling months {_fmt(res['doubling_months'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        c = rng.randrange(1, 10001)
        r = rng.randrange(1, 51) / 100.0
        m = rng.randrange(1, 25)
        if c * ((1 + r) ** m) > 100000:
            over += 1
    return f"100 seeded growth projections: {over} with a future over a hundred thousand and {100 - over} at or under it."

inputs = {'current_records': 1000, 'monthly_rate': 0.1, 'months': 12}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

