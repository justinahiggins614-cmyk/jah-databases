"""Demo program for the GDP Calculator Database (gdp-calculator-signature).
Run: python3 demo-gdp-calculator-signature.py
The calculator computes from the numbers given.
"""
# gdp-calculator-signature record 1: What A GDP Calculator Is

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
    _v = inp.get("consumption")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The consumption must be a number from zero to one million."}
    consumption = _v
    _v = inp.get("investment")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The investment must be a number from zero to one million."}
    investment = _v
    _v = inp.get("government")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The government spending must be a number from zero to one million."}
    government = _v
    _v = inp.get("net_exports")
    if not _is_num(_v) or _v < -1000000 or _v > 1000000:
        return {"error": "The net exports must be a number from minus one million to one million."}
    net_exports = _v
    gdp = consumption + investment + government + net_exports
    domestic_demand = consumption + investment + government
    consumption_share = _r5(_div0(consumption, gdp) * 100)
    investment_share = _r5(_div0(investment, gdp) * 100)
    government_share = _r5(_div0(government, gdp) * 100)
    return {"consumption": consumption, "investment": investment, "government": government, "net_exports": net_exports, "gdp": gdp, "domestic_demand": domestic_demand, "consumption_share": consumption_share, "investment_share": investment_share, "government_share": government_share}

def _inputs_phrase(inp):
    return f"consumption {_fmt(inp.get("consumption"))}, investment {_fmt(inp.get("investment"))}, government spending {_fmt(inp.get("government"))}, net exports {_fmt(inp.get("net_exports"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    consumption = inp.get("consumption")
    investment = inp.get("investment")
    government = inp.get("government")
    net_exports = inp.get("net_exports")
    return f"The gross domestic product is the consumption plus the investment plus the government spending plus the net exports, which is {_fmt(res['gdp'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    consumption = inp.get("consumption")
    investment = inp.get("investment")
    government = inp.get("government")
    net_exports = inp.get("net_exports")
    return [f"The gross domestic product is {_fmt(consumption)} plus {_fmt(investment)} plus {_fmt(government)} plus {_fmt(net_exports)}, which is {_fmt(res['gdp'])}.", f"The domestic demand is {_fmt(consumption)} plus {_fmt(investment)} plus {_fmt(government)}, which is {_fmt(res['domestic_demand'])}.", f"The consumption share is {_fmt(consumption)} over {_fmt(res['gdp'])} times a hundred, which is {_fmt(res['consumption_share'])}."]

def alt_line(inp, res):
    consumption = inp.get("consumption")
    investment = inp.get("investment")
    government = inp.get("government")
    net_exports = inp.get("net_exports")
    gdp = res["gdp"]
    domestic_demand = res["domestic_demand"]
    consumption_share = res["consumption_share"]
    investment_share = res["investment_share"]
    government_share = res["government_share"]
    return f"Add the domestic demand and the net exports: they give {_fmt(res['domestic_demand'] + net_exports)}, the gross domestic product."

def alt_agrees(inp, res):
    consumption = inp.get("consumption")
    investment = inp.get("investment")
    government = inp.get("government")
    net_exports = inp.get("net_exports")
    gdp = res["gdp"]
    domestic_demand = res["domestic_demand"]
    consumption_share = res["consumption_share"]
    investment_share = res["investment_share"]
    government_share = res["government_share"]
    return domestic_demand + net_exports == gdp

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"gross domestic product {_fmt(res['gdp'])}", f"domestic demand {_fmt(res['domestic_demand'])}", f"consumption share {_fmt(res['consumption_share'])}", f"investment share {_fmt(res['investment_share'])}", f"government share {_fmt(res['government_share'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        consumption = rng.randrange(0, 100000001) / 100.0
        investment = rng.randrange(0, 100000001) / 100.0
        government = rng.randrange(0, 100000001) / 100.0
        net_exports = rng.randrange(-100000000, 100000001) / 100.0
        _r = calc_compute({"consumption": consumption, "investment": investment, "government": government, "net_exports": net_exports})
        if "error" in _r:
            continue
        if _r["gdp"] > 1000:
            over += 1
    return f"100 seeded gdp calculators: {over} with more than a thousand and {100 - over} at or under it."

inputs = {'consumption': 1200, 'investment': 400, 'government': 600, 'net_exports': 100}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

