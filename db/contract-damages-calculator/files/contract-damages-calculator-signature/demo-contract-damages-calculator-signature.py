"""Demo program for the Contract Damages Calculator Database (contract-damages-calculator-signature).
Run: python3 demo-contract-damages-calculator-signature.py
The calculator computes from the numbers given.
"""
# contract-damages-calculator-signature record 1: What A Contract Damages Calculator Is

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
    _v = inp.get("contract_value")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The contract value must be a number from zero to one million."}
    contract_value = _v
    _v = inp.get("completed_pct")
    if not _is_num(_v) or _v < 0 or _v > 100:
        return {"error": "The completed percent must be a number from zero to one hundred."}
    completed_pct = _v
    _v = inp.get("mitigation")
    if not _is_num(_v) or _v < 0 or _v > 1000000:
        return {"error": "The mitigation must be a number from zero to one million."}
    mitigation = _v
    if mitigation > contract_value:
        return {"error": "The mitigation cannot be more than the contract value."}
    remaining_value = _r5(contract_value * (1 - completed_pct / 100))
    damages = _r5(max(remaining_value - mitigation, 0))
    mitigation_credit = mitigation
    damages_pct = _r5(_div0(damages, contract_value) * 100)
    return {"contract_value": contract_value, "completed_pct": completed_pct, "mitigation": mitigation, "remaining_value": remaining_value, "damages": damages, "mitigation_credit": mitigation_credit, "damages_pct": damages_pct}

def _inputs_phrase(inp):
    return f"contract value {_fmt(inp.get("contract_value"))}, completed percent {_fmt(inp.get("completed_pct"))}, mitigation {_fmt(inp.get("mitigation"))}"

def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."

def record_equation(inp, res):
    contract_value = inp.get("contract_value")
    completed_pct = inp.get("completed_pct")
    mitigation = inp.get("mitigation")
    return f"The damages are the remaining value minus the mitigation, or zero when the mitigation covers it, which is {_fmt(res['damages'])}."

def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"

def step_lines(inp, res):
    contract_value = inp.get("contract_value")
    completed_pct = inp.get("completed_pct")
    mitigation = inp.get("mitigation")
    return [f"The remaining value is {_fmt(contract_value)} times one minus {_fmt(completed_pct)} over a hundred, which is {_fmt(res['remaining_value'])}.", f"The damages are {_fmt(res['remaining_value'])} minus {_fmt(mitigation)}, or zero when the mitigation covers it, which is {_fmt(res['damages'])}.", f"The damages percent is {_fmt(res['damages'])} over {_fmt(contract_value)} times a hundred, which is {_fmt(res['damages_pct'])}."]

def alt_line(inp, res):
    contract_value = inp.get("contract_value")
    completed_pct = inp.get("completed_pct")
    mitigation = inp.get("mitigation")
    remaining_value = res["remaining_value"]
    damages = res["damages"]
    mitigation_credit = res["mitigation_credit"]
    damages_pct = res["damages_pct"]
    return f"Add the damages to the mitigation: it gives {_fmt(res['damages'] + mitigation)}, the remaining value, when the mitigation does not cover it."

def alt_agrees(inp, res):
    contract_value = inp.get("contract_value")
    completed_pct = inp.get("completed_pct")
    mitigation = inp.get("mitigation")
    remaining_value = res["remaining_value"]
    damages = res["damages"]
    mitigation_credit = res["mitigation_credit"]
    damages_pct = res["damages_pct"]
    return remaining_value - mitigation <= 0 or abs(damages + mitigation - remaining_value) < 0.001

def focus_value(res, key):
    return _fmt(res.get(key))

def segments(res):
    return [f"remaining value {_fmt(res['remaining_value'])}", f"damages {_fmt(res['damages'])}", f"mitigation credit {_fmt(res['mitigation_credit'])}", f"damages percent {_fmt(res['damages_pct'])}"]

def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        contract_value = rng.randrange(0, 100000001) / 100.0
        completed_pct = rng.randrange(0, 10001) / 100.0
        mitigation = rng.randrange(0, 100000001) / 100.0
        if mitigation > contract_value: mitigation = contract_value
        _r = calc_compute({"contract_value": contract_value, "completed_pct": completed_pct, "mitigation": mitigation})
        if "error" in _r:
            continue
        if _r["damages"] > 1000:
            over += 1
    return f"100 seeded contract damages calculators: {over} with more than a thousand and {100 - over} at or under it."

inputs = {'contract_value': 10000, 'completed_pct': 50, 'mitigation': 1000}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

