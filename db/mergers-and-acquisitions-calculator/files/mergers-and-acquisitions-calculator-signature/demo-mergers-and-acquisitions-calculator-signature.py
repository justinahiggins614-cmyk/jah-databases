"""Demo program for the Mergers and Acquisitions Calculator Database (mergers-and-acquisitions-calculator-signature).
Run: python3 demo-mergers-and-acquisitions-calculator-signature.py
The calculator computes from the numbers given.
"""
# mergers-and-acquisitions-calculator-signature record 1: What A Mergers and Acquisitions Calculator Is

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
    _v = inp.get("acquirer_value")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The acquirer value must be a number from zero to one million."}
    acquirer_value = _v
    _v = inp.get("target_value")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The target value must be a number from zero to one million."}
    target_value = _v
    _v = inp.get("offer_price")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The offer price must be a number from zero to one million."}
    offer_price = _v
    _v = inp.get("synergy")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The synergy must be a number from zero to one million."}
    synergy = _v
    if offer_price < target_value:
        return {"error": "The offer price cannot be less than the target value."}
    premium = offer_price - target_value
    premium_pct = _r5(_div0(premium, target_value) * 100)
    combined_value = acquirer_value + offer_price + synergy
    synergy_share = _r5(_div0(synergy, combined_value) * 100)
    return {"acquirer_value": acquirer_value, "target_value": target_value, "offer_price": offer_price, "synergy": synergy, "premium": premium, "premium_pct": premium_pct, "combined_value": combined_value, "synergy_share": synergy_share}

def _inputs_phrase(inp):
    return f"acquirer value {_fmt(inp.get("acquirer_value"))}, target value {_fmt(inp.get("target_value"))}, offer price {_fmt(inp.get("offer_price"))}, synergy {_fmt(inp.get("synergy"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    acquirer_value = inp.get("acquirer_value")
    target_value = inp.get("target_value")
    offer_price = inp.get("offer_price")
    synergy = inp.get("synergy")
    return f"The premium is the offer price minus the target value, which is {_fmt(res['premium'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    acquirer_value = inp.get("acquirer_value")
    target_value = inp.get("target_value")
    offer_price = inp.get("offer_price")
    synergy = inp.get("synergy")
    return [f"The premium is {_fmt(offer_price)} minus {_fmt(target_value)}, which is {_fmt(res['premium'])}.", f"The premium percent is {_fmt(res['premium'])} over {_fmt(target_value)} times a hundred, which is {_fmt(res['premium_pct'])}.", f"The combined value is {_fmt(acquirer_value)} plus {_fmt(offer_price)} plus {_fmt(synergy)}, which is {_fmt(res['combined_value'])}."]

def alt_line(inp, res):
    acquirer_value = inp.get("acquirer_value")
    target_value = inp.get("target_value")
    offer_price = inp.get("offer_price")
    synergy = inp.get("synergy")
    premium = res["premium"]
    premium_pct = res["premium_pct"]
    combined_value = res["combined_value"]
    synergy_share = res["synergy_share"]
    return f"Add the premium to the target value: it gives {_fmt(res['premium'] + target_value)}, the offer price."

def alt_agrees(inp, res):
    acquirer_value = inp.get("acquirer_value")
    target_value = inp.get("target_value")
    offer_price = inp.get("offer_price")
    synergy = inp.get("synergy")
    premium = res["premium"]
    premium_pct = res["premium_pct"]
    combined_value = res["combined_value"]
    synergy_share = res["synergy_share"]
    return premium + target_value == offer_price

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"premium {_fmt(res['premium'])}", f"premium percent {_fmt(res['premium_pct'])}", f"combined value {_fmt(res['combined_value'])}", f"synergy share {_fmt(res['synergy_share'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        acquirer_value = rng.randrange(0, 100000001) / 100.0
        target_value = rng.randrange(0, 100000001) / 100.0
        offer_price = rng.randrange(0, 100000001) / 100.0
        synergy = rng.randrange(0, 100000001) / 100.0
        if offer_price < target_value: offer_price = target_value
        _r = calc_compute({"acquirer_value": acquirer_value, "target_value": target_value, "offer_price": offer_price, "synergy": synergy})
        if "error" in _r:
            continue
        if _r["combined_value"] > 1000:
            over += 1
    return f"100 seeded mergers and acquisitions calculators: {over} with more than a thousand and {100 - over} at or under it."

inputs = {'acquirer_value': 5000, 'target_value': 1000, 'offer_price': 1200, 'synergy': 300}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

