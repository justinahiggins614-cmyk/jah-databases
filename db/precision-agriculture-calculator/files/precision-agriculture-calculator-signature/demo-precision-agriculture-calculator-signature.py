"""Demo program for the Precision Agriculture Calculator Database (precision-agriculture-calculator-signature).
Run: python3 demo-precision-agriculture-calculator-signature.py
The calculator computes from the numbers given.
"""
# precision-agriculture-calculator-signature record 1: What A Precision Agriculture Calculator Is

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
    field = inp.get("field_ha")
    rate = inp.get("rate_kg_ha")
    price = inp.get("price_per_kg")
    waste = inp.get("waste_pct")
    if not _is_num(field) or field < 0 or field > 1000:
        return {"error": "The field must be a number from zero to one thousand."}
    if not _is_num(rate) or rate < 0 or rate > 500:
        return {"error": "The rate must be a number from zero to five hundred."}
    if not _is_num(price) or price < 0 or price > 100:
        return {"error": "The price must be a number from zero to one hundred."}
    if not _is_num(waste) or waste < 0 or waste > 100:
        return {"error": "The waste must be a number from zero to one hundred."}
    total = _r5(field * rate)
    cost = _r5(total * price)
    saved = _r5(total * waste / 100)
    saved_cost = _r5(saved * price)
    return {"field_ha": field, "rate_kg_ha": rate, "price_per_kg": price,
            "waste_pct": waste, "total_kg": total, "total_cost": cost,
            "saved_kg": saved, "saved_cost": saved_cost}
def _inputs_phrase(inp):
    return f"a field of {_fmt(inp.get('field_ha'))} hectares at {_fmt(inp.get('rate_kg_ha'))} kilograms per hectare, priced at {_fmt(inp.get('price_per_kg'))} with {_fmt(inp.get('waste_pct'))} waste" 
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The total seed is the field times the rate, which is {_fmt(res['total_kg'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The total seed is {_fmt(inp.get('field_ha'))} times {_fmt(inp.get('rate_kg_ha'))}, which is {_fmt(res['total_kg'])}." , f"The total cost is {_fmt(res['total_kg'])} times {_fmt(inp.get('price_per_kg'))}, which is {_fmt(res['total_cost'])}." , f"The saved seed is {_fmt(res['total_kg'])} times {_fmt(inp.get('waste_pct'))} over one hundred, which is {_fmt(res['saved_kg'])}." ]
def alt_line(inp, res):
    return f"Check the saved cost the other way: the saved seed times the price is {_fmt(_r5(res['saved_kg'] * res['price_per_kg']))}, which is the saved cost." 
def alt_agrees(inp, res):
    return abs(res["saved_cost"] - res["saved_kg"] * res["price_per_kg"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"total seed {_fmt(res['total_kg'])}", f"total cost {_fmt(res['total_cost'])}", f"saved seed {_fmt(res['saved_kg'])}", f"saved cost {_fmt(res['saved_cost'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        f = rng.randrange(0, 10001) / 10
        r = rng.randrange(0, 5001) / 10
        w = rng.randrange(0, 1001) / 10
        if f * r * w / 100 > 500:
            over += 1
    return f'100 seeded fields: {over} with saved seed over five hundred and {100 - over} at or under it.'

inputs = {'field_ha': 50, 'rate_kg_ha': 100, 'price_per_kg': 2, 'waste_pct': 15}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

