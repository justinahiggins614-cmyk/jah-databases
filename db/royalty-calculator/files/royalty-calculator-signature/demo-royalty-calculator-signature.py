"""Demo program for the Royalty Calculator Database (royalty-calculator-signature).
Run: python3 demo-royalty-calculator-signature.py
The calculator computes from the numbers given.
"""
# royalty-calculator-signature record 1: What A Royalty Calculator Is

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
    _v = inp.get("units_sold")
    if not _is_whole(_v) or _v < 0 or _v > 1000000:
        return {"error": "The units sold must be a whole number from zero to one million."}
    units_sold = int(_v)
    _v = inp.get("unit_price")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The unit price must be a number from zero to one million."}
    unit_price = _v
    _v = inp.get("royalty_rate")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The royalty rate must be a number from zero to one hundred."}
    royalty_rate = _v
    gross_revenue = units_sold * unit_price
    royalty = _r5(gross_revenue * royalty_rate / 100)
    royalty_per_unit = _r5(unit_price * royalty_rate / 100)
    net_to_seller = _r5(gross_revenue - royalty)
    return {"units_sold": units_sold, "unit_price": unit_price, "royalty_rate": royalty_rate, "gross_revenue": gross_revenue, "royalty": royalty, "royalty_per_unit": royalty_per_unit, "net_to_seller": net_to_seller}

def _inputs_phrase(inp):
    return f"units sold {_fmt(inp.get("units_sold"))}, unit price {_fmt(inp.get("unit_price"))}, royalty rate {_fmt(inp.get("royalty_rate"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    units_sold = inp.get("units_sold")
    unit_price = inp.get("unit_price")
    royalty_rate = inp.get("royalty_rate")
    return f"The royalty is the gross revenue times the royalty rate over a hundred, which is {_fmt(res['royalty'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    units_sold = inp.get("units_sold")
    unit_price = inp.get("unit_price")
    royalty_rate = inp.get("royalty_rate")
    return [f"The gross revenue is {_fmt(units_sold)} times {_fmt(unit_price)}, which is {_fmt(res['gross_revenue'])}.", f"The royalty is {_fmt(res['gross_revenue'])} times {_fmt(royalty_rate)} over a hundred, which is {_fmt(res['royalty'])}.", f"The net to seller is {_fmt(res['gross_revenue'])} minus {_fmt(res['royalty'])}, which is {_fmt(res['net_to_seller'])}."]

def alt_line(inp, res):
    units_sold = inp.get("units_sold")
    unit_price = inp.get("unit_price")
    royalty_rate = inp.get("royalty_rate")
    gross_revenue = res["gross_revenue"]
    royalty = res["royalty"]
    royalty_per_unit = res["royalty_per_unit"]
    net_to_seller = res["net_to_seller"]
    return f"Add the royalty to the net to seller: it gives {_fmt(res['royalty'] + res['net_to_seller'])}, the gross revenue."

def alt_agrees(inp, res):
    units_sold = inp.get("units_sold")
    unit_price = inp.get("unit_price")
    royalty_rate = inp.get("royalty_rate")
    gross_revenue = res["gross_revenue"]
    royalty = res["royalty"]
    royalty_per_unit = res["royalty_per_unit"]
    net_to_seller = res["net_to_seller"]
    return abs(royalty + net_to_seller - gross_revenue) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"gross revenue {_fmt(res['gross_revenue'])}", f"royalty {_fmt(res['royalty'])}", f"royalty per unit {_fmt(res['royalty_per_unit'])}", f"net to seller {_fmt(res['net_to_seller'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        units_sold = rng.randrange(0, 1000001)
        unit_price = rng.randrange(0, 100000001) / 100.0
        royalty_rate = rng.randrange(0, 10001) / 100.0
        _r = calc_compute({"units_sold": units_sold, "unit_price": unit_price, "royalty_rate": royalty_rate})
        if "error" in _r:
            continue
        if _r["royalty"] > 100:
            over += 1
    return f"100 seeded royalty calculators: {over} with more than one hundred and {100 - over} at or under it."

inputs = {'units_sold': 1000, 'unit_price': 20, 'royalty_rate': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

