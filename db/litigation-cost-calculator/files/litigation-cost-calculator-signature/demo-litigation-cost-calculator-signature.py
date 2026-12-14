"""Demo program for the Litigation Cost Calculator Database (litigation-cost-calculator-signature).
Run: python3 demo-litigation-cost-calculator-signature.py
The calculator computes from the numbers given.
"""
# litigation-cost-calculator-signature record 1: What A Litigation Cost Calculator Is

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

def _div0(a, b):
    return 0.0 if b == 0 else a / b

def calc_compute(inp):
    _v = inp.get("attorney_hours")
    if not _is_num(_v) or _v < 0 or _v > 10000:
        return {"error": "The attorney hours must be a number from zero to ten thousand."}
    attorney_hours = _v
    _v = inp.get("hourly_rate")
    if not _is_num(_v) or _v < 0 or _v > 10000:
        return {"error": "The hourly rate must be a number from zero to ten thousand."}
    hourly_rate = _v
    _v = inp.get("filing_fees")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The filing fees must be a number from zero to one million."}
    filing_fees = _v
    _v = inp.get("expert_costs")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The expert costs must be a number from zero to one million."}
    expert_costs = _v
    attorney_fees = _r5(attorney_hours * hourly_rate)
    other_costs = filing_fees + expert_costs
    total_cost = _r5(attorney_fees + other_costs)
    fees_share = _r5(_div0(attorney_fees, total_cost) * 100)
    return {"attorney_hours": attorney_hours, "hourly_rate": hourly_rate, "filing_fees": filing_fees, "expert_costs": expert_costs, "attorney_fees": attorney_fees, "other_costs": other_costs, "total_cost": total_cost, "fees_share": fees_share}

def _inputs_phrase(inp):
    return f"attorney hours {_fmt(inp.get("attorney_hours"))}, hourly rate {_fmt(inp.get("hourly_rate"))}, filing fees {_fmt(inp.get("filing_fees"))}, expert costs {_fmt(inp.get("expert_costs"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    attorney_hours = inp.get("attorney_hours")
    hourly_rate = inp.get("hourly_rate")
    filing_fees = inp.get("filing_fees")
    expert_costs = inp.get("expert_costs")
    return f"The total cost is the attorney fees plus the filing fees plus the expert costs, which is {_fmt(res['total_cost'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    attorney_hours = inp.get("attorney_hours")
    hourly_rate = inp.get("hourly_rate")
    filing_fees = inp.get("filing_fees")
    expert_costs = inp.get("expert_costs")
    return [f"The attorney fees are {_fmt(attorney_hours)} times {_fmt(hourly_rate)}, which is {_fmt(res['attorney_fees'])}.", f"The other costs are {_fmt(filing_fees)} plus {_fmt(expert_costs)}, which is {_fmt(res['other_costs'])}.", f"The total cost is {_fmt(res['attorney_fees'])} plus {_fmt(res['other_costs'])}, which is {_fmt(res['total_cost'])}."]

def alt_line(inp, res):
    attorney_hours = inp.get("attorney_hours")
    hourly_rate = inp.get("hourly_rate")
    filing_fees = inp.get("filing_fees")
    expert_costs = inp.get("expert_costs")
    attorney_fees = res["attorney_fees"]
    other_costs = res["other_costs"]
    total_cost = res["total_cost"]
    fees_share = res["fees_share"]
    return f"Add the fees share to the other share: the shares give a hundred in all, when the total cost is not zero."

def alt_agrees(inp, res):
    attorney_hours = inp.get("attorney_hours")
    hourly_rate = inp.get("hourly_rate")
    filing_fees = inp.get("filing_fees")
    expert_costs = inp.get("expert_costs")
    attorney_fees = res["attorney_fees"]
    other_costs = res["other_costs"]
    total_cost = res["total_cost"]
    fees_share = res["fees_share"]
    return total_cost == 0 or abs(fees_share + _div0(other_costs, total_cost) * 100 - 100) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"attorney fees {_fmt(res['attorney_fees'])}", f"other costs {_fmt(res['other_costs'])}", f"total cost {_fmt(res['total_cost'])}", f"fees share {_fmt(res['fees_share'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        attorney_hours = rng.randrange(0, 1000001) / 100.0
        hourly_rate = rng.randrange(0, 1000001) / 100.0
        filing_fees = rng.randrange(0, 100000001) / 100.0
        expert_costs = rng.randrange(0, 100000001) / 100.0
        _r = calc_compute({"attorney_hours": attorney_hours, "hourly_rate": hourly_rate, "filing_fees": filing_fees, "expert_costs": expert_costs})
        if "error" in _r:
            continue
        if _r["total_cost"] > 1000:
            over += 1
    return f"100 seeded litigation cost calculators: {over} with more than a thousand and {100 - over} at or under it."

inputs = {'attorney_hours': 100, 'hourly_rate': 300, 'filing_fees': 500, 'expert_costs': 2000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

