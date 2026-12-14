"""Demo program for the Resource Equity Calculator Database (resource-equity-calculator-signature).
Run: python3 demo-resource-equity-calculator-signature.py
The calculator computes from the numbers given.
"""
# resource-equity-calculator-signature record 1: What A Resource Equity Calculator Is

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
    total_resources = inp.get("total_resources")
    groups = inp.get("groups")
    smallest_share_pct = inp.get("smallest_share_pct")
    if not _is_whole(total_resources) or total_resources < 1 or total_resources > 1000000000:
        return {"error": "The total resources must be a whole number from one to one billion."}
    if not _is_whole(groups) or groups < 2 or groups > 1000:
        return {"error": "The groups must be a whole number from two to one thousand."}
    if not _is_num(smallest_share_pct) or smallest_share_pct < 0.01 or smallest_share_pct > 50:
        return {"error": "The smallest share must be a number greater than zero and no more than fifty."}
    equal_share = _r5(total_resources / groups)
    smallest_amount = _r5(total_resources * smallest_share_pct / 100)
    gap = _r5(equal_share - smallest_amount)
    equity_ratio = _r5(equal_share / smallest_amount)
    return {"total_resources": int(total_resources), "groups": int(groups), "smallest_share_pct": smallest_share_pct, "equal_share": equal_share, "smallest_amount": smallest_amount, "gap": gap, "equity_ratio": equity_ratio}
def _inputs_phrase(inp):
    return f"resources of {_fmt(inp.get('total_resources'))} shared among {_fmt(inp.get('groups'))} groups where the smallest holds {_fmt(inp.get('smallest_share_pct'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The equal share is {_fmt(inp.get('total_resources'))} over {_fmt(inp.get('groups'))}, which is {_fmt(res['equal_share'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The equal share is the total over the groups, which is {_fmt(res['equal_share'])}." , f"The smallest amount is the total times the smallest share over one hundred, which is {_fmt(res['smallest_amount'])}." , f"The gap is the equal share minus the smallest amount, which is {_fmt(res['gap'])}." ]
def alt_line(inp, res):
    return f"Check the gap the other way: the equal share minus the smallest amount is {_fmt(_r5(res['equal_share'] - res['smallest_amount']))}, which is the gap." 
def alt_agrees(inp, res):
    return abs(_r5(res["equal_share"] - res["smallest_amount"]) - res["gap"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"equal share {_fmt(res['equal_share'])}", f"smallest amount {_fmt(res['smallest_amount'])}", f"gap {_fmt(res['gap'])}", f"equity ratio {_fmt(res['equity_ratio'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        inp = {
        "total_resources": rng.randrange(1, 1000000001),
        "groups": rng.randrange(2, 1001),
        "smallest_share_pct": rng.randrange(1, 5001) / 100.0,
        }
        res = calc_compute(inp)
        if "error" not in res and res["equity_ratio"] > 2:
            over += 1
    return f'100 seeded resource equity calculators: {over} with an equity ratio over two and {100 - over} at or under it.'

inputs = {'total_resources': 1000000, 'groups': 10, 'smallest_share_pct': 5}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

