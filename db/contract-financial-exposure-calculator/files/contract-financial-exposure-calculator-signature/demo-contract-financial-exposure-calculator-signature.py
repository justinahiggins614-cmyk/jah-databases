"""Demo program for the Contract Financial Exposure Calculator Database (contract-financial-exposure-calculator-signature).
Run: python3 demo-contract-financial-exposure-calculator-signature.py
The calculator computes from the numbers given.
"""
# contract-financial-exposure-calculator-signature record 1: What A Contract Financial Exposure Calculator Is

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
    contract_value = inp.get("contract_value")
    if not _is_num(contract_value) or contract_value < 1 or contract_value > 100000000:
        return {"error": "The contract value must be a number from one to one hundred million."}
    risk_pct = inp.get("risk_pct")
    if not _is_num(risk_pct) or risk_pct < 0 or risk_pct > 100:
        return {"error": "The risk share must be a number from zero to one hundred."}
    contracts = inp.get("contracts")
    if not _is_whole(contracts) or contracts < 1 or contracts > 10000:
        return {"error": "The contracts must be a whole number from one to ten thousand."}
    contracts = int(contracts)
    exposure = _r5(contract_value * risk_pct / 100)
    total_exposure = _r5(exposure * contracts)
    contracts_value_total = _r5(contract_value * contracts)
    safe_value = _r5(contract_value - exposure)
    return {"contract_value": contract_value, "risk_pct": risk_pct, "contracts": contracts, "exposure": exposure, "total_exposure": total_exposure, "contracts_value_total": contracts_value_total, "safe_value": safe_value}
def _inputs_phrase(inp):
    return f"a contract financial exposure calculator of {_fmt(inp.get('contract_value'))} amount, {_fmt(inp.get('risk_pct'))} percent, and {_fmt(inp.get('contracts'))} contracts"
def worked_line(inp, res):
    if "error" in res:
        return reject_line(inp, res)
    return f"{_inputs_phrase(inp)} gives {', '.join(segments(res))}."
def record_equation(inp, res):
    return f"The exposure is {_fmt(inp.get('contract_value'))} times {_fmt(inp.get('risk_pct'))} over one hundred, which is {_fmt(res['exposure'])}." 
def reject_line(inp, res):
    return f"{_inputs_phrase(inp)} is rejected: {res['error']}"
def step_lines(inp, res):
    return [f"The exposure is {_fmt(inp.get('contract_value'))} times {_fmt(inp.get('risk_pct'))} over one hundred, which is {_fmt(res['exposure'])}." , f"The total exposure is {_fmt(res['exposure'])} times {_fmt(inp.get('contracts'))}, which is {_fmt(res['total_exposure'])}." , f"The contracts value total is {_fmt(inp.get('contract_value'))} times {_fmt(inp.get('contracts'))}, which is {_fmt(res['contracts_value_total'])}." ]
def alt_line(inp, res):
    return f"Check the other way: the exposure plus the safe value is {_fmt(_r5(res['exposure'] + res['safe_value']))}, which is the contract value." 
def alt_agrees(inp, res):
    return abs(res["exposure"] + res["safe_value"] - res["contract_value"]) <= 0.00001
def focus_value(res, key):
    return _fmt(res.get(key))
def segments(res):
    return [f"exposure {_fmt(res['exposure'])}", f"total exposure {_fmt(res['total_exposure'])}", f"contracts value total {_fmt(res['contracts_value_total'])}", f"safe value {_fmt(res['safe_value'])}"]
def seeded_hundred():
    rng = random.Random(7)
    over = 0
    for _ in range(100):
        contract_value = rng.randrange(100, 10000000001) / 100
        risk_pct = rng.randrange(0, 10001) / 100
        contracts = rng.randrange(1, 10001)
        res = calc_compute({"contract_value": contract_value, "risk_pct": risk_pct, "contracts": contracts})
        if "error" not in res and res["exposure"] > 40000.0:
            over += 1
    return f'100 seeded contract financial exposure calculators: {over} with exposure over 40000 and {100 - over} at or under it.'

inputs = {'contract_value': 100000, 'risk_pct': 40, 'contracts': 10}
result = calc_compute(inputs)
print("Worked example: " + worked_line(inputs, result))
print("Equation: " + record_equation(inputs, result))

