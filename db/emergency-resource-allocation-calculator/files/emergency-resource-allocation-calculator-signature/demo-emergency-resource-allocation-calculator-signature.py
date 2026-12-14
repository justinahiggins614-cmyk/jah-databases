"""Demo program for the Emergency Resource Allocation Calculator Database (emergency-resource-allocation-calculator-signature).
Run: python3 demo-emergency-resource-allocation-calculator-signature.py
The calculator computes from the numbers given.
"""
# emergency-resource-allocation-calculator-signature record 1: What An Emergency Resource Allocation Calculator Is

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
    resources = inp.get("resources")
    sites = inp.get("sites")
    demand = inp.get("demand")
    delivered = inp.get("delivered")
    if not _is_whole(resources) or resources < 1 or resources > 100000:
        return {"error": "The resources must be a whole number from one to one hundred thousand."}
    if not _is_whole(sites) or sites < 1 or sites > 1000:
        return {"error": "The sites must be a whole number from one to one thousand."}
    if not _is_whole(demand) or demand < 1 or demand > 1000000:
        return {"error": "The demand must be a whole number from one to one million."}
    if not _is_whole(delivered) or delivered < 0 or delivered > demand:
        return {"error": "The delivered must be a whole number from zero to the demand."}
    rps = _r5(resources / sites)
    dps = _r5(demand / sites)
    fulf = _r5(delivered / demand * 100)
    short = _r5(demand - delivered)
    return {"resources": int(resources), "sites": int(sites),
            "demand": int(demand), "delivered": int(delivered),
            "resources_per_site": rps, "demand_per_site": dps,
            "fulfillment_pct": fulf, "shortfall": short}
def _inputs_phrase(inp):
    return f"an allocation of {_fmt(inp.get('resources'))} resources across {_fmt(inp.get('sites'))} sites, demand {_fmt(inp.get('demand'))}, delivered {_fmt(inp.get('delivered'))}" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The resources per site are {_fmt(inp.get('resources'))} over {_fmt(inp.get('sites'))}, which is {_fmt(res['resources_per_site'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The resources per site are {_fmt(inp.get('resources'))} over {_fmt(inp.get('sites'))}, which is {_fmt(res['resources_per_site'])}." , f"The fulfillment is {_fmt(inp.get('delivered'))} over {_fmt(inp.get('demand'))} times one hundred, which is {_fmt(res['fulfillment_pct'])}." , f"The shortfall is {_fmt(inp.get('demand'))} minus {_fmt(inp.get('delivered'))}, which is {_fmt(res['shortfall'])}." ]
def alt_line(inp, res):
    return f"Check the shortfall the other way: the shortfall plus the delivered is {_fmt(_r5(res['shortfall'] + res['delivered']))}, which is the demand." 
def alt_agrees(inp, res):
    return abs(_r5(res["shortfall"] + res["delivered"]) - res["demand"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"resources per site {_fmt(res['resources_per_site'])}", f"demand per site {_fmt(res['demand_per_site'])}", f"fulfillment {_fmt(res['fulfillment_pct'])}", f"shortfall {_fmt(res['shortfall'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        d = rng.randrange(1, 1000001)
        v = rng.randrange(0, d + 1)
        if v / d * 100 >= 80:
            over += 1
    return f'100 seeded allocations: {over} with fulfillment of eighty or more and {100 - over} under it.'

inputs = {'resources': 1000, 'sites': 10, 'demand': 5000, 'delivered': 4000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

