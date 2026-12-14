"""Demo program for the Grant Budget Calculator Database (grant-budget-calculator-signature).
Run: python3 demo-grant-budget-calculator-signature.py
The calculator computes from the numbers given.
"""
# grant-budget-calculator-signature record 1: What A Grant Budget Calculator Is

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
    # values raise honestly instead of flooring infinity. The fractional
    # comparison below matches Math.round at every magnitude; the old
    # floor(v*1e5+0.5) diverged once v*1e5 reached 2**52, where doubles are
    # integral and +0.5 rounds to nearest-even (FMFG equation probe).
    if not math.isfinite(float(v)):
        raise ValueError("Cannot round a value that is not finite.")
    y = float(v) * 100000
    f = math.floor(y)
    r = (f + 1) / 100000 if y - f >= 0.5 else f / 100000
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
    pers = inp.get("personnel")
    equip = inp.get("equipment")
    trav = inp.get("travel")
    rate = inp.get("overhead_rate_pct")
    if not _is_num(pers) or pers < 0 or pers > 100000000:
        return {"error": "The personnel must be a number from zero to one hundred million."}
    if not _is_num(equip) or equip < 0 or equip > 100000000:
        return {"error": "The equipment must be a number from zero to one hundred million."}
    if not _is_num(trav) or trav < 0 or trav > 100000000:
        return {"error": "The travel must be a number from zero to one hundred million."}
    if not _is_num(rate) or rate < 0 or rate > 100:
        return {"error": "The overhead rate must be a number from zero to one hundred."}
    direct = _r5(pers + equip + trav)
    oh = _r5(direct * rate / 100)
    tot = _r5(direct + oh)
    return {"personnel": pers, "equipment": equip, "travel": trav, "overhead_rate_pct": rate,
            "direct_costs": direct, "overhead_amount": oh, "total_budget": tot}
def _inputs_phrase(inp):
    return f"a grant with personnel {_fmt(inp.get('personnel'))}, equipment {_fmt(inp.get('equipment'))}, travel {_fmt(inp.get('travel'))}, and overhead rate {_fmt(inp.get('overhead_rate_pct'))} percent" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total budget is the direct costs plus the overhead amount, which is {_fmt(res['total_budget'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The direct costs are the personnel {_fmt(inp.get('personnel'))} plus the equipment {_fmt(inp.get('equipment'))} plus the travel {_fmt(inp.get('travel'))}, which is {_fmt(res['direct_costs'])}." , f"The overhead amount is the direct costs {_fmt(res['direct_costs'])} times the overhead rate {_fmt(inp.get('overhead_rate_pct'))} over one hundred, which is {_fmt(res['overhead_amount'])}." , f"The total budget is the direct costs {_fmt(res['direct_costs'])} plus the overhead amount {_fmt(res['overhead_amount'])}, which is {_fmt(res['total_budget'])}." ]
def alt_line(inp, res):
    return f"Check the total budget the other way: the direct costs plus the overhead amount is {_fmt(_r5(res['direct_costs'] + res['overhead_amount']))}, which is the total budget." 
def alt_agrees(inp, res):
    return abs(res["total_budget"] - _r5(res["direct_costs"] + res["overhead_amount"])) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"direct costs {_fmt(res['direct_costs'])}", f"overhead amount {_fmt(res['overhead_amount'])}", f"total budget {_fmt(res['total_budget'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        pers = rng.randrange(0, 10000000001) / 100
        equip = rng.randrange(0, 10000000001) / 100
        trav = rng.randrange(0, 10000000001) / 100
        rate = rng.randrange(0, 10001) / 100
        if _r5(_r5(pers + equip + trav) + _r5(_r5(pers + equip + trav) * rate / 100)) > 100000:
            over += 1
    return f'100 seeded grants: {over} with a total budget over one hundred thousand and {100 - over} at or under it.'

inputs = {'personnel': 50000, 'equipment': 20000, 'travel': 5000, 'overhead_rate_pct': 20}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

