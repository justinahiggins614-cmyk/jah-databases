"""Demo program for the Supply Chain Optimization Calculator Database (supply-chain-optimization-calculator-signature).
Run: python3 demo-supply-chain-optimization-calculator-signature.py
The calculator computes from the numbers given.
"""
# supply-chain-optimization-calculator-signature record 1: What A Supply Chain Optimization Calculator Is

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
    d = inp.get("demand_per_day")
    lead = inp.get("lead_time_days")
    s = inp.get("safety_stock")
    if not _is_num(d) or d < 0.01 or d > 1000000:
        return {"error": "The demand per day must be a number from one hundredth to one million."}
    if not _is_num(lead) or lead < 0.01 or lead > 3650:
        return {"error": "The lead time must be a number from one hundredth to three thousand six hundred and fifty days."}
    if not _is_whole(s) or s < 0 or s > 1000000:
        return {"error": "The safety stock must be a whole number from zero to one million."}
    return {"demand_per_day": d, "lead_time_days": lead, "safety_stock": int(s),
            "reorder_point": _r5(d * lead + s),
            "annual_demand": _r5(d * 365),
            "safety_days": _r5(s / d)}

def _inputs_phrase(inp):
    return (f"{_fmt(inp.get('demand_per_day'))} a day over {_fmt(inp.get('lead_time_days'))} days "
            f"with {_fmt(inp.get('safety_stock'))} safety stock")

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    return (f"The reorder point is {_fmt(inp.get('demand_per_day'))} a day times "
            f"{_fmt(inp.get('lead_time_days'))} days plus {_fmt(inp.get('safety_stock'))} safety stock, "
            f"which is {_fmt(res['reorder_point'])}.")

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    return [f"The reorder point is {_fmt(inp.get('demand_per_day'))} a day times {_fmt(inp.get('lead_time_days'))} days plus {_fmt(inp.get('safety_stock'))} safety stock, which is {_fmt(res['reorder_point'])}.",
            f"The annual demand is {_fmt(inp.get('demand_per_day'))} a day times three hundred and sixty-five, which is {_fmt(res['annual_demand'])}.",
            f"The safety days are {_fmt(inp.get('safety_stock'))} divided by {_fmt(inp.get('demand_per_day'))}, which is {_fmt(res['safety_days'])}."]

def alt_line(inp, res):
    return ("Work the reorder the other way, by taking the reorder point minus the safety "
            "stock and dividing by the lead time, and the demand per day agrees.")

def alt_agrees(inp, res):
    return abs((res["reorder_point"] - float(inp.get("safety_stock"))) / float(inp.get("lead_time_days")) - float(inp.get("demand_per_day"))) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"reorder point {_fmt(res['reorder_point'])}",
            f"annual demand {_fmt(res['annual_demand'])}",
            f"safety days {_fmt(res['safety_days'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = (1 + rng.randrange(100000000)) / 100
        lead = (1 + rng.randrange(364900)) / 100
        s = rng.randrange(0, 1000001)
        res = calc_compute({"demand_per_day": d, "lead_time_days": lead, "safety_stock": s})
        if "error" not in res and res["reorder_point"] > 10000:
            over += 1
    return f"100 seeded chains: {over} with a reorder point over ten thousand and {100 - over} at or under it."

inputs = {'demand_per_day': 100, 'lead_time_days': 5, 'safety_stock': 200}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

